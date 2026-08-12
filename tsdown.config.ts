import { defineConfig } from "tsdown";

const entry: string[] = [
	"src/index.ts",
	"src/plugins/index.ts",
	"src/server/index.ts",
];

export default defineConfig([
	{
		entry,
		format: ["esm", "cjs"],
		dts: true,
		sourcemap: true,
		clean: true,
		bundle: false,
		minify: true,
		outExtensions: () => ({
			dts: ".d.ts",
		}),
	},
]);
