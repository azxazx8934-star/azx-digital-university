//! Mini-Internet : 7 machines, 9 liens. Le message est découpé en paquets de 8 caractères.

use crate::json::{escape, list};

pub const NODES: usize = 7; // 0 = téléphone, 1 = antenne, 2 à 5 = routeurs, 6 = serveur
/// (machine, machine, temps de trajet en ms). L'ordre est repris dans src/lib/labo.ts.
pub const LINKS: [(usize, usize, u32); 9] =
    [(0, 1, 10), (1, 2, 15), (1, 3, 25), (2, 4, 20), (2, 5, 40), (3, 5, 20), (4, 5, 10), (4, 6, 30), (5, 6, 15)];
pub const PACKET: usize = 8;
pub const MAX_TRIES: u32 = 12;
const GAP: u32 = 12; // ms entre deux départs
const TIMEOUT_EXTRA: u32 = 40; // attente en plus de l'aller-retour avant de renvoyer

/// Générateur pseudo-aléatoire : même graine, même expérience.
pub struct Rng(u32);
impl Rng {
    pub fn new(seed: u32) -> Self {
        Rng(seed ^ 0x9E37_79B9 | 1)
    }
    fn percent(&mut self) -> u32 {
        self.0 ^= self.0 << 13;
        self.0 ^= self.0 >> 17;
        self.0 ^= self.0 << 5;
        (self.0 >> 8) % 100
    }
}

/// Chemin le plus rapide (Dijkstra). `cut` : le bit i vaut 1 si le lien i est coupé.
pub fn route(cut: u32) -> Option<(Vec<usize>, u32)> {
    let mut dist = [u32::MAX; NODES];
    let mut prev = [usize::MAX; NODES];
    let mut done = [false; NODES];
    dist[0] = 0;
    loop {
        let u = (0..NODES).filter(|&n| !done[n] && dist[n] != u32::MAX).min_by_key(|&n| dist[n])?;
        if u == NODES - 1 {
            break;
        }
        done[u] = true;
        for (i, &(a, b, ms)) in LINKS.iter().enumerate() {
            if cut >> i & 1 == 1 || (a != u && b != u) {
                continue;
            }
            let v = if a == u { b } else { a };
            if dist[u] + ms < dist[v] {
                dist[v] = dist[u] + ms;
                prev[v] = u;
            }
        }
    }
    let mut path = vec![NODES - 1];
    while path[path.len() - 1] != 0 {
        path.push(prev[path[path.len() - 1]]);
    }
    path.reverse();
    Some((path, dist[NODES - 1]))
}

/// Simule l'envoi. `loss` : % de perte sur chaque lien. `check` : renvoyer les paquets perdus (comme TCP) ou non (comme UDP).
pub fn send(message: &str, cut: u32, loss: u32, check: bool, seed: u32) -> String {
    let Some((path, latency)) = route(cut) else {
        return r#"{"ok":false,"message":"Aucun chemin : trop de liens sont coupés entre le téléphone et le serveur."}"#.into();
    };
    let chars: Vec<char> = message.chars().collect();
    let packets: Vec<String> = chars.chunks(PACKET).map(|c| c.iter().collect()).collect();
    let mut rng = Rng::new(seed);
    let mut trips = Vec::new();
    let mut received: Vec<Option<&str>> = vec![None; packets.len()];
    let (mut end, mut resent) = (0, 0);
    for (seq, text) in packets.iter().enumerate() {
        let mut start = seq as u32 * GAP;
        for attempt in 1..=MAX_TRIES {
            if attempt > 1 {
                resent += 1;
            }
            // Numéro du saut où le paquet se perd (-1 : il arrive).
            let lost_at = (0..path.len() - 1).find(|_| rng.percent() < loss).map_or(-1, |h| h as i32);
            trips.push(format!(r#"{{"seq":{seq},"attempt":{attempt},"start":{start},"lostAt":{lost_at},"text":"{}"}}"#, escape(text)));
            if lost_at < 0 {
                received[seq] = Some(text);
                end = end.max(start + latency);
                break;
            }
            end = end.max(start + latency);
            if !check {
                break;
            }
            start += 2 * latency + TIMEOUT_EXTRA;
        }
    }
    let arrived = received.iter().flatten().count();
    format!(
        r#"{{"ok":true,"path":{},"latency":{latency},"packets":{},"arrived":{arrived},"resent":{resent},"duration":{end},"received":{},"trips":{}}}"#,
        list(path.iter()),
        packets.len(),
        list(received.iter().map(|r| r.map_or("null".into(), |t| format!("\"{}\"", escape(t))))),
        list(trips.iter())
    )
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn chemin_le_plus_rapide() {
        // 0-1-3-5-6 = 10+25+20+15 = 70 ; 0-1-2-4-5-6 = 10+15+20+10+15 = 70 ; 0-1-2-4-6 = 75
        assert_eq!(route(0).unwrap().1, 70);
    }

    #[test]
    fn contourne_un_lien_coupe() {
        let (path, ms) = route(1 << 8).unwrap(); // lien 5-6 coupé
        assert_eq!((path, ms), (vec![0, 1, 2, 4, 6], 75));
    }

    #[test]
    fn aucun_chemin_si_antenne_coupee() {
        assert!(route(1).is_none());
        assert!(send("salut", 1, 0, true, 1).contains(r#""ok":false"#));
    }

    #[test]
    fn sans_perte_tout_arrive() {
        let j = send("Bonjour Niamey !", 0, 0, true, 7);
        assert!(j.contains(r#""packets":2,"arrived":2,"resent":0,"duration":82"#), "{j}");
    }

    #[test]
    fn perte_totale() {
        let j = send("abc", 0, 100, false, 7);
        assert!(j.contains(r#""arrived":0,"resent":0"#), "{j}");
        assert!(send("abc", 0, 100, true, 7).contains(&format!(r#""resent":{}"#, MAX_TRIES - 1)));
    }

    #[test]
    fn meme_graine_meme_resultat() {
        assert_eq!(send("Bonjour à tous", 0, 30, true, 42), send("Bonjour à tous", 0, 30, true, 42));
    }
}
