//! Mini-ordinateur « AZX-1 » : 2 registres (A, B), 16 cases de mémoire, valeurs de 0 à 255 (un octet).

use crate::json::{escape, list};

pub const MEMORY: usize = 16;
pub const MAX_STEPS: u32 = 10_000;

#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Reg {
    A,
    B,
}

#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Val {
    Reg(Reg),
    Num(u8),
}

#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Op {
    Mettre(Reg, Val),
    Lire(Reg, usize),
    Ecrire(Reg, usize),
    Ajouter(Reg, Val),
    Enlever(Reg, Val),
    Afficher(Reg),
    Aller(usize),
    SiZero(Reg, usize),
    Stop,
}

impl Op {
    fn name(&self) -> &'static str {
        match self {
            Op::Mettre(..) => "METTRE",
            Op::Lire(..) => "LIRE",
            Op::Ecrire(..) => "ECRIRE",
            Op::Ajouter(..) => "AJOUTER",
            Op::Enlever(..) => "ENLEVER",
            Op::Afficher(..) => "AFFICHER",
            Op::Aller(..) => "ALLER",
            Op::SiZero(..) => "SI_ZERO",
            Op::Stop => "STOP",
        }
    }
}

#[derive(Debug, PartialEq)]
pub struct Problem {
    pub line: usize,
    pub message: String,
}

#[derive(Default)]
pub struct Cpu {
    program: Vec<(usize, Op)>, // (numéro de ligne dans le texte, instruction)
    pc: usize,
    a: u8,
    b: u8,
    memory: [u8; MEMORY],
    output: Vec<u8>,
    used: Vec<&'static str>,
    steps: u32,
    halted: bool,
    overflow: bool,
    too_long: bool,
    last_line: usize,
    last: String,
}

/// Majuscules et sans accents : « écrire » et « ECRIRE » sont acceptés.
fn normalize(word: &str) -> String {
    word.to_uppercase()
        .chars()
        .map(|c| match c {
            'É' | 'È' | 'Ê' | 'Ë' => 'E',
            'À' | 'Â' => 'A',
            'Î' | 'Ï' => 'I',
            'Ô' => 'O',
            'Ù' | 'Û' => 'U',
            _ => c,
        })
        .collect()
}

fn reg(word: &str, line: usize) -> Result<Reg, Problem> {
    match word {
        "A" => Ok(Reg::A),
        "B" => Ok(Reg::B),
        _ => Err(Problem { line, message: format!("« {word} » n'est pas un registre. Il faut écrire A ou B.") }),
    }
}

fn val(word: &str, line: usize) -> Result<Val, Problem> {
    if word == "A" || word == "B" {
        return reg(word, line).map(Val::Reg);
    }
    match word.parse::<i64>() {
        Ok(n) if (0..=255).contains(&n) => Ok(Val::Num(n as u8)),
        Ok(n) => Err(Problem { line, message: format!("{n} ne tient pas dans un octet : il faut un nombre entre 0 et 255.") }),
        Err(_) => Err(Problem { line, message: format!("« {word} » n'est ni un nombre, ni A, ni B.") }),
    }
}

fn cell(word: &str, line: usize) -> Result<usize, Problem> {
    match word.parse::<usize>() {
        Ok(n) if n < MEMORY => Ok(n),
        _ => Err(Problem { line, message: format!("« {word} » n'est pas une case mémoire. Les cases vont de 0 à 15.") }),
    }
}

