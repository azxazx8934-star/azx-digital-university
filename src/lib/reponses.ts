/** Compare une réponse tapée à la main : majuscules, accents allemands, espaces et ponctuation finale ne comptent pas. */
export function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/[−–]/g, "-")
    .replace(/ß/g, "ss")
    .replace(/[?!.;:]+\s*$/, "")
    .replace(/(\d)\s+(?=\d{3}(\D|$))/g, "$1")
    .replace(/(\d)\s*(%|f|fcfa|€|px)$/, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function isRight(given: string, accepted: string[]) {
  const g = normalize(given);
  return g !== "" && accepted.some((a) => normalize(a) === g);
}

/** Test de mots : pour chaque mot choisi, trois autres mots de la même semaine. Toujours le même tirage pour une graine. */
export function wordQuiz(words: { de: string; fr: string }[], seed: number, size = 12) {
  let x = seed * 7919 + 13;
  const rnd = (n: number) => (x = (x * 1103515245 + 12345) % 2147483648) % n;
  const pool = [...words];
  const shuffle = <T,>(a: T[]) => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor((rnd(1000) / 1000) * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const seen = new Set<string>();
  const unique = shuffle(pool).filter((w) => !seen.has(w.fr) && !seen.has(w.de) && seen.add(w.fr) && seen.add(w.de));
  return unique.slice(0, size).map((w, i) => {
    const others = [1, 2, 3].map((k) => unique[(i + k * 3) % unique.length]);
    const choices = shuffle([w.de, ...others.map((o) => o.de)]);
    return { id: `m${i + 1}`, fr: w.fr, choices, answer: choices.indexOf(w.de) };
  });
}
