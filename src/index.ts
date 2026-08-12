import { Dodo, oo } from "@orago/dodo";
import { animateStyles, FinchPlugin } from "@orago/dodo/plugins";
import { Query } from "@orago/dodo/util/utilities";
import { styles } from "./styles.js";
import { KiwiUpdate } from "@orago/kiwi";
import { betterTimedCounter } from "./util.js";
import { Alert, Confetti } from "./components.js";

const head = oo(document.head);
const body = oo(document.body);
const page = Query.qs("#main")!;
const confetti = new Confetti();
const alerts = new Alert();

head.append(FinchPlugin.sheet(styles));
body.append(confetti, alerts);

const panel = (theme?: "yellow" | "blue" | "aqua") =>
	oo("div").class("panel").attr({ theme });

const input_box = (oo("textarea") as Dodo<HTMLTextAreaElement>)
	.class("panel")
	.attr({
		theme: "yellow",
		placeholder: "You can start thinking here!",
	});

class Stats extends Dodo {
	container = oo("div").style({
		display: "flex",
		flexDirection: "row",
		gap: "0.25rem",
	});

	words = panel("blue");
	time = panel("blue");

	textarea?: HTMLTextAreaElement;

	end_time?: number;

	word_goal?: number;

	constructor() {
		super(panel("yellow"));
		this.style({
			width: "fit-content",
			display: "flex",
			flexDirection: "column",
			gap: "0.25rem",
		});

		this.container.append(this.words, this.time);

		this.append(
			oo("div").style({ fontSize: "2rem" }).value("Stats!"),
			this.container,
		);
		this.tick();
		this.setup();
	}

	setup() {
		this.words.events({
			click: () => {
				const goal = Number(prompt("What is your word goal?"));

				if (isNaN(goal)) {
					alert("Invalid value");
					return;
				}
				this.word_goal = goal;
				this.tick();
			},
		});

		this.time.events({
			click: () => {
				const goal = Number(prompt("What is your time goal? (in minutes)"));

				if (isNaN(goal)) {
					alert("Invalid value");
					return;
				}
				this.end_time = performance.now() + goal * 1000 * 60;
				this.tick();
			},
		});

		betterTimedCounter(() => {
			if (this.end_time == undefined) {
				return;
			}

			const time_left = this.end_time - performance.now();
			const minutes = Math.floor((time_left % (1000 * 60 * 60)) / 1000 / 60);
			const seconds = Math.floor((time_left % (1000 * 60)) / 1000);
			this.time.value(`time left (${minutes}:${seconds})`);

			if (time_left < 0) {
				delete this.end_time;
				alerts.spawn({
					title: "Time's up",
					description: "Let's see how you did!",
				});
				this.tick();
			}
		}, 1000);
	}

	tick() {
		const content = this.textarea?.value ?? "";
		const word_count = Math.min(content.split(" ").length, content.length);
		this.words.value(
			`words: ${word_count} / ${this.word_goal ?? "? (click to set)"}`,
		);

		this.time.value(`${this.word_goal ?? "(click to set timer)"}`);

		if (this.word_goal != undefined && word_count > this.word_goal) {
			confetti.spawn(50);
		}
	}

	connect(input: Dodo) {
		this.textarea = input.element as HTMLTextAreaElement;
		input.events({
			keyup: () => {
				this.tick();
				confetti.spawn(1);
			},
		});
	}
}

const stats = new Stats();

stats.connect(input_box);

page.append(
	panel("blue")
		.style({ fontWeight: "bolder", fontSize: "32px", width: "fit-content" })
		.append("Thinky time"),

	input_box,
	stats,
);
