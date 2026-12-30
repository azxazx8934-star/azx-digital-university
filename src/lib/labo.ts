"use client";

/** Pont entre l'écran et les simulations Rust (public/wasm/azx_labo.wasm, source : rust/labo). */

export interface CpuState {
  ok: true;
  a: number;
  b: number;
  memory: number[];
  output: number[];
  used: string[];
  steps: number;
  halted: boolean;
  overflow: boolean;
  tooLong: boolean;
  line: number;
  nextLine: number;
  last: string;
}
export interface CpuError {
  ok: false;
  line: number;
  message: string;
}
export interface Trip {
  seq: number;
  attempt: number;
  start: number;
  lostAt: number;
  text: string;
}
export interface NetResult {
  ok: true;
  path: number[];
  latency: number;
  packets: number;
  arrived: number;
  resent: number;
  duration: number;
  received: (string | null)[];
  trips: Trip[];
}
export interface NetError {
  ok: false;
  message: string;
}

/** Même ordre que LINKS dans rust/labo/src/net.rs. */
export const NET_LINKS: [number, number, number][] = [
  [0, 1, 10], [1, 2, 15], [1, 3, 25], [2, 4, 20], [2, 5, 40], [3, 5, 20], [4, 5, 10], [4, 6, 30], [5, 6, 15],
];

interface Exports {
  memory: WebAssembly.Memory;
  reserver(len: number): number;
  sortie_ptr(): number;
  sortie_len(): number;
  cpu_charger(): void;
  cpu_avancer(tout: number): void;
  reseau_envoyer(coupes: number, perte: number, controle: number, graine: number): void;
  calcul(n: number): number;
}

export function createLabo(x: Exports) {
  const write = (text: string) => {
    const bytes = new TextEncoder().encode(text);
    const at = x.reserver(bytes.length);
    new Uint8Array(x.memory.buffer, at, bytes.length).set(bytes);
  };
  const read = <T>(): T => JSON.parse(new TextDecoder().decode(new Uint8Array(x.memory.buffer, x.sortie_ptr(), x.sortie_len()))) as T;
  return {
    load(source: string) {
      write(source);
      x.cpu_charger();
      return read<CpuState | CpuError>();
    },
    step() {
      x.cpu_avancer(0);
      return read<CpuState>();
    },
    run() {
      x.cpu_avancer(1);
      return read<CpuState>();
    },
    send(message: string, cut: number, loss: number, check: boolean, seed: number) {
      write(message);
      x.reseau_envoyer(cut, loss, check ? 1 : 0, seed);
      return read<NetResult | NetError>();
    },
    calcul: (n: number) => x.calcul(n) >>> 0,
  };
}

export type Labo = ReturnType<typeof createLabo>;

let loading: Promise<Labo> | null = null;

export function loadLabo(): Promise<Labo> {
  loading ??= fetch("/wasm/azx_labo.wasm")
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.arrayBuffer();
    })
    .then((b) => WebAssembly.instantiate(b, {}))
    .then((w) => createLabo(w.instance.exports as unknown as Exports))
    .catch((e) => {
      loading = null; // permet de réessayer
      throw e;
    });
  return loading;
}

/** La même boucle que `calcul` en Rust, pour comparer honnêtement. */
export function calculJs(n: number): number {
  let x = 1;
  for (let i = 0; i < n; i++) {
    x = (Math.imul(x ^ i, 1664525) + 1013904223) | 0;
    x ^= x >>> 15;
  }
  return x >>> 0;
}
