// Astro types every <a> as an HTML link, but inside an <svg> it is an SVG link, which also takes
// SVG presentation attributes. The travel globe hides countries and pins on the far side this way.
declare namespace astroHTML.JSX {
	interface AnchorHTMLAttributes {
		visibility?: 'visible' | 'hidden' | 'collapse' | 'inherit' | undefined | null;
	}
}
