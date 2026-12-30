//! Fonctions appelées par le navigateur. Convention : le texte entre par `reserver`,
//! le résultat JSON se lit à l'adresse `sortie_ptr` sur `sortie_len` octets.

pub mod cpu;
mod json;
pub mod net;

use std::cell::RefCell;

#[derive(Default)]
struct State {
    input: Vec<u8>,
    output: String,
    cpu: Option<cpu::Cpu>,
}

thread_local!(static STATE: RefCell<State> = RefCell::default());

fn with(f: impl FnOnce(&mut State)) {
    STATE.with(|s| f(&mut s.borrow_mut()));
}

/// Prépare `len` octets pour le texte d'entrée et renvoie leur adresse.
#[no_mangle]
pub extern "C" fn reserver(len: usize) -> *mut u8 {
    STATE.with(|s| {
        let s = &mut *s.borrow_mut();
        s.input = vec![0; len];
        s.input.as_mut_ptr()
    })
}

#[no_mangle]
pub extern "C" fn sortie_ptr() -> *const u8 {
    STATE.with(|s| s.borrow().output.as_ptr())
}

#[no_mangle]
pub extern "C" fn sortie_len() -> usize {
    STATE.with(|s| s.borrow().output.len())
}

#[no_mangle]
pub extern "C" fn cpu_charger() {
    with(|s| {
        let source = String::from_utf8_lossy(&s.input);
        s.output = match cpu::Cpu::load(&source) {
            Ok(c) => {
                let j = c.json();
                s.cpu = Some(c);
                j
            }
            Err(p) => {
                s.cpu = None;
                format!(r#"{{"ok":false,"line":{},"message":"{}"}}"#, p.line, json::escape(&p.message))
            }
        };
    });
}

/// `tout` = 0 : une instruction ; sinon : jusqu'à la fin.
#[no_mangle]
pub extern "C" fn cpu_avancer(tout: u32) {
    with(|s| {
        if let Some(c) = s.cpu.as_mut() {
            if tout == 0 {
                c.step()
            } else {
                c.run()
            }
            s.output = c.json();
        }
    });
}

#[no_mangle]
pub extern "C" fn reseau_envoyer(coupes: u32, perte: u32, controle: u32, graine: u32) {
    with(|s| {
        let message = String::from_utf8_lossy(&s.input);
        s.output = net::send(&message, coupes, perte, controle != 0, graine);
    });
}

/// Travail de calcul pour mesurer la vitesse de l'appareil : `n` tours de boucle.
/// La même boucle existe en JavaScript dans src/lib/labo.ts.
#[no_mangle]
pub extern "C" fn calcul(n: u32) -> u32 {
    let mut x: u32 = 1;
    for i in 0..n {
        x = (x ^ i).wrapping_mul(1_664_525).wrapping_add(1_013_904_223);
        x ^= x >> 15;
    }
    x
}
