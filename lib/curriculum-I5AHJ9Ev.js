import { c as TimeLimitMs, d as inputLines, n as KeyKinds, o as MouseKinds, t as ChunkKinds } from "./protocol-CTCLMVi9.js";
import { f as decodeScene, g as explainError, o as TkManagerKinds, u as decodeDialog } from "./tk-scene-Cmrce4h3.js";
import { parser } from "@lezer/python";
import { Option } from "effect";
// src/core/tk-input.ts
/**
* User actions in the windows of a tkinter program, as Tk names them (`tkinter/_page.py`): keysyms of keys,
* mouse buttons, places of widgets for `winfo_…`.
*/
var NamedKeys = {
	Enter: "Return",
	Escape: "Escape",
	Tab: "Tab",
	Backspace: "BackSpace",
	Delete: "Delete",
	Insert: "Insert",
	Home: "Home",
	End: "End",
	PageUp: "Prior",
	PageDown: "Next",
	ArrowLeft: "Left",
	ArrowRight: "Right",
	ArrowUp: "Up",
	ArrowDown: "Down",
	Shift: "Shift_L",
	Control: "Control_L",
	Alt: "Alt_L",
	AltGraph: "Alt_R",
	Meta: "Win_L",
	CapsLock: "Caps_Lock",
	NumLock: "Num_Lock",
	ScrollLock: "Scroll_Lock",
	Pause: "Pause",
	PrintScreen: "Print",
	ContextMenu: "Menu"
};
/** The same names as `CHAR_KEYSYMS` of `_events.py`. */
var CharKeys = {
	" ": "space",
	",": "comma",
	".": "period",
	"-": "minus",
	"+": "plus",
	"=": "equal",
	"/": "slash",
	"\\": "backslash",
	";": "semicolon",
	"'": "apostrophe",
	"\"": "quotedbl",
	"!": "exclam",
	"?": "question",
	"*": "asterisk",
	"#": "numbersign",
	"$": "dollar",
	"%": "percent",
	"&": "ampersand",
	"(": "parenleft",
	")": "parenright",
	"[": "bracketleft",
	"]": "bracketright",
	"{": "braceleft",
	"}": "braceright",
	":": "colon",
	"<": "less",
	">": "greater",
	"_": "underscore",
	"@": "at",
	"^": "asciicircum",
	"~": "asciitilde",
	"`": "grave",
	"|": "bar"
};
var ControlChars = {
	Enter: "\r",
	Backspace: "\b",
	Tab: "	",
	Escape: "\x1B",
	Delete: ""
};
var isOneChar = (key) => Array.from(key).length === 1;
/** Tk keysym of a DOM `KeyboardEvent.key`: "a", "Return", "space", "Left", "F5". */
var keysym = (key) => {
	if (isOneChar(key)) return CharKeys[key] ?? key;
	if (/^F\d{1,2}$/.test(key)) return key;
	return NamedKeys[key] ?? key;
};
/** `event.char` of Tk: the typed character, or "" for keys like arrows and Shift. */
var keyChar = (key) => isOneChar(key) ? key : ControlChars[key] ?? "";
var modifiers = (e) => [
	...e.shiftKey ? ["Shift"] : [],
	...e.ctrlKey || e.metaKey ? ["Control"] : [],
	...e.altKey ? ["Alt"] : []
];
/** Windows key code (`event.keycode` of Tk on Windows) for letters, digits and the usual keys. */
var KeyCodes = {
	Backspace: 8,
	Tab: 9,
	Enter: 13,
	Shift: 16,
	Control: 17,
	Alt: 18,
	Escape: 27,
	" ": 32,
	PageUp: 33,
	PageDown: 34,
	End: 35,
	Home: 36,
	ArrowLeft: 37,
	ArrowUp: 38,
	ArrowRight: 39,
	ArrowDown: 40,
	Insert: 45,
	Delete: 46
};
var keyCode = (key) => {
	const named = KeyCodes[key];
	if (named !== void 0) return named;
	if (/^[a-zA-Z0-9]$/.test(key)) return key.toUpperCase().charCodeAt(0);
	const f = /^F(\d{1,2})$/.exec(key);
	return f === null ? 0 : 111 + Number(f[1]);
};
/** Tk number of a DOM mouse button: 1 left, 2 middle, 3 right. */
var mouseButton = (button) => button === 1 ? 2 : button === 2 ? 3 : 1;
var TkIdAttribute = "data-tk-id";
var TkItemAttribute = "data-tk-item";
var idOf = (element, attribute) => Number(element.getAttribute(attribute) ?? "0");
/** The canvas figure under the pointer, or 0. */
var itemAt = (target) => {
	if (!(target instanceof Element)) return 0;
	const item = target.closest(`[${TkItemAttribute}]`);
	return item === null ? 0 : idOf(item, TkItemAttribute);
};
/** Places of all windows and widgets under `root`: x and y from the top left corner of the parent. */
var collectLayout = (root) => Array.from(root.querySelectorAll(`[${TkIdAttribute}]`), (element) => {
	const box = element.getBoundingClientRect();
	const parent = element.parentElement?.closest(`[${TkIdAttribute}]`);
	const origin = parent === null || parent === void 0 ? box : parent.getBoundingClientRect();
	return [
		idOf(element, TkIdAttribute),
		Math.round(box.left - origin.left),
		Math.round(box.top - origin.top),
		Math.round(box.width),
		Math.round(box.height)
	];
});
/** A double click: the second press is near the first one and soon after it. */
var DoubleClickMs = 500;
var DoubleClickPx = 6;
/** The press after `last`: `count` is 2 for the second press of a double click. */
var nextPress = (last, widget, time, x, y) => {
	return {
		widget,
		time,
		x,
		y,
		count: Option.match(last, {
			onNone: () => 1,
			onSome: (l) => {
				return l.widget === widget && time - l.time <= DoubleClickMs && Math.abs(l.x - x) <= DoubleClickPx && Math.abs(l.y - y) <= DoubleClickPx ? l.count + 1 : 1;
			}
		})
	};
};
// src/quests/canvas-geometry.ts
/** A small tolerance for arithmetic on Canvas coordinates, in pixels. */
var close$1 = (a, b) => Math.abs(a - b) <= .01;
var pointsOf = (item) => {
	const coords = item.coords;
	if (coords.length % 2 !== 0 || !coords.every(Number.isFinite)) return [];
	const points = [];
	for (let i = 0; i < coords.length; i += 2) {
		const x = coords[i];
		const y = coords[i + 1];
		if (x !== void 0 && y !== void 0) points.push({
			x,
			y
		});
	}
	return points;
};
var same = (a, b) => close$1(a.x, b.x) && close$1(a.y, b.y);
var boundsOf = (points) => ({
	left: Math.min(...points.map((p) => p.x)),
	right: Math.max(...points.map((p) => p.x)),
	top: Math.min(...points.map((p) => p.y)),
	bottom: Math.max(...points.map((p) => p.y))
});
var triangle = (item) => {
	const points = pointsOf(item);
	const first = points[0];
	const last = points.at(-1);
	const vertices = points.length === 4 && first !== void 0 && last !== void 0 && same(first, last) ? points.slice(0, 3) : points;
	return vertices.length === 3 ? vertices : [];
};
var visible = (canvas, type, color = "") => canvas.items.filter((i) => !i.hidden && i.type === type && (color === "" || i.fill.toLowerCase() === color));
var inside = (b, canvas) => b.left >= -.01 && b.top >= -.01 && b.right <= canvas.width + .01 && b.bottom <= canvas.height + .01;
var box = (item, canvas) => {
	const points = pointsOf(item);
	if (points.length !== 2) return void 0;
	const b = boundsOf(points);
	return b.right - b.left > .01 && b.bottom - b.top > .01 && inside(b, canvas) ? b : void 0;
};
var hasHouse = (canvas) => {
	if (!close$1(canvas.width, 400) || !close$1(canvas.height, 300)) return false;
	return visible(canvas, "rectangle", "orange").some((rectangle) => {
		const wall = box(rectangle, canvas);
		if (wall === void 0) return false;
		return visible(canvas, "polygon", "brown").some((polygon) => {
			const vertices = triangle(polygon);
			if (vertices.length !== 3) return false;
			const roof = boundsOf(vertices);
			if (!inside(roof, canvas) || roof.bottom - roof.top <= .01 || !close$1(roof.bottom, wall.top) || roof.left > wall.left + .01 || roof.right < wall.right - .01) return false;
			const base = vertices.filter((p) => close$1(p.y, roof.bottom)).toSorted((a, b) => a.x - b.x);
			const left = base[0];
			const right = base[1];
			const apex = vertices.find((p) => !close$1(p.y, roof.bottom));
			if (base.length !== 2 || left === void 0 || right === void 0 || apex === void 0 || left.x > wall.left + .01 || right.x < wall.right - .01 || apex.x <= left.x || apex.x >= right.x) return false;
			return visible(canvas, "oval", "yellow").some((oval) => {
				const sun = box(oval, canvas);
				if (sun === void 0 || !close$1(sun.right - sun.left, sun.bottom - sun.top)) return false;
				const separate = (b) => sun.right <= b.left + .01 || sun.left >= b.right - .01 || sun.bottom <= b.top + .01 || sun.top >= b.bottom - .01;
				return separate(wall) && separate(roof);
			});
		});
	});
};
var hasTrees = (canvas, count) => {
	const trees = visible(canvas, "polygon", "green").flatMap((item) => {
		const vertices = triangle(item);
		if (vertices.length !== 3) return [];
		const b = boundsOf(vertices);
		const base = vertices.filter((p) => close$1(p.y, b.bottom));
		const apex = vertices.find((p) => !close$1(p.y, b.bottom));
		if (base.length !== 2 || apex === void 0 || !close$1(b.bottom - b.top, 100) || b.right - b.left <= .01 || !inside(b, canvas)) return [];
		const left = base[0];
		const right = base[1];
		if (left === void 0 || right === void 0 || close$1(left.x, right.x) || !close$1(apex.x, (left.x + right.x) / 2)) return [];
		return [b];
	});
	return trees.filter((b, i) => trees.findIndex((a) => close$1(a.left, b.left) && close$1(a.right, b.right) && close$1(a.top, b.top) && close$1(a.bottom, b.bottom)) === i).length >= count;
};
/** Accept either direction of a straight line, including collinear intermediate points. */
var coversLine = (item, fixed, vertical) => {
	const points = pointsOf(item);
	if (points.length < 2 || item.smooth) return false;
	const axis = (p) => vertical ? p.y : p.x;
	return points.every((p) => close$1(vertical ? p.x : p.y, fixed)) && close$1(Math.min(...points.map(axis)), 0) && close$1(Math.max(...points.map(axis)), 300);
};
var hasBoard = (canvas) => {
	if (!close$1(canvas.width, 300) || !close$1(canvas.height, 300)) return false;
	const lines = visible(canvas, "line").filter((i) => i.fill !== "" && i.width > 0 && i.dash.length === 0);
	return [100, 200].every((fixed) => lines.some((line) => coversLine(line, fixed, true)) && lines.some((line) => coversLine(line, fixed, false))) && lines.every((line) => [100, 200].some((fixed) => coversLine(line, fixed, true) || coversLine(line, fixed, false)));
};
// src/quests/run.ts
var TurnEnds = {
	/** The program ended. */
	Finished: "Finished",
	/** The program is at `mainloop()`: its windows wait for user actions. */
	Waiting: "Waiting",
	/** The program asks for more values with `input()` (or a dialog asks) than the trial gives. */
	NeedInput: "NeedInput",
	/** The program asks data from the web (`get_json`) that the trial does not give. */
	NeedData: "NeedData",
	Failed: "Failed",
	OutputLimit: "OutputLimit",
	TimeLimit: "TimeLimit",
	/** The engine did not load (no network on the first run). */
	LoadFailed: "LoadFailed"
};
/** A driver on a new Web Worker. The time limit counts from `Started` and from `Handling`, as in the IDE. */
var workerDriver = (createWorker) => () => {
	const state = {
		pending: null,
		timer: null
	};
	const stopTimer = () => {
		if (state.timer !== null) clearTimeout(state.timer);
		state.timer = null;
	};
	const finish = (end, traceback) => {
		stopTimer();
		const p = state.pending;
		if (p === null) return;
		state.pending = null;
		p.resolve({
			end,
			output: p.output,
			scene: p.scene,
			traceback,
			dialogs: p.dialogs,
			ops: p.ops
		});
	};
	const startTimer = () => {
		stopTimer();
		state.timer = setTimeout(() => {
			port.terminate();
			finish(TurnEnds.TimeLimit, "");
		}, TimeLimitMs);
	};
	const onMessage = (message) => {
		const p = state.pending;
		switch (message._tag) {
			case "Started":
			case "Handling": return startTimer();
			case "Progress":
				if (p === null) return;
				p.output += message.chunks.filter((c) => c.kind === ChunkKinds.Output).map((c) => c.text).join("");
				p.scene = message.scenes.at(-1) ?? p.scene;
				p.dialogs.push(...message.dialogs);
				p.ops.push(...message.ops);
				return;
			case "Checked": return;
			case "Waiting":
			case "Finished":
			case "NeedInput":
			case "NeedData":
			case "OutputLimit": return finish(message._tag, "");
			case "Asking": return finish(TurnEnds.NeedInput, "");
			case "Failed": return finish(TurnEnds.Failed, message.traceback);
			case "LoadFailed": return finish(TurnEnds.LoadFailed, "");
		}
	};
	const port = createWorker(onMessage);
	const turn = (send) => new Promise((resolve) => {
		state.pending = {
			output: "",
			scene: "",
			dialogs: [],
			ops: [],
			resolve
		};
		send();
	});
	return {
		run: (code, input, web) => turn(() => port.post({
			_tag: "Run",
			code,
			inputs: inputLines(input),
			seed: 1,
			web
		})),
		event: (input) => turn(() => port.post({
			_tag: "Event",
			input,
			layout: []
		})),
		close: () => {
			stopTimer();
			port.terminate();
		}
	};
};
// src/quests/check.ts
/**
* Checks of the Python tasks: the words a program must use (on the syntax tree, the program does not run),
* the trials (the program runs), and the answers. Every message is in Ukrainian, in the words of a teacher.
*/
/** Output as the student sees it: `\r\n` is `\n`, spaces at the ends of lines and empty lines at the end do not count. */
var normalizeOutput = (raw) => raw.normalize("NFC").replace(/\r\n?/g, "\n").split("\n").map((line) => line.replace(/[ \t ]+$/, "")).join("\n").replace(/\n+$/, "");
/** An answer as the student may type it: letter case, ґ/г, apostrophes, spaces and the last full stop do not count. */
var normalizeAnswer = (s) => s.trim().toLowerCase().replace(/ґ/g, "г").replace(/[’ʼ`]/g, "'").replace(/[.,!]+$/g, "").replace(/\s+/g, " ");
var answerIsRight = (step, text) => {
	const a = normalizeAnswer(text);
	return a !== "" && step.accepted.some((x) => normalizeAnswer(x) === a);
};
/** Keywords (`for`, `while`, `elif`…) and names (`input`, `Entry`, `mainloop`…) in the code; text in strings and comments does not count. */
var wordsOf = (code) => {
	const words = /* @__PURE__ */ new Set();
	parser.parse(code).iterate({ enter: (node) => {
		if (node.name === "VariableName" || node.name === "PropertyName") words.add(code.slice(node.from, node.to));
		else if (/^[a-z]+$/.test(node.name)) words.add(node.name);
	} });
	return words;
};
/** Words of `mustUse` that the code does not have. */
var missingWords = (step, code) => {
	const words = wordsOf(code);
	return step.mustUse.filter((w) => !words.has(w));
};
/**
* The requirements of a program step for the code that the student types now: each word of `mustUse` (checked on
* the syntax tree at once) and each trial. `passed` has a mark for each trial, in order: true only when the last
* check of this same code passed the trial, so after a change the student must check again.
*/
var requirementsOf = (step, code, passed) => {
	const missing = missingWords(step, code);
	return [...step.mustUse.map((w) => ({
		text: `У програмі є \`${w}\``,
		met: !missing.includes(w)
	})), ...step.trials.map((t, i) => ({
		text: `Тест: ${t.label}`,
		met: passed[i] === true
	}))];
};
/** The marks of `requirementsOf` from the results of a check: true for each trial that passed. */
var passedMarks = (results) => results.map((r) => r._tag === "Passed");
var noCompare = { _tag: "None" };
/** A message about a turn that did not end as the trial needs, or "" when the turn is fine. */
var turnProblem = (turn, code) => {
	switch (turn.end) {
		case TurnEnds.Finished:
		case TurnEnds.Waiting: return "";
		case TurnEnds.NeedInput: return "Програма чекає більше значень, ніж дає це випробування. Перевір, скільки разів у ній викликається `input()`.";
		case TurnEnds.NeedData: return "Програма просить дані з адреси, якої немає в цьому завданні. Перевір адресу в `get_json()`: її треба взяти з умови без змін.";
		case TurnEnds.Failed: {
			const error = explainError(turn.traceback, code);
			return `Програма зупинилася з помилкою${error.line._tag === "Some" ? ` у рядку ${error.line.value}` : ""}: ${error.explanation}`;
		}
		case TurnEnds.OutputLimit: return "Програма вивела забагато тексту. Можливо, цикл ніколи не закінчується.";
		case TurnEnds.TimeLimit: return "Програма працювала понад 5 секунд. Можливо, цикл `while` ніколи не закінчується.";
		case TurnEnds.LoadFailed: return "Не вдалося завантажити Python. Перевір інтернет і спробуй ще раз.";
	}
};
var runConsole = async (driver, code, trial) => {
	const turn = await driver.run(code, trial.input, trial.web);
	const problem = turnProblem(turn, code);
	const got = normalizeOutput(turn.output);
	const want = normalizeOutput(trial.output);
	const compare = {
		_tag: "Output",
		got,
		want
	};
	if (problem !== "") return {
		_tag: "Wrong",
		label: trial.label,
		message: problem,
		compare
	};
	if (got === want) return {
		_tag: "Passed",
		label: trial.label
	};
	const known = trial.mistakes.find((m) => normalizeOutput(m.output) === got);
	return {
		_tag: "Wrong",
		label: trial.label,
		message: known === void 0 ? trial.why : known.why,
		compare
	};
};
var sceneOf = (json) => {
	const update = decodeScene(json);
	return update._tag === "Scene" && update.scene.windows.some((w) => w.visible) ? update.scene : null;
};
var byId = (a, b) => a.id - b.id;
/** Widgets that a geometry manager shows: a `Label` without `.pack()` is not in the window. */
var shownWidgets = (scene) => scene.widgets.filter((w) => w.manager.kind !== TkManagerKinds.None);
/** The user action for a trial action, or a message when the window has no such field or button. */
var inputFor = (scene, action) => {
	switch (action._tag) {
		case "Type": {
			const field = shownWidgets(scene).filter((w) => w.kind === "Entry").sort(byId)[action.field - 1];
			return field === void 0 ? `У вікні немає ${action.field}-го поля для введення (\`Entry\`).` : {
				_tag: "Edit",
				widget: field.id,
				text: action.text
			};
		}
		case "Click": {
			const button = shownWidgets(scene).find((w) => w.kind === "Button" && w.text.trim() === action.button);
			return button === void 0 ? `У вікні немає кнопки з написом «${action.button}».` : {
				_tag: "Invoke",
				widget: button.id
			};
		}
		case "Pick": {
			const choice = shownWidgets(scene).find((w) => (w.kind === "Checkbutton" || w.kind === "Radiobutton") && w.text.trim() === action.text);
			return choice === void 0 ? `У вікні немає прапорця (\`Checkbutton\`) або перемикача (\`Radiobutton\`) з написом «${action.text}».` : {
				_tag: "Invoke",
				widget: choice.id
			};
		}
		case "Key": {
			const window = scene.windows.find((w) => w.visible);
			const widget = scene.focus !== 0 ? scene.focus : window === void 0 ? 0 : window.id;
			return {
				_tag: "Key",
				kind: KeyKinds.Press,
				widget,
				keysym: keysym(action.key),
				char: keyChar(action.key),
				keycode: keyCode(action.key),
				modifiers: []
			};
		}
		case "Tap": {
			const window = scene.windows.find((w) => w.visible);
			if (window === void 0) return NO_WINDOW;
			return {
				_tag: "Mouse",
				kind: MouseKinds.Press,
				widget: window.id,
				item: 0,
				button: 1,
				count: 1,
				buttons: 1,
				delta: 0,
				x: action.x,
				y: action.y,
				rootX: window.x + action.x,
				rootY: window.y + action.y,
				modifiers: []
			};
		}
	}
};
var NUMBER = /-?\d+(?:[.,]\d+)?(?:e[+-]?\d+)?/gi;
var EPSILON = 1e-9;
var lastNumber = (text) => {
	const found = text.match(NUMBER);
	const last = found === null ? void 0 : found.at(-1);
	return last === void 0 ? NaN : Number(last.replace(",", "."));
};
var isNumber = (text) => /^-?\d+(?:[.,]\d+)?$/.test(text.trim());
/** True when a widget text shows the wanted value (see `WindowCheck` "Shows"). */
var showsValue = (text, want) => isNumber(want) ? Math.abs(lastNumber(text) - Number(want.trim().replace(",", "."))) < EPSILON : text.toLowerCase().includes(want.trim().toLowerCase());
var quoted = (texts) => texts.filter((t) => t.trim() !== "").map((t) => `«${t.trim()}»`).join(", ");
/** Names of the shapes of a `Canvas`, for the messages. */
var shapeNames = {
	rectangle: "прямокутників (`create_rectangle`)",
	oval: "овалів (`create_oval`)",
	polygon: "многокутників (`create_polygon`)",
	line: "ліній (`create_line`)",
	text: "написів (`create_text`)"
};
/** A message when the window does not meet the check, or "". */
var windowProblem = (seen, check, why) => {
	const { scene, typed } = seen;
	switch (check._tag) {
		case "Title": {
			const titles = scene.windows.map((w) => w.title);
			return titles.includes(check.text) ? "" : `Заголовок вікна ${quoted(titles) || "порожній"}, а треба «${check.text}». ${why}`;
		}
		case "Widget": return shownWidgets(scene).some((w) => w.kind === check.kind && (check.text === "" || w.text.trim() === check.text)) ? "" : why;
		case "Shows": {
			const shown = shownWidgets(scene).filter((w) => (w.kind === "Label" || w.kind === "Entry") && !typed.has(w.id));
			if (shown.some((w) => showsValue(w.text, check.text))) return "";
			const now = quoted(shown.map((w) => w.text));
			return `${why} Треба, щоб вікно показало ${check.text}${now === "" ? "." : `, а воно показує: ${now}.`}`;
		}
		case "Size": {
			const window = scene.windows.find((w) => w.visible);
			if (window !== void 0 && window.width === check.width && window.height === check.height) return "";
			const now = window === void 0 || window.width < 0 ? "розмір не задано" : `зараз ${window.width}x${window.height}`;
			return `Вікно має бути ${check.width}x${check.height} (${now}). ${why}`;
		}
		case "Background": {
			const window = scene.windows.find((w) => w.visible);
			const bg = window === void 0 ? "" : window.bg.toLowerCase();
			return bg === check.color.toLowerCase() ? "" : `Фон вікна має бути «${check.color}»${bg === "" ? "" : `, а він «${bg}»`}. ${why}`;
		}
		case "Message": {
			const want = check.text.toLowerCase();
			if (seen.dialogs.some((d) => d.title.toLowerCase().includes(want) || d.message.toLowerCase().includes(want))) return "";
			return seen.dialogs.length === 0 ? `Вікно повідомлення не з'явилося. ${why}` : `Вікно повідомлення з'явилося, але в ньому немає «${check.text}». ${why}`;
		}
		case "CanvasHouse": return shownWidgets(scene).some((w) => w.kind === "Canvas" && hasHouse(w)) ? "" : "На полотні 400 × 300 має бути прямокутний будинок, трикутний дах над ним і кругле сонце поруч. " + why;
		case "CanvasTrees": return shownWidgets(scene).some((w) => w.kind === "Canvas" && hasTrees(w, check.count)) ? "" : `Намалюй щонайменше ${check.count} різних зелених трикутників: верхівка на 100 пікселів вище середини горизонтальної основи. ${why}`;
		case "CanvasBoard": return shownWidgets(scene).some((w) => w.kind === "Canvas" && hasBoard(w)) ? "" : "На полотні 300 × 300 потрібні дві вертикальні й дві горизонтальні лінії на координатах 100 і 200, від краю до краю. " + why;
		case "Draws": {
			const fits = shownWidgets(scene).filter((w) => w.kind === "Canvas").flatMap((w) => w.items).filter((i) => i.type === check.shape && !i.hidden && (check.fill === "" || i.fill.toLowerCase() === check.fill.toLowerCase()));
			if (fits.length >= check.count) return "";
			const color = check.fill === "" ? "" : ` кольору «${check.fill}»`;
			return `На полотні має бути щонайменше ${check.count} ${shapeNames[check.shape] ?? check.shape}${color}, а є ${fits.length}. ${why}`;
		}
	}
};
var dialogsOf = (turn) => turn.dialogs.flatMap((json) => {
	const dialog = decodeDialog(json);
	return dialog._tag === "Some" ? [dialog.value] : [];
});
var NO_WINDOW = "Вікно не відкрилося або закрилося. Перевір, що програма створює вікно `Tk()` і закінчується рядком `root.mainloop()` (з назвою твого вікна).";
var runWindow = async (driver, code, trial) => {
	const wrong = (message) => ({
		_tag: "Wrong",
		label: trial.label,
		message,
		compare: noCompare
	});
	const first = await driver.run(code, "", []);
	const problem = turnProblem(first, code);
	if (problem !== "") return wrong(problem);
	let scene = first.end === TurnEnds.Waiting ? sceneOf(first.scene) : null;
	const typed = /* @__PURE__ */ new Set();
	const dialogs = [...dialogsOf(first)];
	for (const action of trial.actions) {
		if (scene === null) return wrong(NO_WINDOW);
		const input = inputFor(scene, action);
		if (typeof input === "string") return wrong(input);
		if (input._tag === "Edit") typed.add(input.widget);
		const turn = await driver.event(input);
		const failed = turnProblem(turn, code);
		if (failed !== "") return wrong(failed);
		dialogs.push(...dialogsOf(turn));
		scene = turn.end !== TurnEnds.Waiting ? null : turn.scene === "" ? scene : sceneOf(turn.scene);
	}
	if (scene === null) return wrong(NO_WINDOW);
	const seen = {
		scene,
		dialogs,
		typed
	};
	const message = trial.expect.map((c) => windowProblem(seen, c, trial.why)).find((m) => m !== "");
	return message === void 0 ? {
		_tag: "Passed",
		label: trial.label
	} : wrong(message);
};
/** Two lines in one direction that touch are one line: `forward(50)` two times is a line of 100. */
var LINE_TOLERANCE = 1;
var SAME_DIRECTION = .9999;
var lengthOf = (s) => Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
var continues = (a, b) => {
	const la = lengthOf(a);
	const lb = lengthOf(b);
	if (la === 0 || lb === 0) return false;
	const touch = Math.hypot(b.x1 - a.x2, b.y1 - a.y2) < LINE_TOLERANCE / 10;
	const dot = ((a.x2 - a.x1) * (b.x2 - b.x1) + (a.y2 - a.y1) * (b.y2 - b.y1)) / (la * lb);
	return touch && dot > SAME_DIRECTION;
};
/** The lines that the turtle drew with the pen down, after the last `clear()`. */
var linesOf = (ops) => {
	let lines = [];
	let x = 0;
	let y = 0;
	for (const op of ops) {
		if (op._tag === "Clear") lines = [];
		if (op._tag !== "Move") continue;
		const segment = {
			x1: x,
			y1: y,
			x2: op.x,
			y2: op.y
		};
		x = op.x;
		y = op.y;
		if (!op.pen || lengthOf(segment) === 0) continue;
		const last = lines.at(-1);
		if (last !== void 0 && continues(last, segment)) lines = [...lines.slice(0, -1), {
			...last,
			x2: op.x,
			y2: op.y
		}];
		else lines = [...lines, segment];
	}
	return lines;
};
var afterClear = (ops) => {
	const last = ops.findLastIndex((op) => op._tag === "Clear");
	return ops.slice(last + 1);
};
/** "4 відрізки довжиною 100, 2 відрізки довжиною 50" or "жодного відрізка". */
var linesSummary = (lines) => {
	const counts = /* @__PURE__ */ new Map();
	for (const line of lines) {
		const length = Math.round(lengthOf(line));
		counts.set(length, (counts.get(length) ?? 0) + 1);
	}
	if (counts.size === 0) return "жодного відрізка";
	return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([length, count]) => `${count} шт. довжиною ${length}`).join(", ");
};
var near = (a, b, tolerance = LINE_TOLERANCE) => Math.abs(a - b) <= tolerance;
var close = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) <= LINE_TOLERANCE;
var startOf = (s) => [s.x1, s.y1];
var endOf = (s) => [s.x2, s.y2];
/** Reconstruct closed outlines from their endpoints, independent of stroke order and direction.
* Each vertex must have exactly two incident edges. Reject branches, duplicate edges and open paths.
* Crossings inside edges (for example the five-point star) are not vertices.
*/
var closedOutlines = (lines) => {
	const vertices = [];
	const edges = [];
	const incident = [];
	const vertex = (point) => {
		const found = vertices.findIndex((p) => close(p, point));
		if (found >= 0) return found;
		vertices.push(point);
		incident.push([]);
		return vertices.length - 1;
	};
	for (const line of lines) {
		const a = vertex(startOf(line));
		const b = vertex(endOf(line));
		if (a === b || edges.some((edge) => edge.a === a && edge.b === b || edge.a === b && edge.b === a)) return null;
		const index = edges.length;
		edges.push({
			a,
			b,
			line
		});
		incident[a].push(index);
		incident[b].push(index);
	}
	if (incident.some((list) => list.length !== 2)) return null;
	const used = /* @__PURE__ */ new Set();
	const outlines = [];
	for (let index = 0; index < edges.length; index++) {
		if (used.has(index)) continue;
		const first = edges[index];
		const outline = [];
		let current = first.a;
		let next = index;
		while (!used.has(next)) {
			const edge = edges[next];
			const forward = edge.a === current;
			if (!forward && edge.b !== current) return null;
			const line = edge.line;
			outline.push(forward ? line : {
				x1: line.x2,
				y1: line.y2,
				x2: line.x1,
				y2: line.y1
			});
			used.add(next);
			current = forward ? edge.b : edge.a;
			if (current === first.a) break;
			const unused = incident[current].find((id) => !used.has(id));
			if (unused === void 0) return null;
			next = unused;
		}
		if (current !== first.a || outline.length < 3) return null;
		outlines.push(outline);
	}
	return outlines;
};
var regularOutline = (lines, count, length, angle) => {
	if (lines.length !== count || lines.some((s) => !near(lengthOf(s), length))) return false;
	let direction = 0;
	for (let i = 0; i < count; i++) {
		const a = lines[i];
		const b = lines[(i + 1) % count];
		if (!close(endOf(a), startOf(b))) return false;
		const turn = Math.atan2((a.x2 - a.x1) * (b.y2 - b.y1) - (a.y2 - a.y1) * (b.x2 - b.x1), (a.x2 - a.x1) * (b.x2 - b.x1) + (a.y2 - a.y1) * (b.y2 - b.y1)) * 180 / Math.PI;
		if (!near(Math.abs(turn), angle, 1) || i > 0 && Math.sign(turn) !== direction) return false;
		direction = Math.sign(turn);
	}
	return true;
};
var regular = (lines, count, length, angle) => {
	const outlines = closedOutlines(lines);
	return outlines !== null && outlines.length === 1 && regularOutline(outlines[0], count, length, angle);
};
var bounds = (points) => ({
	left: Math.min(...points.map((p) => p[0])),
	right: Math.max(...points.map((p) => p[0])),
	bottom: Math.min(...points.map((p) => p[1])),
	top: Math.max(...points.map((p) => p[1]))
});
var fillPoints = (values) => {
	const points = [];
	for (let i = 0; i + 1 < values.length; i += 2) {
		const p = [values[i], values[i + 1]];
		if (points.length === 0 || !close(points.at(-1), p)) points.push(p);
	}
	if (points.length > 1 && close(points[0], points.at(-1))) points.pop();
	return points;
};
var rectangleBounds = (points, width, height) => {
	if (points.length < 4) return null;
	const b = bounds(points);
	if (!near(b.right - b.left, width) || !near(b.top - b.bottom, height)) return null;
	if (![
		[b.left, b.bottom],
		[b.right, b.bottom],
		[b.right, b.top],
		[b.left, b.top]
	].every((corner) => points.some((p) => close(p, corner)))) return null;
	let perimeter = 0;
	for (let i = 0; i < points.length; i++) {
		const p = points[i];
		const q = points[(i + 1) % points.length];
		const horizontal = near(p[1], q[1]) && (near(p[1], b.bottom) || near(p[1], b.top));
		const vertical = near(p[0], q[0]) && (near(p[0], b.left) || near(p[0], b.right));
		if (!horizontal && !vertical) return null;
		perimeter += Math.hypot(q[0] - p[0], q[1] - p[1]);
	}
	return near(perimeter, 2 * (width + height), 4) ? b : null;
};
var drawingGeometry = (ops, check) => {
	const drawn = afterClear(ops);
	const lines = linesOf(ops);
	const fills = drawn.filter((op) => op._tag === "Fill");
	switch (check._tag) {
		case "RegularPolygon": return regular(lines, check.count, check.length, check.angle);
		case "DistinctDots": {
			const points = [];
			for (const op of drawn) if (op._tag === "Dot" && !points.some((p) => close(p, [op.x, op.y]))) points.push([op.x, op.y]);
			return points.length === check.count;
		}
		case "FilledCircle": return fills.some((op) => {
			if (op.color.toLowerCase() !== check.color) return false;
			const points = fillPoints(op.points);
			if (points.length < 12) return false;
			const b = bounds(points);
			const center = [(b.left + b.right) / 2, (b.bottom + b.top) / 2];
			if (!near(b.right - b.left, 2 * check.radius, 2) || !near(b.top - b.bottom, 2 * check.radius, 2)) return false;
			if (!points.every((p) => near(Math.hypot(p[0] - center[0], p[1] - center[1]), check.radius, 2))) return false;
			let sweep = 0;
			for (let i = 0; i < points.length; i++) {
				const p = points[i];
				const q = points[(i + 1) % points.length];
				const ax = p[0] - center[0], ay = p[1] - center[1];
				const bx = q[0] - center[0], by = q[1] - center[1];
				const turn = Math.atan2(ax * by - ay * bx, ax * bx + ay * by);
				if (Math.abs(turn) > Math.PI / 6) return false;
				sweep += turn;
			}
			return near(Math.abs(sweep), 2 * Math.PI, .05);
		});
		case "Flag": {
			const rectangles = (color) => fills.filter((op) => op.color.toLowerCase() === color).flatMap((op) => {
				const b = rectangleBounds(fillPoints(op.points), check.width, check.height);
				return b === null ? [] : [b];
			});
			return rectangles("blue").some((blue) => rectangles("yellow").some((yellow) => near(blue.left, yellow.left) && near(blue.right, yellow.right) && near(blue.bottom, yellow.top)));
		}
		case "PolygonGroup": {
			if (lines.length !== check.count * check.sides) return false;
			const outlines = closedOutlines(lines);
			if (outlines === null || outlines.length !== check.count) return false;
			if (!outlines.every((shape) => regularOutline(shape, check.sides, check.length, 360 / check.sides))) return false;
			const boxes = outlines.map((shape) => bounds(shape.map(startOf)));
			if (check.columns === 0) {
				const sorted = boxes.sort((a, b) => a.left - b.left);
				const first = sorted[0];
				return first !== void 0 && sorted.every((b, i) => near(b.left, first.left + i * check.spacing) && near(b.bottom, first.bottom) && near(b.top, first.top));
			}
			return Array.from({ length: check.count }, (_, i) => i).every((i) => boxes.some((b) => near(b.left, i % check.columns * check.spacing) && near(b.bottom, Math.floor(i / check.columns) * check.spacing) && near(b.right - b.left, check.length) && near(b.top - b.bottom, check.length)));
		}
		default: return true;
	}
};
var drawingProblem = (ops, check, why) => {
	const drawn = afterClear(ops);
	switch (check._tag) {
		case "RegularPolygon":
		case "DistinctDots":
		case "FilledCircle":
		case "Flag":
		case "PolygonGroup": return drawingGeometry(ops, check) ? "" : `Форма або розташування елементів не відповідає завданню. ${why}`;
		case "Lines": {
			const lines = linesOf(ops);
			const fit = lines.filter((l) => Math.abs(lengthOf(l) - check.length) <= LINE_TOLERANCE).length;
			if (fit === check.count) return "";
			return `Черепашка намалювала ${fit} відрізків довжиною ${check.length}, а треба ${check.count}. Зараз на малюнку: ${linesSummary(lines)}. ${why}`;
		}
		case "Color": {
			const want = check.color.toLowerCase();
			return drawn.some((op) => op._tag === "Move" && op.pen && op.color.toLowerCase() === want) ? "" : `На малюнку немає ліній кольору «${check.color}». ${why}`;
		}
		case "Fill": {
			const want = check.color.toLowerCase();
			return drawn.some((op) => op._tag === "Fill" && op.color.toLowerCase() === want) ? "" : `На малюнку немає фігури, зафарбованої кольором «${check.color}». ${why}`;
		}
		case "Dots": {
			const dots = drawn.filter((op) => op._tag === "Dot").length;
			return dots >= check.count ? "" : `Черепашка поставила ${dots} крапок, а треба щонайменше ${check.count}. ${why}`;
		}
		case "NoLines": {
			const lines = linesOf(ops);
			return lines.length === 0 ? "" : `Черепашка лишила слід: ${linesSummary(lines)}. ${why}`;
		}
	}
};
var runDrawing = async (driver, code, trial) => {
	const turn = await driver.run(code, trial.input, []);
	const problem = turnProblem(turn, code);
	const message = problem !== "" ? problem : trial.expect.map((c) => drawingProblem(turn.ops, c, trial.why)).find((m) => m !== "");
	return message === void 0 ? {
		_tag: "Passed",
		label: trial.label
	} : {
		_tag: "Wrong",
		label: trial.label,
		message,
		compare: noCompare
	};
};
var runOn = (driver, code, trial) => {
	switch (trial._tag) {
		case "Console": return runConsole(driver, code, trial);
		case "Window": return runWindow(driver, code, trial);
		case "Drawing": return runDrawing(driver, code, trial);
	}
};
/** Runs one trial on a fresh engine: a program of the previous trial does not change the next one. */
var runTrial = async (drivers, code, trial) => {
	const driver = drivers();
	try {
		return await runOn(driver, code, trial);
	} finally {
		driver.close();
	}
};
var LOAD_FAILED = "Не вдалося завантажити Python. Перевір інтернет і спробуй ще раз.";
/** Checks a program: first the words it must use, then every trial. */
var checkProgram = async (drivers, step, code) => {
	const missing = missingWords(step, code);
	if (missing.length > 0) return {
		_tag: "MustUse",
		words: missing
	};
	const trials = [];
	for (const trial of step.trials) trials.push(await runTrial(drivers, code, trial));
	if (trials.some((t) => t._tag === "Wrong" && t.message === LOAD_FAILED)) return { _tag: "LoadFailed" };
	return trials.every((t) => t._tag === "Passed") ? {
		_tag: "Solved",
		trials
	} : {
		_tag: "Failed",
		trials
	};
};
/** A short message about a verdict, in Ukrainian. Words in `backticks` are code. */
var verdictMessage = (verdict) => {
	switch (verdict._tag) {
		case "Solved": return "Усі випробування пройдено!";
		case "Failed": return `Пройдено ${verdict.trials.filter((t) => t._tag === "Passed").length} з ${verdict.trials.length} випробувань. Подивись, що пішло не так, виправ програму й перевір ще раз.`;
		case "MustUse": return `У цьому завданні програма має використати ${verdict.words.map((w) => `\`${w}\``).join(", ")}.`;
		case "LoadFailed": return LOAD_FAILED;
	}
};
/** The result of a check in one line for the teacher: the first failed test with its message, or `verdictMessage`. */
var verdictLine = (verdict) => {
	if (verdict._tag !== "Failed") return verdictMessage(verdict);
	const wrong = verdict.trials.find((t) => t._tag === "Wrong");
	return wrong !== void 0 && wrong._tag === "Wrong" ? `Тест не пройдено: ${wrong.label}. ${wrong.message}` : verdictMessage(verdict);
};
// src/quests/progress.ts
/** Progress in a mission: the order of the steps, the next step, the score and the report for the host app. */
var allSteps = (m) => m.chapters.flatMap((c) => c.steps);
/** Steps that the student must solve: lessons do not count. */
var taskSteps = (m) => allSteps(m).flatMap((s) => s.kind === "lesson" ? [] : [s]);
var emptyProgress = (m) => ({
	missionId: m.id,
	solved: [],
	answers: {},
	drafts: {},
	hintsUsed: {}
});
var isStepDone = (p, stepId) => p.solved.includes(stepId);
/** The first step that is not done, or `undefined` when the mission is complete. Steps open one by one. */
var currentStep = (m, p) => allSteps(m).find((s) => !isStepDone(p, s.id));
/** The progress with one more solved step and its accepted program or answer ("" for a lesson). */
var markSolved = (p, stepId, accepted) => isStepDone(p, stepId) ? p : {
	...p,
	solved: [...p.solved, stepId],
	answers: accepted === "" ? p.answers : {
		...p.answers,
		[stepId]: accepted
	}
};
var HINT_COST = .25;
var MIN_STEP_POINTS = .5;
/** Score from 0 to 1 for the solved task steps: 1 per step, minus 0.25 per hint, but at least 0.5 per step. */
var missionScore = (m, solved, hintsUsed) => {
	const steps = taskSteps(m);
	const points = steps.filter((s) => solved.includes(s.id)).reduce((sum, s) => sum + Math.max(MIN_STEP_POINTS, 1 - HINT_COST * Math.max(0, hintsUsed[s.id] ?? 0)), 0);
	return steps.length === 0 ? 0 : Number((points / steps.length).toFixed(2));
};
var makeReport = (m, p, stepId) => {
	const tasks = taskSteps(m);
	const solvedSteps = tasks.filter((s) => p.solved.includes(s.id)).length;
	return {
		missionId: m.id,
		stepId,
		solvedSteps,
		totalSteps: tasks.length,
		finished: solvedSteps === tasks.length,
		score: missionScore(m, p.solved, p.hintsUsed),
		progress: p
	};
};
/**
* Checks every task step of a mission again with the saved answers, for example on a server before it gives a
* certificate. A step without an answer does not pass.
*/
var checkMission = async (drivers, m, answers) => {
	const checks = [];
	for (const step of taskSteps(m)) {
		const answer = Object.hasOwn(answers, step.id) ? answers[step.id] : void 0;
		const passed = answer === void 0 ? false : step.kind === "answer" ? answerIsRight(step, answer) : (await checkProgram(drivers, step, answer))._tag === "Solved";
		checks.push({
			stepId: step.id,
			passed
		});
	}
	return checks;
};
// src/quests/types.ts
/** The name of the course of the missions, shown in the top bar of a mission. */
var courseTitle = "EduPython Lab";
/**
* Who a story line is from. `Client`: the brief of the client who ordered the program (shown as the order).
* `Note`: a short fact or an explanation of the course. There is no character: the texts are written in a business tone.
*/
var Speakers = {
	Client: "client",
	Note: "note"
};
// src/quests/curriculum.ts
var topic = (grade, paragraph, title, words) => ({
	id: `${grade}-${paragraph}`,
	grade,
	paragraph,
	title,
	words
});
var topics = [
	topic(5, 20, "Середовище опису та виконання алгоритмів", ["print"]),
	topic(5, 21, "Основні поняття мови Python", []),
	topic(5, 22, "Лінійні алгоритми", ["input", "int"]),
	topic(5, 23, "Математичні оператори Python", [
		"from",
		"import",
		"random",
		"randint"
	]),
	topic(5, 24, "«Черепашача» графіка", [
		"turtle",
		"forward",
		"fd",
		"back",
		"bk",
		"left",
		"lt",
		"right",
		"rt",
		"up",
		"down",
		"goto",
		"circle",
		"dot",
		"width",
		"home"
	]),
	topic(5, 25, "Алгоритми створення зображень", [
		"setup",
		"bgcolor",
		"color",
		"begin_fill",
		"end_fill",
		"fillcolor",
		"write",
		"shape",
		"stamp",
		"shapesize"
	]),
	topic(5, 26, "Логічні вирази", [
		"and",
		"or",
		"not",
		"True",
		"False"
	]),
	topic(5, 27, "Команда if", ["if", "str"]),
	topic(5, 28, "Команда if...else", ["else", "float"]),
	topic(5, 29, "Цикл із параметром", [
		"for",
		"in",
		"range",
		"pass",
		"<list>"
	]),
	topic(5, 30, "Цикли для побудови зображень", [
		"<index>",
		"hideturtle",
		"speed"
	]),
	topic(6, 18, "Величини. Команда присвоювання", ["<+=>"]),
	topic(6, 19, "Вкладені цикли з лічильником", [
		"penup",
		"pendown",
		"Turtle",
		"end"
	]),
	topic(6, 20, "Вкладені розгалуження", ["elif"]),
	topic(6, 21, "Цикли з передумовою", [
		"while",
		"xcor",
		"ycor"
	]),
	topic(6, 22, "Вкладені цикли та розгалуження", ["break"]),
	topic(7, 8, "Мова Python. Лінійні проєкти", ["round", "abs"]),
	topic(7, 9, "Розгалуження. Проєкти з розгалуженнями", []),
	topic(7, 10, "Підпрограми", [
		"def",
		"return",
		"len",
		"sum"
	]),
	topic(7, 11, "Проєкти з вікнами", [
		"tkinter",
		"Tk",
		".title",
		".geometry",
		".mainloop"
	]),
	topic(7, 12, "Події. Обробники подій. Вікна повідомлень", [
		"<f-string>",
		"messagebox",
		"showinfo",
		".bind"
	]),
	topic(7, 13, "Графічні зображення на вікні", [
		"Canvas",
		".pack",
		"create_line",
		"create_rectangle",
		"create_oval",
		"create_polygon",
		".delete"
	]),
	topic(8, 12, "Кнопка", ["Button", ".place"]),
	topic(8, 13, "Напис", ["Label"]),
	topic(8, 14, "Поле. Вхідні та вихідні дані", [
		"Entry",
		".get",
		".insert",
		"focus_set",
		"END"
	]),
	topic(8, 15, "Логічні вирази. Логічні змінні", []),
	topic(8, 16, "Віконні проєкти з розгалуженнями", ["showerror", "showwarning"]),
	topic(8, 17, "Прапорці та перемикачі", [
		"Checkbutton",
		"Radiobutton",
		"IntVar",
		"BooleanVar",
		".set"
	]),
	topic(8, 18, "Цикли з лічильником", ["list"]),
	topic(8, 19, "Цикли з передумовою", []),
	topic(9, 9, "Списки в Python", [
		".append",
		".split",
		"map",
		".join",
		"<comprehension>"
	]),
	topic(9, 10, "Опрацювання списків", [
		"<slice>",
		"max",
		"min",
		".remove",
		".pop",
		".index"
	]),
	topic(9, 11, "Сортування та пошук у списках", [
		"sorted",
		".sort",
		".reverse",
		"reverse"
	]),
	topic(9, 12, "Рядкові величини", [
		".replace",
		".find",
		".startswith",
		".endswith",
		".upper",
		".lower",
		".strip",
		".count",
		".isdigit"
	]),
	topic(9, 13, "Модулі", [
		"math",
		"sqrt",
		"pi",
		"ceil",
		"floor",
		"hypot"
	])
];
/** Words that no school topic teaches. The course can still teach them in a lesson. */
var notTaught = [
	"try",
	"except",
	"finally",
	"raise",
	"lambda",
	"eval",
	"exec",
	"global",
	"nonlocal",
	"class",
	"with",
	"yield",
	"assert",
	"del",
	"is",
	"continue",
	"async",
	"await",
	".grid",
	".config",
	".configure",
	".after",
	".destroy",
	"StringVar",
	"enumerate",
	"zip",
	"<dict>",
	".keys",
	".values",
	".items",
	"mriya",
	"get_json"
];
/** The topic with this id. The tests check that every id in the missions is known. */
var topicById = (id) => topics.find((t) => t.id === id);
/** "5 кл. §27" for the map of the mission. */
var topicLabel = (id) => {
	const t = topicById(id);
	return t === void 0 ? id : `${t.grade} кл. §${t.paragraph}`;
};
/**
* Names, methods (with a dot), keywords and forms of syntax of the code: `x.get()` gives "x" and ".get",
* `s[1:3]` gives "<slice>".
*/
var featuresOf = (code) => {
	const found = /* @__PURE__ */ new Set();
	parser.parse(code).iterate({ enter: (node) => {
		const text = code.slice(node.from, node.to);
		switch (node.name) {
			case "VariableName":
				found.add(text);
				return;
			case "PropertyName":
				found.add(`.${text}`);
				return;
			case "ArrayExpression":
				found.add("<list>");
				return;
			case "ArrayComprehensionExpression":
				found.add("<comprehension>");
				return;
			case "DictionaryExpression":
				found.add("<dict>");
				return;
			case "FormatString":
				found.add("<f-string>");
				return;
			case "UpdateStatement":
				found.add("<+=>");
				return;
			case "MemberExpression":
				if (text.endsWith("]")) found.add(text.slice(text.indexOf("[")).includes(":") ? "<slice>" : "<index>");
				return;
			default: if (node.name === "Boolean") found.add(text);
			else if (/^[a-z]+$/.test(node.name)) found.add(node.name);
		}
	} });
	return found;
};
/** All words that the course tracks: the words of the school topics and the words that no topic teaches. */
var trackedWords = /* @__PURE__ */ new Set([...topics.flatMap((t) => t.words), ...notTaught]);
var isTracked = (feature) => trackedWords.has(feature) || feature.startsWith(".") && trackedWords.has(feature.slice(1));
/**
* Words of the code that the course did not explain yet: tracked words that are not in `taught`, the words of
* the lessons before. A method `.x` is taught by "x" or ".x".
*/
var unknownWords = (code, taught) => [...featuresOf(code)].filter((feature) => isTracked(feature) && !taught.has(feature) && !(feature.startsWith(".") && taught.has(feature.slice(1))));
export { verdictMessage as A, keysym as B, normalizeAnswer as C, runTrial as D, requirementsOf as E, TkItemAttribute as F, mouseButton as H, collectLayout as I, itemAt as L, TurnEnds as M, workerDriver as N, showsValue as O, TkIdAttribute as P, keyChar as R, missingWords as S, passedMarks as T, nextPress as U, modifiers as V, missionScore as _, topics as a, checkProgram as b, Speakers as c, checkMission as d, currentStep as f, markSolved as g, makeReport as h, topicLabel as i, wordsOf as j, verdictLine as k, courseTitle as l, isStepDone as m, notTaught as n, trackedWords as o, emptyProgress as p, topicById as r, unknownWords as s, featuresOf as t, allSteps as u, taskSteps as v, normalizeOutput as w, linesOf as x, answerIsRight as y, keyCode as z };
