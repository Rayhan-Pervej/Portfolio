/** Runs before the first paint. This look is made for the dark, so it opens dark until someone picks light. */
export const themeScript = `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}document.documentElement.dataset.theme=t==='light'?'light':'dark'})()`;
