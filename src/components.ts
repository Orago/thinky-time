import { Dodo, oo } from "@orago/dodo";
import { animateStyles } from "@orago/dodo/plugins";
export const random = (min: number = 0, max: number = 50): number =>
	Math.floor(Math.random() * (max + 1 - min) + min);

export class Alert extends Dodo {
	constructor() {
		super("div");
		this.attr({ for: "alerts" }).style({
			position: "fixed",
			pointerEvents: "none",
			width: "100%",
			height: "100%",
			top: "0px",
			left: "0px",
		});
	}

	spawn(options: { title: string; description?: string }) {
		const alert = oo("div");
		alert
			// .use([
			// 	animateStyles(
			// 		[
			// 			{
			// 				transform: "translate(0px, -50px)",
			// 				opacity: 0,
			// 			},
			// 			{ opacity: 1 },
			// 			{
			// 				transform: "translate(0px, 50px)",
			// 				opacity: 0,
			// 			},
			// 		],
			// 		{
			// 			animation: {
			// 				duration: 4000,
			// 				easing: "ease-in-out",
			// 			},
			// 			ref: (animation) => {
			// 				animation.addEventListener("finish", (e) => {
			// 					alert.element.remove();
			// 				});
			// 			},
			// 		},
			// 	),
			// ])
			.style({
				position: "fixed",
				pointerEvents: "none",
				width: "100%",
				height: "100%",
				top: "0px",
				left: "0px",

				color: "var(--yellow-foreground)",
				textShadow: "2px 2px var(--yellow-background)",
			})
			.append(
				oo("div")
					.style({
						display: "flex",
						flexDirection: "column",
						gap: "0.5rem",
						width: "100%",
						height: "100%",
						justifyContent: "center",
						alignItems: "center",
					})
					.append(
						oo("div")
							.style({
								fontSize: "100px",
							})
							.append(options.title),
						options.description != undefined && [
							oo("div").style({ fontSize: "50px" }).value(options.description),
						],
					),
			);

		this.append(alert);

		return alert;
	}
}

export class Confetti extends Dodo {
	constructor() {
		super("div");

		this.attr({ for: "confetti" }).style({
			position: "fixed",
			pointerEvents: "none",
			width: "100%",
			height: "100%",
			top: "0px",
			left: "0px",
		});
	}

	spawn(amount: number) {
		for (let i = 0; i < amount; i++) {
			this.particle();
		}
	}

	particle() {
		const size = random(10, 50);

		const particle = oo("div").style({
			width: size + "px",
			height: size + "px",
			background: `radial-gradient(circle, ${Math.random() >= 0.5 ? "var(--yellow-foreground)" : "var(--yellow-background)"}, transparent 50%)`,
			position: "fixed",
		});

		particle.use([
			animateStyles(
				[
					{
						left: random(1, 100) + "%",
						top: "0px",
					},
					{
						top: "100px",
						opacity: "0",
					},
				],
				{
					animation: { duration: 3000 },
					ref(animation) {
						animation.addEventListener("finish", () => {
							particle.element.remove();
						});
					},
				},
			),
		]);

		this.append(particle);
	}
}
