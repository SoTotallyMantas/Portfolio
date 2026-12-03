// Every page under this layout (= the whole site) is rendered to static HTML at build time.
// The build starts from each route, follows the links it finds (including the /lt ones in the
// language switcher), and writes an HTML file for every page it reaches.
export const prerender = true;
