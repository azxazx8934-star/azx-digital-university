/** La girafe de l'école, dessinée pour l'application (les dernières girafes d'Afrique de l'Ouest vivent au Niger). */
export type Pose = "salut" | "lit" | "fete";

const LABEL: Record<Pose, string> = { salut: "Une girafe en chemise bleue te salue.", lit: "Une girafe lit son cahier.", fete: "Une girafe lève une étoile et fait la fête." };

function Bras({ d, x, y, className }: { d: string; x: number; y: number; className?: string }) {
  return (
    <g className={className}>
      <path d={d} className="gi-manche-bord" /><path d={d} className="gi-manche" />
      <circle cx={x} cy={y} r="10" className="gi-sabot" />
    </g>
  );
}

export function Girafe({ pose, className = "" }: { pose: Pose; className?: string }) {
  return (
    <svg viewBox="0 0 200 220" className={`girafe ${pose} ${className}`} role="img" aria-label={LABEL[pose]}>
      {pose === "fete" && [[24, 40, "a"], [172, 34, "b"], [46, 14, "b"], [150, 78, "a"], [18, 92, "c"], [184, 100, "c"]].map(([x, y, c], i) => (
        <rect key={i} x={x} y={y} width="8" height="12" rx="2" className={`gi-confetti ${c}`} style={{ animationDelay: `${i * -0.45}s` }} />
      ))}
      <g className="gi-tete">
        <path d="M82 190 86 96h28l4 94z" className="gi-peau" />
        <path d="M86 118l12-4 3 13-14 6zM115 128l-10 3 2 13 9 2zM85 146l12-2 4 14-17 5zM104 160l13-2 1 15-12 2zM103 102l11-2v12l-9 1z" className="gi-tache" />
        <path d="M118 100q7 30 8 78" className="gi-criniere" />
        <path d="M86 42 81 20M114 42l5-22" className="gi-corne" />
        <circle cx="80" cy="17" r="7" className="gi-tache trait" /><circle cx="120" cy="17" r="7" className="gi-tache trait" />
        <g className="gi-oreille g"><path d="M70 56Q44 34 32 48q4 20 38 20z" className="gi-peau" /><path d="M64 57Q48 46 42 51q6 9 22 10z" className="gi-rose" /></g>
        <g className="gi-oreille d"><path d="M130 56q26-22 38-8-4 20-38 20z" className="gi-peau" /><path d="M136 57q16-11 22-6-6 9-22 10z" className="gi-rose" /></g>
        <path d="M66 66c0-22 14-32 34-32s34 10 34 32c0 14-4 22-8 30H74c-4-8-8-16-8-30z" className="gi-peau" />
        <path d="M92 36q8 8 16 0l-3 13q-5 4-10 0z" className="gi-tache" />
        <ellipse cx="100" cy="96" rx="32" ry="21" className="gi-museau" />
        <g className="gi-yeux">
          <ellipse cx="84" cy="66" rx="8" ry="10" className="gi-encre" /><ellipse cx="116" cy="66" rx="8" ry="10" className="gi-encre" />
          <circle cx="87" cy="62" r="3" fill="#fff" /><circle cx="119" cy="62" r="3" fill="#fff" />
        </g>
        <ellipse cx="90" cy="88" rx="2.5" ry="3.5" className="gi-encre" /><ellipse cx="110" cy="88" rx="2.5" ry="3.5" className="gi-encre" />
        {pose === "lit" ? <path d="M92 101q8 6 16 0" className="gi-ligne" /> : <path d="M87 98h26q-2 13-13 13T87 98z" className="gi-bouche" />}
      </g>
      <path d="M44 222c0-32 14-44 38-48q18 12 36 0c24 4 38 16 38 48z" className="gi-chemise" />
      <path d="M80 172l20 20 20-20 7 11-18 20-9-11-9 11-18-20z" className="gi-col" />
      {pose === "salut" && <><path d="M70 184 126 220" className="gi-sangle" /><Bras d="M146 200Q172 192 172 160" x={172} y={150} className="gi-salue" /></>}
      {pose === "fete" && (
        <>
          <Bras d="M54 200Q30 188 28 160" x={28} y={150} />
          <Bras d="M146 200Q170 188 172 160" x={172} y={150} />
          <path d="M172 104l8 16 18 3-13 12 3 18-16-8-16 8 3-18-13-12 18-3z" className="gi-etoile" />
        </>
      )}
      {pose === "lit" && (
        <>
          <Bras d="M54 196Q38 206 48 214" x={44} y={206} /><Bras d="M146 196q16 10 6 18" x={156} y={206} />
          <path d="M100 186Q74 172 46 180v42h108v-42q-28-8-54 6z" className="gi-livre" />
          <path d="M100 186v36" className="gi-ligne" />
          <path d="M58 192q16-3 32 4M58 204q16-3 32 4M110 196q16-7 32-4M110 208q16-7 32-4" className="gi-texte" />
          <path d="M100 186q28-14 54-6v42h-54z" className="gi-livre gi-feuille" />
        </>
      )}
    </svg>
  );
}
