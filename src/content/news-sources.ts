/**
 * Sources d'actualités (flux RSS/Atom publics, en français).
 * Les adresses sont à vérifier lors du premier déploiement : une source qui ne répond pas est simplement ignorée.
 */
export const NEWS_SOURCES = [
  { id: "certfr", name: "CERT-FR (ANSSI)", topic: "Cybersécurité", url: "https://www.cert.ssi.gouv.fr/feed/" },
  { id: "korben", name: "Korben", topic: "Tech & outils", url: "https://korben.info/feed" },
  { id: "bdm", name: "Blog du Modérateur", topic: "IA & numérique", url: "https://www.blogdumoderateur.com/feed/" },
  { id: "numerama", name: "Numerama", topic: "Tech", url: "https://www.numerama.com/feed/" },
];
