// @ts-check
import { defineConfig } from 'vite';
import path from "path";

export default defineConfig({
	assetsInclude: ["manifest.json", "public/robots.txt"],
	build: {
		outDir: "./public",
		"minify": "oxc"
	},
	resolve: {
		alias: {
			"$": path.resolve(__dirname, "./src/"),
		}
	},
	server: {
		port: 4269,
	},
});