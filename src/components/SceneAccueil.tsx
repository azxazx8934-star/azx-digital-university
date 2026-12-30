/** Scène de l'accueil : un message quitte le téléphone, passe par l'antenne et le câble sous-marin, et la réponse revient. */
export function SceneAccueil() {
  return (
    <svg viewBox="0 0 400 190" className="block w-full" role="img" aria-label="Un message voyage du téléphone au serveur, par l'antenne et le câble sous-marin, puis revient.">
      <circle cx="205" cy="42" r="17" className="scene-astre" />
      <g className="scene-nuage"><path d="M238 40h38a8 8 0 0 0 0-16 13 13 0 0 0-24-4 10 10 0 0 0-14 20z" /></g>
      <g className="scene-nuage lent"><path d="M120 28h26a6 6 0 0 0 0-12 9 9 0 0 0-17-2 7 7 0 0 0-9 14z" /></g>
      <path d="M0 122c30-10 70-8 118-2 14 2 16 14 24 16H0zM400 118c-40-8-70-6-108 0-14 2-16 16-26 18h134z" className="scene-terre" />
      <path d="M0 136h142c30 0 94 0 124 0h134v54H0z" className="scene-mer" />
      <path d="M118 134c30 48 130 52 176 0" className="scene-cable" />
      <path d="M150 143q6-4 12 0t12 0M206 146q6-4 12 0t12 0M184 139q6-4 12 0" className="scene-vague" />
      <g className="scene-poisson"><path d="M0 0q9-8 18 0q-9 8-18 0zM0 0l-7-5v10z" /></g>
      <g className="scene-trait">
        <path d="M96 120l12-58 12 58M100 100h16M103 84h10" />
        <path d="M100 56a10 10 0 0 1 0-14M116 42a10 10 0 0 1 0 14" className="scene-onde" />
        <path d="M94 62a19 19 0 0 1 0-26M122 36a19 19 0 0 1 0 26" className="scene-onde deux" />
      </g>
      <g className="scene-tel"><rect x="28" y="66" width="32" height="56" rx="6" /><rect x="32" y="73" width="24" height="38" rx="2" className="scene-ecran" /><path d="M36 82h16M36 89h16M36 96h10" className="scene-lignes" /></g>
      <g><rect x="306" y="66" width="60" height="54" rx="4" className="scene-serveur" />
        {[0, 1, 2].map((i) => <g key={i}><path d={`M314 ${77 + i * 16}h30`} className="scene-fente" /><circle cx="356" cy={77 + i * 16} r="3" className="scene-led" style={{ animationDelay: `${i * 0.35}s` }} /></g>)}
      </g>
      <circle r="6" className="scene-aller" /><circle r="6" className="scene-aller" style={{ animationDelay: "-.35s" }} /><circle r="6" className="scene-retour" /><circle r="6" className="scene-retour" style={{ animationDelay: "-.35s" }} /><circle r="6" className="scene-retour" style={{ animationDelay: "-.7s" }} />
    </svg>
  );
}
