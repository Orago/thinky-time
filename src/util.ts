export function betterTimedCounter(callback: Function, milliseconds: number) {
	let timeout: number | undefined;

	function run() {
		const now = Date.now();
		const next_time = now + milliseconds - (now % milliseconds);

		callback();
		timeout = setTimeout(run, next_time - now) as unknown as number;
	}

	run();

	function cancel() {
		if (timeout != undefined) {
			clearTimeout(timeout);
			timeout = undefined;
		}
	}

	return {
		start() {
			cancel();
			run();
		},
		cancel,
	};
}
