import { Builder } from "@orago/kiwi/finch/finch";
const { css, style, anim, group } = Builder;

const styles = group([
	style(":root", {
		"--yellow-foreground": "#FEE9BA",
		"--yellow-background": "#cc7e58",
		"--blue-foreground": "#BFDEF2",
		"--blue-background": "#539CE1",
		"--aqua-foreground": "#549094",
		"--aqua-background": "#154752",
	}),
	style("html", {
		height: "100%",
		fontFamily: "cursive",
		background: [
			"radial-gradient(circle at 90% 10%, yellow, darkorange, transparent 22% )",
			"radial-gradient(circle at 50% 150%, green 44%, lightgreen 60%, var(--blue-foreground) 50%, cornflowerblue, darkblue, #2c092c)",
		].join(","),
	}),

	style("#main", {
		display: "flex",
		flexDirection: "column",
		gap: "0.5rem",
	}),

	style(".panel", {
		"--color-foreground": "white",
		"--color-background": "grey",
		color: "var(--color-foreground)",
		border: "2px outset var(--color-foreground)",
		background: "var(--color-background)",
		padding: "0.25rem",
		borderRadius: "0.25rem",
	}),

	style("textarea", {
		background: "color-mix(var(--yellow-background), rgba(117,117, 117, .2))",
		width: "500px",
	}),

	style("input", {
		background: "color-mix(var(--yellow-background), rgba(117,117, 117, .2))",
	}),

	style(".panel[theme=yellow]", {
		"--color-foreground": "var(--yellow-foreground)",
		"--color-background": "var(--yellow-background)",
	}),

	style(".panel[theme=blue]", {
		"--color-foreground": "var(--blue-foreground)",
		"--color-background": "var(--blue-background)",
	}),
	style(".panel[theme=aqua]", {
		"--color-foreground": "var(--aqua-foreground)",
		"--color-background": "var(--aqua-background)",
	}),
]);

export { styles };
