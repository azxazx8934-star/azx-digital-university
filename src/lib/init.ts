/** Réglages lus avant l'affichage. Sans "use client" : app/layout.tsx (serveur) a besoin du texte lui-même. */
export const THEME_KEY = "azx-theme";
export const MOTION_KEY = "azx-animations";

const theme = `(function(){try{var t=localStorage.getItem('${THEME_KEY}')||'system';var d=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

/** Pose data-motion="on" ou "off" sur <html>. */
const motion = `(function(){var p='auto';try{p=localStorage.getItem('${MOTION_KEY}')||'auto'}catch(e){}var r=matchMedia('(prefers-reduced-motion: reduce)').matches;document.documentElement.dataset.motion=p==='oui'||(p==='auto'&&!r)?'on':'off'})();`;

export const INIT_SCRIPT = theme + motion;
