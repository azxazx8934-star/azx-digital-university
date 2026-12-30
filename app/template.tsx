/** Remonté à chaque changement de page : c'est ce qui rejoue l'entrée animée. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="azx-page">{children}</div>;
}