pub fn assemble(source: &str) -> Result<Vec<(usize, Op)>, Problem> {
    let mut labels: Vec<(String, usize)> = Vec::new();
    let mut lines: Vec<(usize, Vec<String>)> = Vec::new();
    for (i, raw) in source.lines().enumerate() {
        let line = i + 1;
        let mut text = raw.split('#').next().unwrap_or("").trim();
        if let Some((name, rest)) = text.split_once(':') {
            let name = normalize(name.trim());
            if name.is_empty() || name.contains(char::is_whitespace) {
                return Err(Problem { line, message: "Une étiquette est un seul mot suivi de « : », par exemple « debut: ».".into() });
            }
            if labels.iter().any(|(n, _)| *n == name) {
                return Err(Problem { line, message: format!("L'étiquette « {name} » existe déjà.") });
            }
            labels.push((name, lines.len()));
            text = rest.trim();
        }
        if !text.is_empty() {
            let words = text.split(|c: char| c.is_whitespace() || c == ',').filter(|w| !w.is_empty()).map(normalize).collect();
            lines.push((line, words));
        }
    }
    if lines.is_empty() {
        return Err(Problem { line: 1, message: "Le programme est vide. Écris au moins une instruction.".into() });
    }

    let mut program = Vec::with_capacity(lines.len());
    for (line, words) in lines {
        let args = &words[1..];
        let want = |n: usize, example: &str| -> Result<(), Problem> {
            if args.len() == n {
                Ok(())
            } else {
                Err(Problem { line, message: format!("{} s'écrit comme ceci : {example}", words[0]) })
            }
        };
        let target = |word: &str| -> Result<usize, Problem> {
            labels
                .iter()
                .find(|(n, _)| n == word)
                .map(|(_, at)| *at)
                .ok_or_else(|| Problem { line, message: format!("L'étiquette « {word} » n'existe pas. Ajoute une ligne « {word}: ».") })
        };
        let op = match words[0].as_str() {
            "METTRE" => {
                want(2, "METTRE A 5")?;
                Op::Mettre(reg(&args[0], line)?, val(&args[1], line)?)
            }
            "LIRE" => {
                want(2, "LIRE A 0")?;
                Op::Lire(reg(&args[0], line)?, cell(&args[1], line)?)
            }
            "ECRIRE" => {
                want(2, "ECRIRE A 0")?;
                Op::Ecrire(reg(&args[0], line)?, cell(&args[1], line)?)
            }
            "AJOUTER" => {
                want(2, "AJOUTER A B")?;
                Op::Ajouter(reg(&args[0], line)?, val(&args[1], line)?)
            }
            "ENLEVER" => {
                want(2, "ENLEVER A 1")?;
                Op::Enlever(reg(&args[0], line)?, val(&args[1], line)?)
            }
            "AFFICHER" => {
                want(1, "AFFICHER A")?;
                Op::Afficher(reg(&args[0], line)?)
            }
            "ALLER" => {
                want(1, "ALLER debut")?;
                Op::Aller(target(&args[0])?)
            }
            "SI_ZERO" => {
                want(2, "SI_ZERO A fin")?;
                Op::SiZero(reg(&args[0], line)?, target(&args[1])?)
            }
            "STOP" => {
                want(0, "STOP")?;
                Op::Stop
            }
            other => {
                return Err(Problem { line, message: format!("Je ne connais pas l'instruction « {other} ». Regarde la liste des instructions.") })
            }
        };
        program.push((line, op));
    }
    Ok(program)
}

impl Cpu {
    pub fn load(source: &str) -> Result<Cpu, Problem> {
        Ok(Cpu { program: assemble(source)?, last: "Programme chargé. Le processeur attend.".into(), ..Default::default() })
    }

    fn get(&self, r: Reg) -> u8 {
        match r {
            Reg::A => self.a,
            Reg::B => self.b,
        }
    }

    fn set(&mut self, r: Reg, v: u8) {
        match r {
            Reg::A => self.a = v,
            Reg::B => self.b = v,
        }
    }

    fn value(&self, v: Val) -> u8 {
        match v {
            Val::Reg(r) => self.get(r),
            Val::Num(n) => n,
        }
    }

