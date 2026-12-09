import { MOTION_KEY } from "./motion-preference";
import { STYLE_KEY } from "./style-preference";
import { THEME_KEY } from "./theme";

/**
 * Runs inline in <head> before first paint. Constant string, no user input.
 * Sets data-theme, data-style, data-motion and data-intro so CSS lays out correctly on the
 * first frame (no flash, no layout shift when JS hydrates). Dark is the default
 * theme (the primary cinematic experience). The server-rendered default is
 * data-motion="reduced", so without JavaScript every layout is plain and readable.
 */
export const bootScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark"){t="dark"}d.dataset.theme=t;var s=localStorage.getItem("${STYLE_KEY}");d.dataset.style=s==="2d"?"2d":"3d";var m=localStorage.getItem("${MOTION_KEY}");if(m!=="full"&&m!=="reduced"){m=matchMedia("(prefers-reduced-motion: reduce)").matches?"reduced":"full"}d.dataset.motion=m;var k="pichet:intro";var seen=sessionStorage.getItem(k);d.dataset.intro=(m==="full"&&!seen&&location.pathname==="/"&&!location.hash)?"play":"skip";sessionStorage.setItem(k,"1");}catch(e){}})();`;
