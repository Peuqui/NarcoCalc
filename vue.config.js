// vue.config.js

// Einzige Quelle der Versionsnummer: "version" in package.json.
// Vue CLI setzt VUE_APP_* aus process.env zur Bauzeit in den Client-Code ein.
process.env.VUE_APP_VERSION = require("./package.json").version;

module.exports = {
	pwa: {
		appleMobileWebAppCapable: "yes",
		workboxOptions: {
			skipWaiting: true,
			clientsClaim: true
		}
	},
	// options...
	devServer: {
		https: false,
		host: '0.0.0.0',
		disableHostCheck: true,
		port: 8080
	},
	chainWebpack: config => {
		config.module
			.rule("i18n")
			.resourceQuery(/blockType=i18n/)
			.type("javascript/auto")
			.use("i18n")
			.loader("@kazupon/vue-i18n-loader")
			.end();
	},
	// GitHub Pages braucht /NarcoCalc/ als Pfad
	publicPath: process.env.NODE_ENV === "production" 
		? "/NarcoCalc/"
		: "/"
};