    /// Exécute une seule instruction : chercher, comprendre, exécuter.
    pub fn step(&mut self) {
        if self.halted {
            return;
        }
        let Some(&(line, op)) = self.program.get(self.pc) else {
            self.halted = true;
            self.last = "Il n'y a plus d'instruction : le programme est terminé.".into();
            return;
        };
        if self.steps >= MAX_STEPS {
            self.halted = true;
            self.too_long = true;
            self.last = format!("Arrêt après {MAX_STEPS} instructions : ton programme tourne sans doute en boucle sans fin.");
            return;
        }
        self.steps += 1;
        self.last_line = line;
        if !self.used.contains(&op.name()) {
            self.used.push(op.name());
        }
        let mut next = self.pc + 1;
        self.last = match op {
            Op::Mettre(r, v) => {
                let n = self.value(v);
                self.set(r, n);
                format!("Je mets {n} dans le registre {r:?}.")
            }
            Op::Lire(r, c) => {
                let n = self.memory[c];
                self.set(r, n);
                format!("Je lis la case {c} de la mémoire : {n}. Je le mets dans {r:?}.")
            }
            Op::Ecrire(r, c) => {
                let n = self.get(r);
                self.memory[c] = n;
                format!("J'écris {n} dans la case {c} de la mémoire.")
            }
            Op::Ajouter(r, v) => {
                let (x, y) = (self.get(r), self.value(v));
                let (n, over) = x.overflowing_add(y);
                self.overflow |= over;
                self.set(r, n);
                if over {
                    format!("{x} + {y} = {} : trop grand pour un octet ! Il reste {n} dans {r:?}.", x as u16 + y as u16)
                } else {
                    format!("Je calcule {x} + {y} = {n}. Résultat dans {r:?}.")
                }
            }
            Op::Enlever(r, v) => {
                let (x, y) = (self.get(r), self.value(v));
                let (n, over) = x.overflowing_sub(y);
                self.overflow |= over;
                self.set(r, n);
                if over {
                    format!("{x} - {y} est négatif : un octet ne sait pas l'écrire ici. Il reste {n} dans {r:?}.")
                } else {
                    format!("Je calcule {x} - {y} = {n}. Résultat dans {r:?}.")
                }
            }
            Op::Afficher(r) => {
                let n = self.get(r);
                self.output.push(n);
                format!("J'envoie {n} à l'écran.")
            }
            Op::Aller(at) => {
                next = at;
                "Je saute à une autre ligne du programme.".into()
            }
            Op::SiZero(r, at) => {
                if self.get(r) == 0 {
                    next = at;
                    format!("{r:?} vaut 0 : je saute.")
                } else {
                    format!("{r:?} vaut {}, pas 0 : je continue à la ligne suivante.", self.get(r))
                }
            }
            Op::Stop => {
                self.halted = true;
                next = self.pc;
                "STOP : le programme est terminé.".into()
            }
        };
        self.pc = next;
    }

    pub fn run(&mut self) {
        while !self.halted {
            self.step();
        }
    }

    pub fn json(&self) -> String {
        let next_line = if self.halted { 0 } else { self.program.get(self.pc).map_or(0, |p| p.0) };
        format!(
            r#"{{"ok":true,"a":{},"b":{},"memory":{},"output":{},"used":{},"steps":{},"halted":{},"overflow":{},"tooLong":{},"line":{},"nextLine":{},"last":"{}"}}"#,
            self.a,
            self.b,
            list(self.memory.iter()),
            list(self.output.iter()),
            list(self.used.iter().map(|u| format!("\"{u}\""))),
            self.steps,
            self.halted,
            self.overflow,
            self.too_long,
            self.last_line,
            next_line,
            escape(&self.last)
        )
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn run(src: &str) -> Cpu {
        let mut c = Cpu::load(src).unwrap();
        c.run();
        c
    }

    #[test]
    fn additionne_et_affiche() {
        let c = run("METTRE A 7\nMETTRE B 5\najouter a b\nafficher A\nSTOP");
        assert_eq!(c.output, [12]);
        assert!(!c.overflow);
        assert_eq!(c.steps, 5);
    }

    #[test]
    fn compte_a_rebours() {
        let c = run("METTRE A 3\ndebut: AFFICHER A\nSI_ZERO A fin\nENLEVER A 1\nALLER debut\nfin: STOP");
        assert_eq!(c.output, [3, 2, 1, 0]);
    }

    #[test]
    fn multiplie_avec_une_boucle() {
        let c = run("METTRE A 0 # résultat\nMETTRE B 4\nboucle:\nSI_ZERO B fin\nAJOUTER A 6\nENLEVER B 1\nALLER boucle\nfin:\nAFFICHER A\nSTOP");
        assert_eq!(c.output, [24]);
    }

    #[test]
    fn depassement_dun_octet() {
        let c = run("METTRE A 250\nAJOUTER A 10\nAFFICHER A");
        assert_eq!(c.output, [4]);
        assert!(c.overflow && c.halted);
    }

    #[test]
    fn memoire_et_accents() {
        let c = run("METTRE A 9\nécrire A 15\nMETTRE A 0\nLIRE B 15\nAFFICHER B");
        assert_eq!(c.output, [9]);
    }

    #[test]
    fn boucle_sans_fin_arretee() {
        let c = run("ici: ALLER ici");
        assert!(c.too_long && c.halted);
        assert_eq!(c.steps, MAX_STEPS);
    }

    #[test]
    fn erreurs_avec_numero_de_ligne() {
        for (src, line) in [
            ("METTRE A 5\nDANSER A", 2),
            ("METTRE A 300", 1),
            ("METTRE C 3", 1),
            ("\n\nLIRE A 16", 3),
            ("ALLER nulle_part", 1),
            ("AFFICHER", 1),
            ("x: STOP\nx: STOP", 2),
            ("# rien", 1),
        ] {
            assert_eq!(assemble(src).unwrap_err().line, line, "{src}");
        }
    }
}
