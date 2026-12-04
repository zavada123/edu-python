import { c as TimeLimitMs, o as MouseKinds } from "./protocol-CTCLMVi9.js";
import { a as webUrlProblem } from "./web-CHD5KUls.js";
import { d as decodeImage, f as decodeScene, g as explainError, l as decodeAsk, u as decodeDialog } from "./tk-scene-Cmrce4h3.js";
import { parser } from "@lezer/python";
import { Option } from "effect";
// src/core/code-scope.ts
/**
* What the code creates and uses, without running it: the scopes of Python (module, `def`, `class`, `lambda`,
* comprehensions), where each name gets a value and where it is read. The checks of the editor
* (`code-check.ts`) and its hints (`ui/completions.ts`) are built on it.
*/
var ScopeKinds = {
	Module: "module",
	Function: "function",
	Class: "class",
	Lambda: "lambda",
	Comprehension: "comprehension"
};
var BindingKinds = {
	Function: "function",
	Class: "class",
	Param: "param",
	Import: "import",
	Variable: "variable",
	Loop: "loop"
};
var ParamKinds = {
	Positional: "positional",
	Star: "star",
	KeywordOnly: "keyword-only",
	DoubleStar: "double-star"
};
var newScope = (kind, parent, node, fn) => {
	const scope = {
		kind,
		parent,
		from: node.from,
		to: node.to,
		bindings: /* @__PURE__ */ new Map(),
		globals: /* @__PURE__ */ new Set(),
		nonlocals: /* @__PURE__ */ new Set(),
		starImports: [],
		children: [],
		...fn === void 0 ? {} : { fn }
	};
	parent?.children.push(scope);
	return scope;
};
var children = (node) => {
	const out = [];
	for (let child = node.firstChild; child !== null; child = child.nextSibling) out.push(child);
	return out;
};
var ComprehensionNodes = /* @__PURE__ */ new Set([
	"ArrayComprehensionExpression",
	"DictionaryComprehensionExpression",
	"SetComprehensionExpression",
	"ComprehensionExpression"
]);
var TargetGroups = /* @__PURE__ */ new Set([
	"TupleExpression",
	"ArrayExpression",
	"ParenthesizedExpression"
]);
/** The params of a `ParamList`: names, kinds and defaults. */
var readParams = (code, list) => {
	const params = [];
	let star = false;
	let pending = null;
	for (const child of children(list)) if (child.name === "*") {
		pending = ParamKinds.Star;
		star = true;
	} else if (child.name === "**") pending = ParamKinds.DoubleStar;
	else if (child.name === "VariableName") {
		const kind = pending ?? (star ? ParamKinds.KeywordOnly : ParamKinds.Positional);
		params.push({
			name: code.slice(child.from, child.to),
			kind,
			hasDefault: false
		});
		pending = null;
	} else if (child.name === "AssignOp") {
		const last = params.pop();
		if (last !== void 0) params.push({
			...last,
			hasDefault: true
		});
	} else if (child.name === ",") {
		if (pending === ParamKinds.Star) pending = null;
	}
	return params;
};
/** `return value` in the body of a function, not counting nested functions and classes. */
var returnsValue = (body) => {
	const visit = (node) => {
		if (node.name === "FunctionDefinition" || node.name === "ClassDefinition" || node.name === "LambdaExpression") return false;
		if (node.name === "ReturnStatement" && node.lastChild !== null && node.lastChild.name !== "return") return true;
		if (node.name === "YieldExpression" || node.name === "yield") return true;
		return children(node).some(visit);
	};
	return visit(body);
};
/** The dotted module path of `from a.b import` / `import a.b`: names and dots from `start` up to `stop`. */
var dottedPath = (code, nodes) => nodes.map((n) => code.slice(n.from, n.to)).join("");
var analyze = (code) => {
	const tree = parser.parse(code);
	const top = tree.topNode;
	const module = newScope(ScopeKinds.Module, null, top);
	const uses = [];
	const functions = [];
	let broken = false;
	let unsupported = false;
	const text = (node) => code.slice(node.from, node.to);
	/** `nonlocal name`: the value goes to the nearest outer function that has the name. */
	const nonlocalTarget = (scope, name) => {
		for (let current = outer(scope); current !== null; current = outer(current)) if (current.bindings.has(name)) return current;
		return scope;
	};
	const bind = (scope, node, kind, at, extra = {}) => {
		const name = text(node);
		const target = scope.globals.has(name) ? module : scope.nonlocals.has(name) ? nonlocalTarget(scope, name) : scope;
		const binding = {
			name,
			kind,
			from: node.from,
			to: node.to,
			at,
			scope: target,
			...extra
		};
		const list = target.bindings.get(name);
		if (list === void 0) target.bindings.set(name, [binding]);
		else list.push(binding);
	};
	/** Targets of `=`, `for`, `as`: names get a value, `a.b` and `a[0]` read `a`. */
	const bindTarget = (scope, node, kind, at, value) => {
		if (node.name === "VariableName") return bind(scope, node, kind, at, value === void 0 ? {} : { value });
		if (TargetGroups.has(node.name)) {
			for (const child of children(node)) bindTarget(scope, child, kind, at);
			return;
		}
		if (node.name === "*" || node.name === "," || node.name === "(" || node.name === ")" || node.name === "[" || node.name === "]") return;
		visit(scope, node);
	};
	const visitAll = (scope, nodes) => {
		for (const node of nodes) visit(scope, node);
	};
	const visitFunction = (scope, node, decorated) => {
		const name = node.getChild("VariableName");
		const list = node.getChild("ParamList");
		const body = node.getChild("Body");
		if (name === null || list === null || body === null) return visitAll(scope, children(node));
		const info = {
			name: text(name),
			paramsText: code.slice(list.from + 1, list.to - 1),
			params: readParams(code, list),
			returnsValue: returnsValue(body),
			decorated,
			method: scope.kind === ScopeKinds.Class,
			node
		};
		functions.push(info);
		for (const child of children(list)) if (child.name !== "VariableName") visit(scope, child);
		const own = newScope(ScopeKinds.Function, scope, node, info);
		for (const child of children(list)) if (child.name === "VariableName") bind(own, child, BindingKinds.Param, node.from);
		visitAll(own, children(body));
		bind(scope, name, BindingKinds.Function, node.to, { fn: info });
	};
	const visitClass = (scope, node) => {
		const name = node.getChild("VariableName");
		const args = node.getChild("ArgList");
		const body = node.getChild("Body");
		if (args !== null) visit(scope, args);
		if (body !== null) visitAll(newScope(ScopeKinds.Class, scope, node), children(body));
		if (name !== null) bind(scope, name, BindingKinds.Class, node.to);
	};
	const visitLambda = (scope, node) => {
		const list = node.getChild("ParamList");
		const own = newScope(ScopeKinds.Lambda, scope, node);
		if (list !== null) for (const child of children(list)) if (child.name === "VariableName") bind(own, child, BindingKinds.Param, node.from);
		else visit(scope, child);
		let afterColon = false;
		for (const child of children(node)) if (child.name === ":") afterColon = true;
		else if (afterColon) visit(own, child);
	};
	const visitComprehension = (scope, node) => {
		const own = newScope(ScopeKinds.Comprehension, scope, node);
		let inTarget = false;
		for (const child of children(node)) if (child.name === "for") inTarget = true;
		else if (child.name === "in") inTarget = false;
		else if (inTarget) bindTarget(own, child, BindingKinds.Loop, node.from);
		else visit(own, child);
	};
	const visitAssign = (scope, node) => {
		const parts = children(node);
		const lastOp = parts.map((p) => p.name).lastIndexOf("AssignOp");
		if (lastOp < 0) return visitAll(scope, parts);
		const values = parts.slice(lastOp + 1);
		visitAll(scope, values);
		const targets = parts.slice(0, lastOp).filter((p) => p.name !== "AssignOp" && p.name !== "TypeDef");
		const single = targets.length === 1 && values.length === 1 ? values[0] : void 0;
		for (const part of parts.slice(0, lastOp)) if (part.name === "TypeDef") visit(scope, part);
		for (const target of targets) bindTarget(scope, target, BindingKinds.Variable, node.to, single);
	};
	const visitFor = (scope, node) => {
		const parts = children(node);
		const at = node.getChild("Body")?.from ?? node.to;
		let inTarget = false;
		for (const part of parts) if (part.name === "for") inTarget = true;
		else if (part.name === "in") inTarget = false;
		else if (inTarget) bindTarget(scope, part, BindingKinds.Loop, at);
		else visit(scope, part);
	};
	/** `with x as name:` and `except E as name:`: the name after `as` gets a value. */
	const visitWithAs = (scope, node) => {
		let afterAs = false;
		for (const child of children(node)) if (child.name === "as") afterAs = true;
		else if (afterAs && child.name !== "Body") {
			bindTarget(scope, child, BindingKinds.Variable, child.to);
			afterAs = false;
		} else visit(scope, child);
	};
	const visitImport = (scope, node) => {
		const parts = children(node);
		const at = node.to;
		if (parts[0]?.name === "from") {
			const importAt = parts.findIndex((p) => p.name === "import");
			const path = dottedPath(code, parts.slice(1, importAt));
			const rest = parts.slice(importAt + 1);
			if (rest.some((p) => p.name === "*")) {
				scope.starImports.push(path);
				return;
			}
			for (let i = 0; i < rest.length; i++) {
				const part = rest[i];
				if (part?.name !== "VariableName") continue;
				const alias = rest[i + 1]?.name === "as" ? rest[i + 2] : void 0;
				bind(scope, alias ?? part, BindingKinds.Import, at, {
					module: path,
					imported: text(part)
				});
				if (alias !== void 0) i += 2;
			}
			return;
		}
		const groups = [[]];
		for (const part of parts.slice(1)) if (part.name === ",") groups.push([]);
		else groups.at(-1)?.push(part);
		for (const group of groups) {
			const asAt = group.findIndex((p) => p.name === "as");
			const pathNodes = asAt < 0 ? group : group.slice(0, asAt);
			const path = dottedPath(code, pathNodes);
			const alias = asAt < 0 ? void 0 : group[asAt + 1];
			const first = pathNodes[0];
			if (alias !== void 0) bind(scope, alias, BindingKinds.Import, at, { module: path });
			else if (first !== void 0) bind(scope, first, BindingKinds.Import, at, { module: path.split(".")[0] ?? path });
		}
	};
	const visitArgs = (scope, node) => {
		const parts = children(node);
		parts.forEach((part, i) => {
			if (part.name === "VariableName" && parts[i + 1]?.name === "AssignOp") return;
			visit(scope, part);
		});
	};
	const visit = (scope, node) => {
		if (node.type.isError) broken = true;
		switch (node.name) {
			case "VariableName":
				uses.push({
					name: text(node),
					from: node.from,
					to: node.to,
					scope,
					node
				});
				return;
			case "PropertyName":
			case "Comment":
			case "String": return;
			case "FunctionDefinition": return visitFunction(scope, node, false);
			case "DecoratedStatement":
				for (const child of children(node)) if (child.name === "FunctionDefinition") visitFunction(scope, child, true);
				else visit(scope, child);
				return;
			case "ClassDefinition": return visitClass(scope, node);
			case "LambdaExpression": return visitLambda(scope, node);
			case "AssignStatement": return visitAssign(scope, node);
			case "UpdateStatement": {
				const target = node.firstChild;
				visitAll(scope, children(node));
				if (target?.name === "VariableName") bind(scope, target, BindingKinds.Variable, node.to);
				return;
			}
			case "NamedExpression": {
				const target = node.firstChild;
				visitAll(scope, children(node).slice(1));
				if (target?.name === "VariableName") bind(scope.kind === ScopeKinds.Comprehension ? scope.parent ?? scope : scope, target, BindingKinds.Variable, node.to);
				return;
			}
			case "ForStatement": return visitFor(scope, node);
			case "WithStatement":
			case "TryStatement": return visitWithAs(scope, node);
			case "ImportStatement": return visitImport(scope, node);
			case "ScopeStatement": {
				const keyword = node.firstChild?.name;
				for (const child of children(node)) {
					if (child.name !== "VariableName") continue;
					if (keyword === "global") scope.globals.add(text(child));
					else scope.nonlocals.add(text(child));
				}
				return;
			}
			case "ArgList": return visitArgs(scope, node);
			case "MatchStatement":
				unsupported = true;
				return visitAll(scope, children(node));
			default:
				if (ComprehensionNodes.has(node.name)) return visitComprehension(scope, node);
				return visitAll(scope, children(node));
		}
	};
	visitAll(module, children(top));
	return {
		code,
		tree,
		module,
		uses,
		functions,
		broken,
		unsupported
	};
};
/** The scope where a name read in `scope` is looked up next: classes are skipped from inside their methods. */
var outer = (scope) => {
	let next = scope.parent;
	while (next !== null && next.kind === ScopeKinds.Class) next = next.parent;
	return next;
};
/** Where `name`, read in `scope`, has its value: a scope with bindings, or none (builtins, `import *`, unknown). */
var resolve = (name, scope, moduleScope) => {
	let current = scope;
	while (current !== null) {
		if (current.globals.has(name)) current = moduleScope;
		const bindings = current.bindings.get(name);
		if (bindings !== void 0 && bindings.length > 0) return {
			scope: current,
			bindings
		};
		current = outer(current);
	}
	return null;
};
/** The innermost scope at a position: for hints at the cursor. */
var scopeAt = (model, pos) => {
	let scope = model.module;
	for (;;) {
		const inner = scope.children.find((child) => child.from <= pos && pos <= child.to);
		if (inner === void 0) return scope;
		scope = inner;
	}
};
/** All names seen from a scope: its own and those of outer scopes (not the classes around). */
var visibleBindings = (scope) => {
	const seen = /* @__PURE__ */ new Map();
	let current = scope;
	while (current !== null) {
		for (const [name, list] of current.bindings) {
			const first = list[0];
			if (!seen.has(name) && first !== void 0) seen.set(name, first);
		}
		current = outer(current);
	}
	return Array.from(seen.values());
};
/** Star imports seen from a scope. */
var visibleStarImports = (scope) => {
	const out = [];
	let current = scope;
	while (current !== null) {
		out.push(...current.starImports);
		current = outer(current);
	}
	return out;
};
/** The nearest function around a scope (a `def`), if any. */
var enclosingFunction = (scope) => {
	let current = scope;
	while (current !== null) {
		if (current.fn !== void 0) return current.fn;
		current = current.parent;
	}
};
/** Ancestors of a node up to (not including) a node of the given names. */
var hasAncestor = (node, names, stopAt) => {
	for (let parent = node.parent; parent !== null && parent.from >= stopAt; parent = parent.parent) if (names.has(parent.name)) return true;
	return false;
};
// src/core/python-api.ts
/** Modules that `import` finds in the engine. */
var apiImportable = [
	"_asyncio",
	"abc",
	"array",
	"asyncio",
	"base64",
	"binascii",
	"builtins",
	"cmath",
	"collections",
	"copy",
	"datetime",
	"deflate",
	"errno",
	"fnmatch",
	"framebuf",
	"functools",
	"gc",
	"gzip",
	"hashlib",
	"heapq",
	"hmac",
	"html",
	"inspect",
	"io",
	"itertools",
	"js",
	"jsffi",
	"json",
	"locale",
	"logging",
	"math",
	"micropython",
	"mriya",
	"operator",
	"os",
	"pathlib",
	"platform",
	"random",
	"re",
	"select",
	"stat",
	"string",
	"struct",
	"sys",
	"tarfile",
	"time",
	"tkinter",
	"turtle",
	"types",
	"uctypes",
	"unittest",
	"uu",
	"vfs",
	"weakref",
	"zlib"
];
var apiBuiltins = [
	"ArithmeticError",
	"AssertionError",
	"AttributeError",
	"BaseException",
	"EOFError",
	"Ellipsis",
	"Exception",
	"GeneratorExit",
	"ImportError",
	"IndentationError",
	"IndexError",
	"KeyError",
	"KeyboardInterrupt",
	"LookupError",
	"MemoryError",
	"NameError",
	"NotImplemented",
	"NotImplementedError",
	"OSError",
	"OverflowError",
	"RuntimeError",
	"StopAsyncIteration",
	"StopIteration",
	"SyntaxError",
	"SystemExit",
	"TypeError",
	"UnicodeError",
	"ValueError",
	"ZeroDivisionError",
	"abs",
	"all",
	"any",
	"bin",
	"bool",
	"bytearray",
	"bytes",
	"callable",
	"chr",
	"classmethod",
	"compile",
	"complex",
	"delattr",
	"dict",
	"dir",
	"divmod",
	"enumerate",
	"eval",
	"exec",
	"execfile",
	"filter",
	"float",
	"frozenset",
	"getattr",
	"globals",
	"hasattr",
	"hash",
	"help",
	"hex",
	"id",
	"input",
	"int",
	"isinstance",
	"issubclass",
	"iter",
	"len",
	"list",
	"locals",
	"map",
	"max",
	"memoryview",
	"min",
	"next",
	"object",
	"oct",
	"open",
	"ord",
	"pow",
	"print",
	"property",
	"range",
	"repr",
	"reversed",
	"round",
	"set",
	"setattr",
	"slice",
	"sorted",
	"staticmethod",
	"str",
	"sum",
	"super",
	"tuple",
	"type",
	"zip"
];
var apiModules = {
	"tkinter.filedialog": {
		"app": ["v", ""],
		"askdirectory": [
			"f",
			"",
			"**options"
		],
		"askopenfile": [
			"f",
			"",
			"mode=\"r\", **options"
		],
		"askopenfilename": [
			"f",
			"",
			"**options"
		],
		"askopenfilenames": [
			"f",
			"",
			"**options"
		],
		"askopenfiles": [
			"f",
			"",
			"mode=\"r\", **options"
		],
		"asksaveasfile": [
			"f",
			"",
			"mode=\"w\", **options"
		],
		"asksaveasfilename": [
			"f",
			"",
			"**options"
		],
		"Open": [
			"c",
			"tkinter.filedialog.Open",
			"master=None, **options"
		],
		"os": ["m", ""],
		"SaveAs": [
			"c",
			"tkinter.filedialog.SaveAs",
			"master=None, **options"
		]
	},
	"tkinter.simpledialog": {
		"askfloat": [
			"f",
			"",
			"title, prompt, **kw"
		],
		"askinteger": [
			"f",
			"",
			"title, prompt, **kw"
		],
		"askstring": [
			"f",
			"",
			"title, prompt, **kw"
		],
		"Dialog": [
			"c",
			"tkinter.simpledialog.Dialog",
			"parent, title=None"
		],
		"SimpleDialog": [
			"c",
			"tkinter.simpledialog.Dialog",
			"parent, title=None"
		]
	},
	"tkinter.ttk": {
		"Button": [
			"c",
			"tkinter.ttk.Button",
			"master=None, cnf={}, **kw"
		],
		"Checkbutton": [
			"c",
			"tkinter.ttk.Checkbutton",
			"master=None, cnf={}, **kw"
		],
		"Combobox": [
			"c",
			"tkinter.ttk.Combobox",
			"master=None, cnf={}, **kw"
		],
		"Entry": [
			"c",
			"tkinter.ttk.Entry",
			"master=None, cnf={}, **kw"
		],
		"Frame": [
			"c",
			"tkinter.ttk.Frame",
			"master=None, cnf={}, **kw"
		],
		"Label": [
			"c",
			"tkinter.ttk.Label",
			"master=None, cnf={}, **kw"
		],
		"LabeledScale": [
			"c",
			"tkinter.ttk.LabeledScale",
			"master=None, variable=None, from_=0, to=10, **kw"
		],
		"Labelframe": [
			"c",
			"tkinter.ttk.LabelFrame",
			"master=None, cnf={}, **kw"
		],
		"LabelFrame": [
			"c",
			"tkinter.ttk.LabelFrame",
			"master=None, cnf={}, **kw"
		],
		"Menubutton": [
			"c",
			"tkinter.ttk.Menubutton",
			"master=None, cnf={}, **kw"
		],
		"Notebook": [
			"c",
			"tkinter._themed.Notebook",
			"master=None, cnf={}, **kw"
		],
		"OptionMenu": [
			"c",
			"tkinter.ttk.OptionMenu",
			"master, variable, default=None, *values, **kwargs"
		],
		"Panedwindow": [
			"c",
			"tkinter.ttk.PanedWindow",
			"master=None, cnf={}, **kw"
		],
		"PanedWindow": [
			"c",
			"tkinter.ttk.PanedWindow",
			"master=None, cnf={}, **kw"
		],
		"Progressbar": [
			"c",
			"tkinter._themed.Progressbar",
			"master=None, cnf={}, **kw"
		],
		"Radiobutton": [
			"c",
			"tkinter.ttk.Radiobutton",
			"master=None, cnf={}, **kw"
		],
		"Scale": [
			"c",
			"tkinter.ttk.Scale",
			"master=None, cnf={}, **kw"
		],
		"Scrollbar": [
			"c",
			"tkinter.ttk.Scrollbar",
			"master=None, cnf={}, **kw"
		],
		"Separator": [
			"c",
			"tkinter._themed.Separator",
			"master=None, cnf={}, **kw"
		],
		"Sizegrip": [
			"c",
			"tkinter.ttk.Sizegrip",
			"master=None, cnf={}, **kw"
		],
		"Spinbox": [
			"c",
			"tkinter.ttk.Spinbox",
			"master=None, cnf={}, **kw"
		],
		"Style": [
			"c",
			"tkinter._themed.Style",
			"master=None"
		],
		"Themed": ["c", "tkinter._themed.Themed"],
		"tkinter": ["m", ""],
		"Treeview": [
			"c",
			"tkinter._themed.Treeview",
			"master=None, cnf={}, **kw"
		]
	},
	"tkinter.scrolledtext": {
		"Frame": [
			"c",
			"tkinter._widgets.Frame",
			"master=None, cnf={}, **kw"
		],
		"Scrollbar": [
			"c",
			"tkinter._lists.Scrollbar",
			"master=None, cnf={}, **kw"
		],
		"ScrolledText": [
			"c",
			"tkinter.scrolledtext.ScrolledText",
			"master=None, **kw"
		],
		"Text": [
			"c",
			"tkinter._text.Text",
			"master=None, cnf={}, **kw"
		],
		"Widget": [
			"c",
			"tkinter._widgets.Widget",
			"master=None, cnf={}, **kw"
		]
	},
	"tkinter.font": {
		"BOLD": ["v", ""],
		"families": [
			"f",
			"",
			"root=None, displayof=None"
		],
		"Font": [
			"c",
			"tkinter.font.Font",
			"root=None, font=None, name=None, exists=False, **options"
		],
		"ITALIC": ["v", ""],
		"names": [
			"f",
			"",
			"root=None"
		],
		"nametofont": [
			"f",
			"",
			"name, root=None"
		],
		"NORMAL": ["v", ""],
		"ROMAN": ["v", ""],
		"touch": [
			"f",
			"",
			""
		]
	},
	"math": {
		"acos": ["f", ""],
		"acosh": ["f", ""],
		"asin": ["f", ""],
		"asinh": ["f", ""],
		"atan": ["f", ""],
		"atan2": ["f", ""],
		"atanh": ["f", ""],
		"ceil": ["f", ""],
		"comb": [
			"f",
			"",
			"n, k"
		],
		"copysign": ["f", ""],
		"cos": ["f", ""],
		"cosh": ["f", ""],
		"degrees": ["f", ""],
		"dist": [
			"f",
			"",
			"p, q"
		],
		"e": ["v", ""],
		"erf": ["f", ""],
		"erfc": ["f", ""],
		"exp": ["f", ""],
		"expm1": ["f", ""],
		"fabs": ["f", ""],
		"factorial": ["f", ""],
		"floor": ["f", ""],
		"fmod": ["f", ""],
		"frexp": ["f", ""],
		"fsum": [
			"f",
			"",
			"iterable"
		],
		"gamma": ["f", ""],
		"gcd": [
			"f",
			"",
			"*integers"
		],
		"hypot": [
			"f",
			"",
			"*coordinates"
		],
		"inf": ["v", ""],
		"isclose": ["f", ""],
		"isfinite": ["f", ""],
		"isinf": ["f", ""],
		"isnan": ["f", ""],
		"isqrt": [
			"f",
			"",
			"n"
		],
		"lcm": [
			"f",
			"",
			"*integers"
		],
		"ldexp": ["f", ""],
		"lgamma": ["f", ""],
		"log": ["f", ""],
		"log10": ["f", ""],
		"log2": ["f", ""],
		"modf": ["f", ""],
		"nan": ["v", ""],
		"perm": [
			"f",
			"",
			"n, k=None"
		],
		"pi": ["v", ""],
		"pow": ["f", ""],
		"prod": [
			"f",
			"",
			"iterable, start=1"
		],
		"radians": ["f", ""],
		"sin": ["f", ""],
		"sinh": ["f", ""],
		"sqrt": ["f", ""],
		"tan": ["f", ""],
		"tanh": ["f", ""],
		"tau": ["v", ""],
		"trunc": ["f", ""]
	},
	"tkinter": {
		"ACTIVE": ["v", ""],
		"ALL": ["v", ""],
		"ANCHOR": ["v", ""],
		"ARC": ["v", ""],
		"BASELINE": ["v", ""],
		"BEVEL": ["v", ""],
		"BitmapImage": [
			"c",
			"tkinter._images.BitmapImage",
			"name=None, cnf={}, master=None, **kw"
		],
		"BooleanVar": [
			"c",
			"tkinter._vars.BooleanVar",
			"master=None, value=None, name=None"
		],
		"BOTH": ["v", ""],
		"BOTTOM": ["v", ""],
		"BROWSE": ["v", ""],
		"BUTT": ["v", ""],
		"Button": [
			"c",
			"tkinter._widgets.Button",
			"master=None, cnf={}, **kw"
		],
		"Canvas": [
			"c",
			"tkinter._canvas.Canvas",
			"master=None, cnf={}, **kw"
		],
		"CASCADE": ["v", ""],
		"CENTER": ["v", ""],
		"CHAR": ["v", ""],
		"Checkbutton": [
			"c",
			"tkinter._widgets.Checkbutton",
			"master=None, cnf={}, **kw"
		],
		"CHECKBUTTON": ["v", ""],
		"CHORD": ["v", ""],
		"COMMAND": ["v", ""],
		"constants": ["m", ""],
		"CURRENT": ["v", ""],
		"DISABLED": ["v", ""],
		"DOTBOX": ["v", ""],
		"DoubleVar": [
			"c",
			"tkinter._vars.DoubleVar",
			"master=None, value=None, name=None"
		],
		"E": ["v", ""],
		"END": ["v", ""],
		"Entry": [
			"c",
			"tkinter._fields.Entry",
			"master=None, cnf={}, **kw"
		],
		"Event": [
			"c",
			"tkinter._events.Event",
			"kind, widget"
		],
		"EW": ["v", ""],
		"EXTENDED": ["v", ""],
		"FALSE": ["v", ""],
		"FIRST": ["v", ""],
		"FLAT": ["v", ""],
		"Frame": [
			"c",
			"tkinter._widgets.Frame",
			"master=None, cnf={}, **kw"
		],
		"getboolean": [
			"f",
			"",
			"s"
		],
		"getdouble": [
			"f",
			"",
			"s"
		],
		"getint": [
			"f",
			"",
			"s"
		],
		"GROOVE": ["v", ""],
		"HIDDEN": ["v", ""],
		"HORIZONTAL": ["v", ""],
		"Image": [
			"c",
			"tkinter._images.Image",
			"imgtype, name=None, cnf={}, master=None, **kw"
		],
		"image_names": [
			"f",
			"",
			""
		],
		"image_types": [
			"f",
			"",
			""
		],
		"INSERT": ["v", ""],
		"INSIDE": ["v", ""],
		"IntVar": [
			"c",
			"tkinter._vars.IntVar",
			"master=None, value=None, name=None"
		],
		"Label": [
			"c",
			"tkinter._widgets.Label",
			"master=None, cnf={}, **kw"
		],
		"LabelFrame": [
			"c",
			"tkinter._widgets.LabelFrame",
			"master=None, cnf={}, **kw"
		],
		"LAST": ["v", ""],
		"LEFT": ["v", ""],
		"Listbox": [
			"c",
			"tkinter._lists.Listbox",
			"master=None, cnf={}, **kw"
		],
		"mainloop": [
			"f",
			"",
			"n=0"
		],
		"Menu": [
			"c",
			"tkinter._menus.Menu",
			"master=None, cnf={}, **kw"
		],
		"Menubutton": [
			"c",
			"tkinter._menus.Menubutton",
			"master=None, cnf={}, **kw"
		],
		"Message": [
			"c",
			"tkinter._widgets.Message",
			"master=None, cnf={}, **kw"
		],
		"Misc": ["c", "tkinter._core.Misc"],
		"MITER": ["v", ""],
		"MOVETO": ["v", ""],
		"MULTIPLE": ["v", ""],
		"N": ["v", ""],
		"NE": ["v", ""],
		"NO": ["v", ""],
		"NoDefaultRoot": [
			"f",
			"",
			""
		],
		"NONE": ["v", ""],
		"NORMAL": ["v", ""],
		"NS": ["v", ""],
		"NSEW": ["v", ""],
		"NUMERIC": ["v", ""],
		"NW": ["v", ""],
		"OFF": ["v", ""],
		"ON": ["v", ""],
		"OptionMenu": [
			"c",
			"tkinter._menus.OptionMenu",
			"master, variable, value, *values, **kwargs"
		],
		"OUTSIDE": ["v", ""],
		"PAGES": ["v", ""],
		"PanedWindow": [
			"c",
			"tkinter._widgets.PanedWindow",
			"master=None, cnf={}, **kw"
		],
		"PhotoImage": [
			"c",
			"tkinter._images.PhotoImage",
			"name=None, cnf={}, master=None, **kw"
		],
		"PIESLICE": ["v", ""],
		"PROJECTING": ["v", ""],
		"Radiobutton": [
			"c",
			"tkinter._widgets.Radiobutton",
			"master=None, cnf={}, **kw"
		],
		"RADIOBUTTON": ["v", ""],
		"RAISED": ["v", ""],
		"READONLY": ["v", ""],
		"RIDGE": ["v", ""],
		"RIGHT": ["v", ""],
		"ROUND": ["v", ""],
		"S": ["v", ""],
		"Scale": [
			"c",
			"tkinter._fields.Scale",
			"master=None, cnf={}, **kw"
		],
		"SCROLL": ["v", ""],
		"Scrollbar": [
			"c",
			"tkinter._lists.Scrollbar",
			"master=None, cnf={}, **kw"
		],
		"SE": ["v", ""],
		"SEL": ["v", ""],
		"SEL_FIRST": ["v", ""],
		"SEL_LAST": ["v", ""],
		"SEPARATOR": ["v", ""],
		"SINGLE": ["v", ""],
		"SOLID": ["v", ""],
		"Spinbox": [
			"c",
			"tkinter._lists.Spinbox",
			"master=None, cnf={}, **kw"
		],
		"StringVar": [
			"c",
			"tkinter._vars.StringVar",
			"master=None, value=None, name=None"
		],
		"SUNKEN": ["v", ""],
		"SW": ["v", ""],
		"TclError": ["c", "tkinter._style.TclError"],
		"TclVersion": ["v", ""],
		"Text": [
			"c",
			"tkinter._text.Text",
			"master=None, cnf={}, **kw"
		],
		"Tk": [
			"c",
			"tkinter._windows.Tk",
			"screenName=None, baseName=None, className=\"Tk\", useTk=True, sync=False, use=None"
		],
		"TkVersion": ["v", ""],
		"TOP": ["v", ""],
		"Toplevel": [
			"c",
			"tkinter._windows.Toplevel",
			"master=None, cnf={}, **kw"
		],
		"TRUE": ["v", ""],
		"UNDERLINE": ["v", ""],
		"UNITS": ["v", ""],
		"Variable": [
			"c",
			"tkinter._vars.Variable",
			"master=None, value=None, name=None"
		],
		"VERTICAL": ["v", ""],
		"W": ["v", ""],
		"Widget": [
			"c",
			"tkinter._widgets.Widget",
			"master=None, cnf={}, **kw"
		],
		"Wm": ["c", "tkinter._windows.Wm"],
		"WORD": ["v", ""],
		"X": ["v", ""],
		"Y": ["v", ""],
		"YES": ["v", ""]
	},
	"tkinter.messagebox": {
		"ABORT": ["v", ""],
		"ABORTRETRYIGNORE": ["v", ""],
		"askokcancel": [
			"f",
			"",
			"title=None, message=None, **options"
		],
		"askquestion": [
			"f",
			"",
			"title=None, message=None, **options"
		],
		"askretrycancel": [
			"f",
			"",
			"title=None, message=None, **options"
		],
		"askyesno": [
			"f",
			"",
			"title=None, message=None, **options"
		],
		"askyesnocancel": [
			"f",
			"",
			"title=None, message=None, **options"
		],
		"CANCEL": ["v", ""],
		"ERROR": ["v", ""],
		"IGNORE": ["v", ""],
		"INFO": ["v", ""],
		"Message": [
			"c",
			"tkinter.messagebox.Message",
			"master=None, **options"
		],
		"NO": ["v", ""],
		"OK": ["v", ""],
		"OKCANCEL": ["v", ""],
		"QUESTION": ["v", ""],
		"RETRY": ["v", ""],
		"RETRYCANCEL": ["v", ""],
		"showerror": [
			"f",
			"",
			"title=None, message=None, **options"
		],
		"showinfo": [
			"f",
			"",
			"title=None, message=None, **options"
		],
		"showwarning": [
			"f",
			"",
			"title=None, message=None, **options"
		],
		"WARNING": ["v", ""],
		"YES": ["v", ""],
		"YESNO": ["v", ""],
		"YESNOCANCEL": ["v", ""]
	},
	"time": {
		"const": ["f", ""],
		"gmtime": ["f", ""],
		"localtime": ["f", ""],
		"mktime": ["f", ""],
		"sleep": ["f", ""],
		"sleep_ms": ["f", ""],
		"sleep_us": ["f", ""],
		"strftime": ["f", ""],
		"ticks_add": ["f", ""],
		"ticks_cpu": ["f", ""],
		"ticks_diff": ["f", ""],
		"ticks_ms": ["f", ""],
		"ticks_us": ["f", ""],
		"time": ["f", ""],
		"time_ns": ["f", ""]
	},
	"tkinter.colorchooser": {
		"askcolor": [
			"f",
			"",
			"color=None, **options"
		],
		"Chooser": [
			"c",
			"tkinter.colorchooser.Chooser",
			"master=None, **options"
		]
	},
	"mriya": { "get_json": [
		"f",
		"",
		"url"
	] },
	"random": {
		"choice": ["f", ""],
		"getrandbits": ["f", ""],
		"randint": ["f", ""],
		"random": ["f", ""],
		"randrange": ["f", ""],
		"seed": ["f", ""],
		"uniform": ["f", ""]
	},
	"turtle": {
		"back": [
			"f",
			"",
			"distance"
		],
		"backward": [
			"f",
			"",
			"distance"
		],
		"begin_fill": [
			"f",
			"",
			""
		],
		"bgcolor": [
			"f",
			"",
			"*args"
		],
		"bk": [
			"f",
			"",
			"distance"
		],
		"bye": [
			"f",
			"",
			""
		],
		"circle": [
			"f",
			"",
			"radius, extent=None, steps=None"
		],
		"clear": [
			"f",
			"",
			""
		],
		"color": [
			"f",
			"",
			"*args"
		],
		"colormode": [
			"f",
			"",
			"mode=None"
		],
		"distance": [
			"f",
			"",
			"x, y=None"
		],
		"done": [
			"f",
			"",
			""
		],
		"dot": [
			"f",
			"",
			"size=None, *color"
		],
		"down": [
			"f",
			"",
			""
		],
		"end_fill": [
			"f",
			"",
			""
		],
		"exitonclick": [
			"f",
			"",
			""
		],
		"fd": [
			"f",
			"",
			"distance"
		],
		"fillcolor": [
			"f",
			"",
			"*args"
		],
		"filling": [
			"f",
			"",
			""
		],
		"forward": [
			"f",
			"",
			"distance"
		],
		"goto": [
			"f",
			"",
			"x, y=None"
		],
		"heading": [
			"f",
			"",
			""
		],
		"hideturtle": [
			"f",
			"",
			""
		],
		"home": [
			"f",
			"",
			""
		],
		"ht": [
			"f",
			"",
			""
		],
		"isdown": [
			"f",
			"",
			""
		],
		"isvisible": [
			"f",
			"",
			""
		],
		"left": [
			"f",
			"",
			"angle"
		],
		"lt": [
			"f",
			"",
			"angle"
		],
		"mainloop": [
			"f",
			"",
			""
		],
		"math": ["m", ""],
		"pd": [
			"f",
			"",
			""
		],
		"Pen": [
			"c",
			"turtle.Turtle",
			""
		],
		"pencolor": [
			"f",
			"",
			"*args"
		],
		"pendown": [
			"f",
			"",
			""
		],
		"pensize": [
			"f",
			"",
			"width=None"
		],
		"penup": [
			"f",
			"",
			""
		],
		"pos": [
			"f",
			"",
			""
		],
		"position": [
			"f",
			"",
			""
		],
		"pu": [
			"f",
			"",
			""
		],
		"RawTurtle": [
			"c",
			"turtle.Turtle",
			""
		],
		"reset": [
			"f",
			"",
			""
		],
		"right": [
			"f",
			"",
			"angle"
		],
		"rt": [
			"f",
			"",
			"angle"
		],
		"Screen": [
			"f",
			"",
			""
		],
		"seth": [
			"f",
			"",
			"angle"
		],
		"setheading": [
			"f",
			"",
			"angle"
		],
		"setpos": [
			"f",
			"",
			"x, y=None"
		],
		"setposition": [
			"f",
			"",
			"x, y=None"
		],
		"setup": [
			"f",
			"",
			"*args, **kwargs"
		],
		"setx": [
			"f",
			"",
			"x"
		],
		"sety": [
			"f",
			"",
			"y"
		],
		"shape": [
			"f",
			"",
			"name=None"
		],
		"shapesize": [
			"f",
			"",
			"*args, **kwargs"
		],
		"showturtle": [
			"f",
			"",
			""
		],
		"speed": [
			"f",
			"",
			"speed=None"
		],
		"st": [
			"f",
			"",
			""
		],
		"stamp": [
			"f",
			"",
			""
		],
		"title": [
			"f",
			"",
			"*args"
		],
		"towards": [
			"f",
			"",
			"x, y=None"
		],
		"tracer": [
			"f",
			"",
			"*args, **kwargs"
		],
		"Turtle": [
			"c",
			"turtle.Turtle",
			""
		],
		"up": [
			"f",
			"",
			""
		],
		"update": [
			"f",
			"",
			""
		],
		"width": [
			"f",
			"",
			"width=None"
		],
		"write": [
			"f",
			"",
			"arg, move=False, align=\"left\", font=(\"Arial\", 8, \"normal\")"
		],
		"xcor": [
			"f",
			"",
			""
		],
		"ycor": [
			"f",
			"",
			""
		]
	}
};
var apiClasses = {
	"tkinter._canvas.Canvas": {
		"bases": ["tkinter._widgets.Widget"],
		"members": {
			"addtag_all": [
				"f",
				"",
				"newtag"
			],
			"addtag_withtag": [
				"f",
				"",
				"newtag, tagOrId"
			],
			"bbox": [
				"f",
				"",
				"*args"
			],
			"canvasx": [
				"f",
				"",
				"screenx, gridspacing=None"
			],
			"canvasy": [
				"f",
				"",
				"screeny, gridspacing=None"
			],
			"coords": [
				"f",
				"",
				"tagOrId, *args"
			],
			"create_arc": [
				"f",
				"",
				"*args, **kw"
			],
			"create_bitmap": [
				"f",
				"",
				"*args, **kw"
			],
			"create_image": [
				"f",
				"",
				"*args, **kw"
			],
			"create_line": [
				"f",
				"",
				"*args, **kw"
			],
			"create_oval": [
				"f",
				"",
				"*args, **kw"
			],
			"create_polygon": [
				"f",
				"",
				"*args, **kw"
			],
			"create_rectangle": [
				"f",
				"",
				"*args, **kw"
			],
			"create_text": [
				"f",
				"",
				"*args, **kw"
			],
			"create_window": [
				"f",
				"",
				"*args, **kw"
			],
			"delete": [
				"f",
				"",
				"*args"
			],
			"dtag": [
				"f",
				"",
				"tagOrId, tagToDelete=None"
			],
			"find_all": [
				"f",
				"",
				""
			],
			"find_closest": [
				"f",
				"",
				"x, y, halo=None, start=None"
			],
			"find_enclosed": [
				"f",
				"",
				"x1, y1, x2, y2"
			],
			"find_overlapping": [
				"f",
				"",
				"x1, y1, x2, y2"
			],
			"find_withtag": [
				"f",
				"",
				"tagOrId"
			],
			"gettags": [
				"f",
				"",
				"tagOrId"
			],
			"itemcget": [
				"f",
				"",
				"tagOrId, option"
			],
			"itemconfig": ["f", ""],
			"itemconfigure": [
				"f",
				"",
				"tagOrId, cnf=None, **kw"
			],
			"lift": ["f", ""],
			"lower": ["f", ""],
			"move": [
				"f",
				"",
				"tagOrId, xAmount, yAmount"
			],
			"moveto": [
				"f",
				"",
				"tagOrId, x=\"\", y=\"\""
			],
			"postscript": [
				"f",
				"",
				"cnf={}, **kw"
			],
			"scale": [
				"f",
				"",
				"tagOrId, xOrigin, yOrigin, xScale, yScale"
			],
			"tag_bind": [
				"f",
				"",
				"tagOrId, sequence=None, func=None, add=None"
			],
			"tag_lower": [
				"f",
				"",
				"tagOrId, belowThis=None"
			],
			"tag_raise": [
				"f",
				"",
				"tagOrId, aboveThis=None"
			],
			"tag_unbind": [
				"f",
				"",
				"tagOrId, sequence, funcid=None"
			],
			"tkraise": ["f", ""],
			"type": [
				"f",
				"",
				"tagOrId"
			],
			"xview": [
				"f",
				"",
				"*args"
			],
			"yview": ["f", ""]
		}
	},
	"tkinter._core.Misc": {
		"bases": [],
		"members": {
			"after": [
				"f",
				"",
				"ms, func=None, *args"
			],
			"after_cancel": [
				"f",
				"",
				"id"
			],
			"after_idle": [
				"f",
				"",
				"func, *args"
			],
			"bell": [
				"f",
				"",
				"displayof=0"
			],
			"bind": [
				"f",
				"",
				"sequence=None, func=None, add=None"
			],
			"bind_all": [
				"f",
				"",
				"sequence=None, func=None, add=None"
			],
			"bind_class": [
				"f",
				"",
				"className, sequence=None, func=None, add=None"
			],
			"bindtags": [
				"f",
				"",
				"tagList=None"
			],
			"cget": [
				"f",
				"",
				"key"
			],
			"clipboard_append": [
				"f",
				"",
				"string, **kw"
			],
			"clipboard_clear": [
				"f",
				"",
				"**kw"
			],
			"clipboard_get": [
				"f",
				"",
				"**kw"
			],
			"columnconfigure": [
				"f",
				"",
				"index, cnf={}, **kw"
			],
			"config": ["f", ""],
			"configure": [
				"f",
				"",
				"cnf=None, **kw"
			],
			"event_generate": [
				"f",
				"",
				"sequence, **kw"
			],
			"focus": ["f", ""],
			"focus_displayof": ["f", ""],
			"focus_force": ["f", ""],
			"focus_get": [
				"f",
				"",
				""
			],
			"focus_set": [
				"f",
				"",
				""
			],
			"grab_release": [
				"f",
				"",
				""
			],
			"grab_set": [
				"f",
				"",
				""
			],
			"grid_columnconfigure": ["f", ""],
			"grid_propagate": ["f", ""],
			"grid_rowconfigure": ["f", ""],
			"grid_size": [
				"f",
				"",
				""
			],
			"grid_slaves": [
				"f",
				"",
				"row=None, column=None"
			],
			"keys": [
				"f",
				"",
				""
			],
			"mainloop": [
				"f",
				"",
				"n=0"
			],
			"nametowidget": [
				"f",
				"",
				"name"
			],
			"option_add": [
				"f",
				"",
				"pattern, value, priority=None"
			],
			"option_clear": [
				"f",
				"",
				""
			],
			"option_get": [
				"f",
				"",
				"name, className"
			],
			"pack_propagate": [
				"f",
				"",
				"flag=None"
			],
			"pack_slaves": [
				"f",
				"",
				""
			],
			"place_slaves": [
				"f",
				"",
				""
			],
			"propagate": ["f", ""],
			"quit": [
				"f",
				"",
				""
			],
			"register": [
				"f",
				"",
				"func, subst=None, needcleanup=1"
			],
			"rowconfigure": [
				"f",
				"",
				"index, cnf={}, **kw"
			],
			"selection_get": [
				"f",
				"",
				"**kw"
			],
			"slaves": ["f", ""],
			"tk_setPalette": [
				"f",
				"",
				"*args, **kw"
			],
			"unbind": [
				"f",
				"",
				"sequence, funcid=None"
			],
			"unbind_all": [
				"f",
				"",
				"sequence"
			],
			"unbind_class": [
				"f",
				"",
				"className, sequence"
			],
			"update": [
				"f",
				"",
				""
			],
			"update_idletasks": [
				"f",
				"",
				""
			],
			"wait_variable": [
				"f",
				"",
				"name=\"PY_VAR\""
			],
			"wait_visibility": [
				"f",
				"",
				"window=None"
			],
			"wait_window": [
				"f",
				"",
				"window=None"
			],
			"waitvar": ["f", ""],
			"winfo_children": [
				"f",
				"",
				""
			],
			"winfo_class": [
				"f",
				"",
				""
			],
			"winfo_exists": [
				"f",
				"",
				""
			],
			"winfo_fpixels": [
				"f",
				"",
				"number"
			],
			"winfo_height": [
				"f",
				"",
				""
			],
			"winfo_id": [
				"f",
				"",
				""
			],
			"winfo_ismapped": [
				"f",
				"",
				""
			],
			"winfo_name": [
				"f",
				"",
				""
			],
			"winfo_parent": [
				"f",
				"",
				""
			],
			"winfo_pixels": [
				"f",
				"",
				"number"
			],
			"winfo_pointerx": [
				"f",
				"",
				""
			],
			"winfo_pointerxy": [
				"f",
				"",
				""
			],
			"winfo_pointery": [
				"f",
				"",
				""
			],
			"winfo_reqheight": [
				"f",
				"",
				""
			],
			"winfo_reqwidth": [
				"f",
				"",
				""
			],
			"winfo_rgb": [
				"f",
				"",
				"color"
			],
			"winfo_rootx": [
				"f",
				"",
				""
			],
			"winfo_rooty": [
				"f",
				"",
				""
			],
			"winfo_screenheight": [
				"f",
				"",
				""
			],
			"winfo_screenwidth": [
				"f",
				"",
				""
			],
			"winfo_toplevel": [
				"f",
				"",
				""
			],
			"winfo_viewable": [
				"f",
				"",
				""
			],
			"winfo_width": [
				"f",
				"",
				""
			],
			"winfo_x": [
				"f",
				"",
				""
			],
			"winfo_y": [
				"f",
				"",
				""
			]
		}
	},
	"tkinter._events.Event": {
		"bases": [],
		"members": {}
	},
	"tkinter._fields.Entry": {
		"bases": ["tkinter._widgets.Widget"],
		"members": {
			"delete": [
				"f",
				"",
				"first, last=None"
			],
			"get": [
				"f",
				"",
				""
			],
			"icursor": [
				"f",
				"",
				"index"
			],
			"index": [
				"f",
				"",
				"index"
			],
			"insert": [
				"f",
				"",
				"index, string"
			],
			"select_clear": [
				"f",
				"",
				""
			],
			"select_present": [
				"f",
				"",
				""
			],
			"select_range": [
				"f",
				"",
				"start, end"
			],
			"selection_clear": ["f", ""],
			"selection_present": ["f", ""],
			"selection_range": ["f", ""],
			"xview_moveto": [
				"f",
				"",
				"fraction"
			],
			"xview_scroll": [
				"f",
				"",
				"number, what"
			]
		}
	},
	"tkinter._fields.Scale": {
		"bases": ["tkinter._widgets.Widget"],
		"members": {
			"get": [
				"f",
				"",
				""
			],
			"set": [
				"f",
				"",
				"value"
			]
		}
	},
	"tkinter._images.BitmapImage": {
		"bases": ["tkinter._images.Image"],
		"members": {}
	},
	"tkinter._images.Image": {
		"bases": [],
		"members": { "type": [
			"f",
			"",
			""
		] }
	},
	"tkinter._images.PhotoImage": {
		"bases": ["tkinter._images.Image"],
		"members": {
			"blank": [
				"f",
				"",
				""
			],
			"cget": [
				"f",
				"",
				"option"
			],
			"config": ["f", ""],
			"configure": [
				"f",
				"",
				"**kw"
			],
			"copy": [
				"f",
				"",
				""
			],
			"get": [
				"f",
				"",
				"x, y"
			],
			"height": [
				"f",
				"",
				""
			],
			"put": [
				"f",
				"",
				"data, to=None"
			],
			"subsample": [
				"f",
				"",
				"x, y=\"\""
			],
			"transparency_get": [
				"f",
				"",
				"x, y"
			],
			"transparency_set": [
				"f",
				"",
				"x, y, boolean"
			],
			"width": [
				"f",
				"",
				""
			],
			"write": [
				"f",
				"",
				"filename, format=None, from_coords=None"
			],
			"zoom": [
				"f",
				"",
				"x, y=\"\""
			]
		}
	},
	"tkinter._lists.Combobox": {
		"bases": ["tkinter._fields.Entry"],
		"members": {
			"current": [
				"f",
				"",
				"newindex=None"
			],
			"set": [
				"f",
				"",
				"value"
			]
		}
	},
	"tkinter._lists.Listbox": {
		"bases": ["tkinter._widgets.Widget"],
		"members": {
			"activate": [
				"f",
				"",
				"index"
			],
			"curselection": [
				"f",
				"",
				""
			],
			"delete": [
				"f",
				"",
				"first, last=None"
			],
			"get": [
				"f",
				"",
				"first, last=None"
			],
			"index": [
				"f",
				"",
				"index"
			],
			"insert": [
				"f",
				"",
				"index, *elements"
			],
			"itemcget": [
				"f",
				"",
				"index, option"
			],
			"itemconfig": ["f", ""],
			"itemconfigure": [
				"f",
				"",
				"index, cnf=None, **kw"
			],
			"nearest": [
				"f",
				"",
				"y"
			],
			"see": [
				"f",
				"",
				"index"
			],
			"select_anchor": ["f", ""],
			"select_clear": ["f", ""],
			"select_includes": ["f", ""],
			"select_set": ["f", ""],
			"selection_anchor": [
				"f",
				"",
				"index"
			],
			"selection_clear": [
				"f",
				"",
				"first, last=None"
			],
			"selection_includes": [
				"f",
				"",
				"index"
			],
			"selection_set": [
				"f",
				"",
				"first, last=None"
			],
			"size": [
				"f",
				"",
				""
			],
			"xview_moveto": ["f", ""],
			"xview_scroll": ["f", ""],
			"yview_moveto": [
				"f",
				"",
				"fraction"
			],
			"yview_scroll": [
				"f",
				"",
				"number, what"
			]
		}
	},
	"tkinter._lists.Scrollbar": {
		"bases": ["tkinter._widgets.Widget"],
		"members": {
			"activate": [
				"f",
				"",
				"index=None"
			],
			"delta": [
				"f",
				"",
				"deltax, deltay"
			],
			"fraction": [
				"f",
				"",
				"x, y"
			],
			"get": [
				"f",
				"",
				""
			],
			"identify": [
				"f",
				"",
				"x, y"
			]
		}
	},
	"tkinter._lists.Spinbox": {
		"bases": ["tkinter._fields.Entry"],
		"members": {
			"invoke": [
				"f",
				"",
				"element"
			],
			"set": [
				"f",
				"",
				"value"
			]
		}
	},
	"tkinter._menus.Menu": {
		"bases": ["tkinter._widgets.Widget"],
		"members": {
			"activate": [
				"f",
				"",
				"index"
			],
			"add": [
				"f",
				"",
				"itemType, cnf={}, **kw"
			],
			"add_cascade": [
				"f",
				"",
				"cnf={}, **kw"
			],
			"add_checkbutton": [
				"f",
				"",
				"cnf={}, **kw"
			],
			"add_command": [
				"f",
				"",
				"cnf={}, **kw"
			],
			"add_radiobutton": [
				"f",
				"",
				"cnf={}, **kw"
			],
			"add_separator": [
				"f",
				"",
				"cnf={}, **kw"
			],
			"delete": [
				"f",
				"",
				"index1, index2=None"
			],
			"entrycget": [
				"f",
				"",
				"index, option"
			],
			"entryconfig": ["f", ""],
			"entryconfigure": [
				"f",
				"",
				"index, cnf=None, **kw"
			],
			"index": [
				"f",
				"",
				"index"
			],
			"insert": [
				"f",
				"",
				"index, itemType, cnf={}, **kw"
			],
			"insert_cascade": [
				"f",
				"",
				"index, cnf={}, **kw"
			],
			"insert_checkbutton": [
				"f",
				"",
				"index, cnf={}, **kw"
			],
			"insert_command": [
				"f",
				"",
				"index, cnf={}, **kw"
			],
			"insert_radiobutton": [
				"f",
				"",
				"index, cnf={}, **kw"
			],
			"insert_separator": [
				"f",
				"",
				"index, cnf={}, **kw"
			],
			"invoke": [
				"f",
				"",
				"index"
			],
			"post": [
				"f",
				"",
				"x, y"
			],
			"tk_popup": [
				"f",
				"",
				"x, y, entry=\"\""
			],
			"type": [
				"f",
				"",
				"index"
			],
			"unpost": [
				"f",
				"",
				""
			],
			"xposition": [
				"f",
				"",
				"index"
			],
			"yposition": [
				"f",
				"",
				"index"
			]
		}
	},
	"tkinter._menus.Menubutton": {
		"bases": ["tkinter._widgets.Button"],
		"members": { "invoke": [
			"f",
			"",
			""
		] }
	},
	"tkinter._menus.OptionMenu": {
		"bases": ["tkinter._menus.Menubutton"],
		"members": {}
	},
	"tkinter._style.TclError": {
		"bases": [],
		"members": {}
	},
	"tkinter._text.Text": {
		"bases": ["tkinter._widgets.Widget"],
		"members": {
			"bbox": [
				"f",
				"",
				"index"
			],
			"compare": [
				"f",
				"",
				"index1, op, index2"
			],
			"count": [
				"f",
				"",
				"index1, index2, *args"
			],
			"delete": [
				"f",
				"",
				"index1, index2=None"
			],
			"dlineinfo": [
				"f",
				"",
				"index"
			],
			"edit": [
				"f",
				"",
				"*args"
			],
			"edit_modified": [
				"f",
				"",
				"arg=None"
			],
			"edit_redo": [
				"f",
				"",
				""
			],
			"edit_reset": [
				"f",
				"",
				""
			],
			"edit_separator": [
				"f",
				"",
				""
			],
			"edit_undo": [
				"f",
				"",
				""
			],
			"event_generate": [
				"f",
				"",
				"sequence, **kw"
			],
			"get": [
				"f",
				"",
				"index1, index2=None"
			],
			"index": [
				"f",
				"",
				"index"
			],
			"insert": [
				"f",
				"",
				"index, chars, *args"
			],
			"mark_gravity": [
				"f",
				"",
				"markName, direction=None"
			],
			"mark_names": [
				"f",
				"",
				""
			],
			"mark_next": [
				"f",
				"",
				"index"
			],
			"mark_previous": [
				"f",
				"",
				"index"
			],
			"mark_set": [
				"f",
				"",
				"markName, index"
			],
			"mark_unset": [
				"f",
				"",
				"*markNames"
			],
			"replace": [
				"f",
				"",
				"index1, index2, chars, *args"
			],
			"search": [
				"f",
				"",
				"pattern, index, stopindex=None, forwards=None, backwards=None, exact=None, regexp=None, nocase=None, count=None, elide=None"
			],
			"see": [
				"f",
				"",
				"index"
			],
			"tag_add": [
				"f",
				"",
				"tagName, index1, *args"
			],
			"tag_bind": [
				"f",
				"",
				"tagName, sequence, func, add=None"
			],
			"tag_cget": [
				"f",
				"",
				"tagName, option"
			],
			"tag_config": ["f", ""],
			"tag_configure": [
				"f",
				"",
				"tagName, cnf=None, **kw"
			],
			"tag_delete": [
				"f",
				"",
				"tagName, *tagNames"
			],
			"tag_lower": [
				"f",
				"",
				"tagName, belowThis=None"
			],
			"tag_names": [
				"f",
				"",
				"index=None"
			],
			"tag_nextrange": [
				"f",
				"",
				"tagName, index1, index2=None"
			],
			"tag_prevrange": [
				"f",
				"",
				"tagName, index1, index2=None"
			],
			"tag_raise": [
				"f",
				"",
				"tagName, aboveThis=None"
			],
			"tag_ranges": [
				"f",
				"",
				"tagName"
			],
			"tag_remove": [
				"f",
				"",
				"tagName, index1, index2=None, *args"
			],
			"tag_unbind": [
				"f",
				"",
				"tagName, sequence, funcid=None"
			],
			"xview_moveto": ["f", ""],
			"xview_scroll": ["f", ""],
			"yview_moveto": [
				"f",
				"",
				"fraction"
			],
			"yview_scroll": [
				"f",
				"",
				"number, what"
			]
		}
	},
	"tkinter._themed.Notebook": {
		"bases": ["tkinter._themed.Themed", "tkinter._widgets.Widget"],
		"members": {
			"add": [
				"f",
				"",
				"child, **kw"
			],
			"enable_traversal": [
				"f",
				"",
				""
			],
			"forget": [
				"f",
				"",
				"tab_id"
			],
			"hide": ["f", ""],
			"index": [
				"f",
				"",
				"tab_id"
			],
			"insert": [
				"f",
				"",
				"pos, child, **kw"
			],
			"select": [
				"f",
				"",
				"tab_id=None"
			],
			"tab": [
				"f",
				"",
				"tab_id, option=None, **kw"
			],
			"tabs": [
				"f",
				"",
				""
			]
		}
	},
	"tkinter._themed.Progressbar": {
		"bases": ["tkinter._themed.Themed", "tkinter._widgets.Widget"],
		"members": {
			"start": [
				"f",
				"",
				"interval=None"
			],
			"step": [
				"f",
				"",
				"amount=1.0"
			],
			"stop": [
				"f",
				"",
				""
			]
		}
	},
	"tkinter._themed.Separator": {
		"bases": ["tkinter._themed.Themed", "tkinter._widgets.Widget"],
		"members": {}
	},
	"tkinter._themed.Style": {
		"bases": [],
		"members": {
			"configure": [
				"f",
				"",
				"style, query_opt=None, **kw"
			],
			"element_create": [
				"f",
				"",
				"elementname, etype, *args, **kw"
			],
			"element_names": [
				"f",
				"",
				""
			],
			"element_options": [
				"f",
				"",
				"elementname"
			],
			"layout": [
				"f",
				"",
				"style, layoutspec=None"
			],
			"lookup": [
				"f",
				"",
				"style, option, state=None, default=None"
			],
			"map": [
				"f",
				"",
				"style, query_opt=None, **kw"
			],
			"theme_create": [
				"f",
				"",
				"themename, parent=None, settings=None"
			],
			"theme_names": [
				"f",
				"",
				""
			],
			"theme_settings": [
				"f",
				"",
				"themename, settings"
			],
			"theme_use": [
				"f",
				"",
				"themename=None"
			]
		}
	},
	"tkinter._themed.Themed": {
		"bases": [],
		"members": {}
	},
	"tkinter._themed.Treeview": {
		"bases": ["tkinter._themed.Themed", "tkinter._widgets.Widget"],
		"members": {
			"bbox": [
				"f",
				"",
				"item, column=None"
			],
			"column": [
				"f",
				"",
				"column, option=None, **kw"
			],
			"delete": [
				"f",
				"",
				"*items"
			],
			"detach": [
				"f",
				"",
				"*items"
			],
			"exists": [
				"f",
				"",
				"item"
			],
			"focus": [
				"f",
				"",
				"item=None"
			],
			"get_children": [
				"f",
				"",
				"item=None"
			],
			"heading": [
				"f",
				"",
				"column, option=None, **kw"
			],
			"identify": [
				"f",
				"",
				"component, x, y"
			],
			"identify_column": [
				"f",
				"",
				"x"
			],
			"identify_region": [
				"f",
				"",
				"x, y"
			],
			"identify_row": [
				"f",
				"",
				"y"
			],
			"index": [
				"f",
				"",
				"item"
			],
			"insert": [
				"f",
				"",
				"parent, index, iid=None, **kw"
			],
			"item": [
				"f",
				"",
				"item, option=None, **kw"
			],
			"move": [
				"f",
				"",
				"item, parent, index"
			],
			"next": [
				"f",
				"",
				"item"
			],
			"parent": [
				"f",
				"",
				"item"
			],
			"prev": [
				"f",
				"",
				"item"
			],
			"reattach": ["f", ""],
			"see": [
				"f",
				"",
				"item"
			],
			"selection": [
				"f",
				"",
				"selop=None, items=None"
			],
			"selection_add": [
				"f",
				"",
				"*items"
			],
			"selection_remove": [
				"f",
				"",
				"*items"
			],
			"selection_set": [
				"f",
				"",
				"*items"
			],
			"selection_toggle": [
				"f",
				"",
				"*items"
			],
			"set": [
				"f",
				"",
				"item, column=None, value=None"
			],
			"set_children": [
				"f",
				"",
				"item, *newchildren"
			],
			"tag_bind": [
				"f",
				"",
				"tagname, sequence=None, callback=None"
			],
			"tag_configure": [
				"f",
				"",
				"tagname, option=None, **kw"
			],
			"tag_has": [
				"f",
				"",
				"tagname, item=None"
			],
			"xview_moveto": ["f", ""],
			"xview_scroll": ["f", ""],
			"yview_moveto": [
				"f",
				"",
				"fraction"
			],
			"yview_scroll": [
				"f",
				"",
				"number, what"
			]
		}
	},
	"tkinter._vars.BooleanVar": {
		"bases": ["tkinter._vars.Variable"],
		"members": {
			"get": [
				"f",
				"",
				""
			],
			"initialize": ["f", ""],
			"set": [
				"f",
				"",
				"value"
			]
		}
	},
	"tkinter._vars.DoubleVar": {
		"bases": ["tkinter._vars.Variable"],
		"members": { "get": [
			"f",
			"",
			""
		] }
	},
	"tkinter._vars.IntVar": {
		"bases": ["tkinter._vars.Variable"],
		"members": { "get": [
			"f",
			"",
			""
		] }
	},
	"tkinter._vars.StringVar": {
		"bases": ["tkinter._vars.Variable"],
		"members": { "get": [
			"f",
			"",
			""
		] }
	},
	"tkinter._vars.Variable": {
		"bases": [],
		"members": {
			"get": [
				"f",
				"",
				""
			],
			"initialize": ["f", ""],
			"set": [
				"f",
				"",
				"value"
			],
			"trace": ["f", ""],
			"trace_add": [
				"f",
				"",
				"mode, callback"
			],
			"trace_info": [
				"f",
				"",
				""
			],
			"trace_remove": [
				"f",
				"",
				"mode, cbname"
			],
			"trace_variable": [
				"f",
				"",
				"mode, callback"
			],
			"trace_vdelete": [
				"f",
				"",
				"mode, cbname"
			],
			"trace_vinfo": [
				"f",
				"",
				""
			]
		}
	},
	"tkinter._widgets.Button": {
		"bases": ["tkinter._widgets.Widget"],
		"members": {
			"flash": [
				"f",
				"",
				""
			],
			"invoke": [
				"f",
				"",
				""
			]
		}
	},
	"tkinter._widgets.Checkbutton": {
		"bases": ["tkinter._widgets.Button"],
		"members": {
			"deselect": [
				"f",
				"",
				""
			],
			"invoke": [
				"f",
				"",
				""
			],
			"select": [
				"f",
				"",
				""
			],
			"toggle": [
				"f",
				"",
				""
			]
		}
	},
	"tkinter._widgets.Frame": {
		"bases": ["tkinter._widgets.Widget"],
		"members": {}
	},
	"tkinter._widgets.Label": {
		"bases": ["tkinter._widgets.Widget"],
		"members": {}
	},
	"tkinter._widgets.LabelFrame": {
		"bases": ["tkinter._widgets.Widget"],
		"members": {}
	},
	"tkinter._widgets.Message": {
		"bases": ["tkinter._widgets.Label"],
		"members": {}
	},
	"tkinter._widgets.PanedWindow": {
		"bases": ["tkinter._widgets.Frame"],
		"members": {
			"add": [
				"f",
				"",
				"child, **kw"
			],
			"forget": [
				"f",
				"",
				"child"
			],
			"insert": [
				"f",
				"",
				"pos, child, **kw"
			],
			"pane": [
				"f",
				"",
				"pane, option=None, **kw"
			],
			"paneconfig": ["f", ""],
			"paneconfigure": [
				"f",
				"",
				"tagOrId, cnf=None, **kw"
			],
			"panes": [
				"f",
				"",
				""
			],
			"remove": ["f", ""],
			"sash_coord": [
				"f",
				"",
				"index"
			],
			"sash_place": [
				"f",
				"",
				"index, x, y"
			],
			"sashpos": [
				"f",
				"",
				"index, newpos=None"
			]
		}
	},
	"tkinter._widgets.Radiobutton": {
		"bases": ["tkinter._widgets.Button"],
		"members": {
			"deselect": [
				"f",
				"",
				""
			],
			"invoke": [
				"f",
				"",
				""
			],
			"select": [
				"f",
				"",
				""
			]
		}
	},
	"tkinter._widgets.Widget": {
		"bases": ["tkinter._core.Misc"],
		"members": {
			"destroy": [
				"f",
				"",
				""
			],
			"forget": ["f", ""],
			"grid": ["f", ""],
			"grid_configure": [
				"f",
				"",
				"cnf={}, **kw"
			],
			"grid_forget": [
				"f",
				"",
				""
			],
			"grid_info": [
				"f",
				"",
				""
			],
			"grid_remove": ["f", ""],
			"info": ["f", ""],
			"lift": [
				"f",
				"",
				"aboveThis=None"
			],
			"lower": [
				"f",
				"",
				"belowThis=None"
			],
			"pack": ["f", ""],
			"pack_configure": [
				"f",
				"",
				"cnf={}, **kw"
			],
			"pack_forget": [
				"f",
				"",
				""
			],
			"pack_info": [
				"f",
				"",
				""
			],
			"place": ["f", ""],
			"place_configure": [
				"f",
				"",
				"cnf={}, **kw"
			],
			"place_forget": [
				"f",
				"",
				""
			],
			"place_info": [
				"f",
				"",
				""
			],
			"tkraise": ["f", ""]
		}
	},
	"tkinter._windows.Tk": {
		"bases": ["tkinter._windows.Wm", "tkinter._core.Misc"],
		"members": { "report_callback_exception": [
			"f",
			"",
			"exc, val, tb"
		] }
	},
	"tkinter._windows.Toplevel": {
		"bases": ["tkinter._windows.Wm", "tkinter._core.Misc"],
		"members": {}
	},
	"tkinter._windows.Wm": {
		"bases": [],
		"members": {
			"attributes": [
				"f",
				"",
				"*args, **kw"
			],
			"deiconify": [
				"f",
				"",
				""
			],
			"destroy": [
				"f",
				"",
				""
			],
			"geometry": [
				"f",
				"",
				"newGeometry=None"
			],
			"iconbitmap": [
				"f",
				"",
				"bitmap=None, default=None"
			],
			"iconify": ["f", ""],
			"iconname": [
				"f",
				"",
				"newName=None"
			],
			"iconphoto": [
				"f",
				"",
				"default=False, *args"
			],
			"lift": [
				"f",
				"",
				"aboveThis=None"
			],
			"lower": [
				"f",
				"",
				"belowThis=None"
			],
			"maxsize": [
				"f",
				"",
				"width=None, height=None"
			],
			"minsize": [
				"f",
				"",
				"width=None, height=None"
			],
			"overrideredirect": [
				"f",
				"",
				"boolean=None"
			],
			"protocol": [
				"f",
				"",
				"name=None, func=None"
			],
			"resizable": [
				"f",
				"",
				"width=None, height=None"
			],
			"state": [
				"f",
				"",
				"newstate=None"
			],
			"title": [
				"f",
				"",
				"string=None"
			],
			"tkraise": ["f", ""],
			"transient": [
				"f",
				"",
				"master=None"
			],
			"winfo_height": [
				"f",
				"",
				""
			],
			"winfo_rootx": [
				"f",
				"",
				""
			],
			"winfo_rooty": [
				"f",
				"",
				""
			],
			"winfo_width": [
				"f",
				"",
				""
			],
			"winfo_x": [
				"f",
				"",
				""
			],
			"winfo_y": [
				"f",
				"",
				""
			],
			"withdraw": [
				"f",
				"",
				""
			],
			"wm_attributes": ["f", ""],
			"wm_deiconify": ["f", ""],
			"wm_geometry": ["f", ""],
			"wm_iconbitmap": ["f", ""],
			"wm_iconify": ["f", ""],
			"wm_iconphoto": ["f", ""],
			"wm_lift": ["f", ""],
			"wm_maxsize": ["f", ""],
			"wm_minsize": ["f", ""],
			"wm_overrideredirect": ["f", ""],
			"wm_protocol": ["f", ""],
			"wm_resizable": ["f", ""],
			"wm_state": ["f", ""],
			"wm_title": ["f", ""],
			"wm_withdraw": ["f", ""]
		}
	},
	"tkinter.colorchooser.Chooser": {
		"bases": [],
		"members": { "show": [
			"f",
			"",
			"**options"
		] }
	},
	"tkinter.filedialog.Open": {
		"bases": [],
		"members": { "show": [
			"f",
			"",
			"**options"
		] }
	},
	"tkinter.filedialog.SaveAs": {
		"bases": ["tkinter.filedialog.Open"],
		"members": { "show": [
			"f",
			"",
			"**options"
		] }
	},
	"tkinter.font.Font": {
		"bases": [],
		"members": {
			"actual": [
				"f",
				"",
				"option=None, displayof=None"
			],
			"cget": [
				"f",
				"",
				"option"
			],
			"config": ["f", ""],
			"configure": [
				"f",
				"",
				"**options"
			],
			"copy": [
				"f",
				"",
				""
			],
			"measure": [
				"f",
				"",
				"text, displayof=None"
			],
			"metrics": [
				"f",
				"",
				"*options, **kw"
			]
		}
	},
	"tkinter.messagebox.Message": {
		"bases": [],
		"members": { "show": [
			"f",
			"",
			"**options"
		] }
	},
	"tkinter.scrolledtext.ScrolledText": {
		"bases": ["tkinter._text.Text"],
		"members": {
			"destroy": [
				"f",
				"",
				""
			],
			"forget": ["f", ""],
			"grid": ["f", ""],
			"grid_configure": [
				"f",
				"",
				"cnf={}, **kw"
			],
			"grid_forget": [
				"f",
				"",
				""
			],
			"pack": ["f", ""],
			"pack_configure": [
				"f",
				"",
				"cnf={}, **kw"
			],
			"pack_forget": [
				"f",
				"",
				""
			],
			"place": ["f", ""],
			"place_configure": [
				"f",
				"",
				"cnf={}, **kw"
			],
			"place_forget": [
				"f",
				"",
				""
			]
		}
	},
	"tkinter.simpledialog.Dialog": {
		"bases": [],
		"members": {}
	},
	"tkinter.ttk.Button": {
		"bases": ["tkinter._themed.Themed", "tkinter._widgets.Button"],
		"members": {}
	},
	"tkinter.ttk.Checkbutton": {
		"bases": ["tkinter._themed.Themed", "tkinter._widgets.Checkbutton"],
		"members": {}
	},
	"tkinter.ttk.Combobox": {
		"bases": ["tkinter._themed.Themed", "tkinter._lists.Combobox"],
		"members": {}
	},
	"tkinter.ttk.Entry": {
		"bases": ["tkinter._themed.Themed", "tkinter._fields.Entry"],
		"members": {}
	},
	"tkinter.ttk.Frame": {
		"bases": ["tkinter._themed.Themed", "tkinter._widgets.Frame"],
		"members": {}
	},
	"tkinter.ttk.Label": {
		"bases": ["tkinter._themed.Themed", "tkinter._widgets.Label"],
		"members": {}
	},
	"tkinter.ttk.LabeledScale": {
		"bases": ["tkinter.ttk.Frame"],
		"members": { "value": ["v", ""] }
	},
	"tkinter.ttk.LabelFrame": {
		"bases": ["tkinter._themed.Themed", "tkinter._widgets.LabelFrame"],
		"members": {}
	},
	"tkinter.ttk.Menubutton": {
		"bases": ["tkinter._themed.Themed", "tkinter._menus.Menubutton"],
		"members": {}
	},
	"tkinter.ttk.OptionMenu": {
		"bases": ["tkinter._menus.OptionMenu"],
		"members": {}
	},
	"tkinter.ttk.PanedWindow": {
		"bases": ["tkinter._themed.Themed", "tkinter._widgets.PanedWindow"],
		"members": {}
	},
	"tkinter.ttk.Radiobutton": {
		"bases": ["tkinter._themed.Themed", "tkinter._widgets.Radiobutton"],
		"members": {}
	},
	"tkinter.ttk.Scale": {
		"bases": ["tkinter._themed.Themed", "tkinter._fields.Scale"],
		"members": {}
	},
	"tkinter.ttk.Scrollbar": {
		"bases": ["tkinter._themed.Themed", "tkinter._lists.Scrollbar"],
		"members": {}
	},
	"tkinter.ttk.Sizegrip": {
		"bases": ["tkinter._themed.Themed", "tkinter._widgets.Frame"],
		"members": {}
	},
	"tkinter.ttk.Spinbox": {
		"bases": ["tkinter._themed.Themed", "tkinter._lists.Spinbox"],
		"members": {}
	},
	"turtle._Screen": {
		"bases": [],
		"members": {
			"bgcolor": [
				"f",
				"",
				"*args"
			],
			"bye": ["f", ""],
			"clear": [
				"f",
				"",
				""
			],
			"colormode": [
				"f",
				"",
				"mode=None"
			],
			"done": ["f", ""],
			"exitonclick": ["f", ""],
			"mainloop": [
				"f",
				"",
				""
			],
			"setup": [
				"f",
				"",
				"*args, **kwargs"
			],
			"title": [
				"f",
				"",
				"*args"
			],
			"tracer": [
				"f",
				"",
				"*args, **kwargs"
			],
			"update": [
				"f",
				"",
				""
			]
		}
	},
	"turtle.Turtle": {
		"bases": [],
		"members": {
			"back": ["f", ""],
			"backward": [
				"f",
				"",
				"distance"
			],
			"begin_fill": [
				"f",
				"",
				""
			],
			"bk": ["f", ""],
			"circle": [
				"f",
				"",
				"radius, extent=None, steps=None"
			],
			"clear": [
				"f",
				"",
				""
			],
			"color": [
				"f",
				"",
				"*args"
			],
			"distance": [
				"f",
				"",
				"x, y=None"
			],
			"dot": [
				"f",
				"",
				"size=None, *color"
			],
			"down": ["f", ""],
			"end_fill": [
				"f",
				"",
				""
			],
			"fd": ["f", ""],
			"fillcolor": [
				"f",
				"",
				"*args"
			],
			"filling": [
				"f",
				"",
				""
			],
			"forward": [
				"f",
				"",
				"distance"
			],
			"goto": [
				"f",
				"",
				"x, y=None"
			],
			"heading": [
				"f",
				"",
				""
			],
			"hideturtle": [
				"f",
				"",
				""
			],
			"home": [
				"f",
				"",
				""
			],
			"ht": ["f", ""],
			"isdown": [
				"f",
				"",
				""
			],
			"isvisible": [
				"f",
				"",
				""
			],
			"left": [
				"f",
				"",
				"angle"
			],
			"lt": ["f", ""],
			"pd": ["f", ""],
			"pencolor": [
				"f",
				"",
				"*args"
			],
			"pendown": [
				"f",
				"",
				""
			],
			"pensize": [
				"f",
				"",
				"width=None"
			],
			"penup": [
				"f",
				"",
				""
			],
			"pos": ["f", ""],
			"position": [
				"f",
				"",
				""
			],
			"pu": ["f", ""],
			"reset": [
				"f",
				"",
				""
			],
			"right": [
				"f",
				"",
				"angle"
			],
			"rt": ["f", ""],
			"seth": ["f", ""],
			"setheading": [
				"f",
				"",
				"angle"
			],
			"setpos": ["f", ""],
			"setposition": ["f", ""],
			"setx": [
				"f",
				"",
				"x"
			],
			"sety": [
				"f",
				"",
				"y"
			],
			"shape": [
				"f",
				"",
				"name=None"
			],
			"shapesize": [
				"f",
				"",
				"*args, **kwargs"
			],
			"showturtle": [
				"f",
				"",
				""
			],
			"speed": [
				"f",
				"",
				"speed=None"
			],
			"st": ["f", ""],
			"stamp": [
				"f",
				"",
				""
			],
			"towards": [
				"f",
				"",
				"x, y=None"
			],
			"up": ["f", ""],
			"width": ["f", ""],
			"write": [
				"f",
				"",
				"arg, move=False, align=\"left\", font=(\"Arial\", 8, \"normal\")"
			],
			"xcor": [
				"f",
				"",
				""
			],
			"ycor": [
				"f",
				"",
				""
			]
		}
	}
};
// src/core/python-names.ts
/** `a, b=(1, 2), *c` → its parameters: commas inside brackets and strings do not split. */
var splitParams = (params) => {
	const parts = [];
	let depth = 0;
	let quote = "";
	let current = "";
	for (const char of params) {
		if (quote !== "") {
			if (char === quote) quote = "";
		} else if (char === "'" || char === "\"") quote = char;
		else if ("([{".includes(char)) depth += 1;
		else if (")]}".includes(char)) depth -= 1;
		else if (char === "," && depth === 0) {
			parts.push(current.trim());
			current = "";
			continue;
		}
		current += char;
	}
	parts.push(current.trim());
	return parts.filter((p) => p !== "");
};
var doc = (params, info, min, max) => ({
	params,
	info,
	min,
	max
});
/** The builtins that students use, with a short description. */
var builtinDocs = {
	print: doc("*values, sep=' ', end='\\n'", "Виводить значення в консоль.", 0, Infinity),
	input: doc("prompt=''", "Чекає, поки користувач введе текст, і повертає його як рядок (str).", 0, 1),
	int: doc("x=0, base=10", "Перетворює значення на ціле число: int('5') дає 5.", 0, 2),
	float: doc("x=0", "Перетворює значення на дробове число: float('2.5') дає 2.5.", 0, 1),
	str: doc("object=''", "Перетворює значення на рядок (текст).", 0, 3),
	bool: doc("x=False", "Перетворює значення на True або False.", 0, 1),
	len: doc("obj", "Кількість елементів: символів у рядку, елементів у списку.", 1, 1),
	range: doc("start, stop, step=1", "Послідовність цілих чисел для циклу for: range(5) дає 0, 1, 2, 3, 4.", 1, 3),
	abs: doc("x", "Модуль числа: abs(-3) дає 3.", 1, 1),
	round: doc("number, ndigits=None", "Округлює число: round(2.567, 1) дає 2.6.", 1, 2),
	max: doc("*values", "Найбільше зі значень або найбільший елемент списку.", 1, Infinity),
	min: doc("*values", "Найменше зі значень або найменший елемент списку.", 1, Infinity),
	sum: doc("iterable, start=0", "Сума елементів списку.", 1, 2),
	sorted: doc("iterable, key=None, reverse=False", "Новий список з елементами в порядку зростання.", 1, 1),
	list: doc("iterable=()", "Створює список.", 0, 1),
	dict: doc("**pairs", "Створює словник.", 0, Infinity),
	set: doc("iterable=()", "Створює множину: значення без повторів.", 0, 1),
	tuple: doc("iterable=()", "Створює кортеж: список, який не можна змінити.", 0, 1),
	type: doc("object", "Тип значення: int, str, list…", 1, 3),
	chr: doc("code", "Символ за його кодом: chr(65) дає 'A'.", 1, 1),
	ord: doc("char", "Код символу: ord('A') дає 65.", 1, 1),
	pow: doc("base, exp", "Степінь: pow(2, 3) дає 8.", 2, 3),
	divmod: doc("a, b", "Частка й остача ділення разом: divmod(7, 2) дає (3, 1).", 2, 2),
	enumerate: doc("iterable, start=0", "Номери разом з елементами: for i, x in enumerate(список).", 1, 2),
	zip: doc("*iterables", "Пари елементів з кількох списків.", 0, Infinity),
	reversed: doc("sequence", "Елементи у зворотному порядку.", 1, 1),
	isinstance: doc("object, classinfo", "Чи має значення такий тип: isinstance(5, int) дає True.", 2, 2),
	open: doc("file, mode='r'", "Відкриває файл для читання або запису.", 1, 7),
	any: doc("iterable", "True, якщо хоч один елемент істинний.", 1, 1),
	all: doc("iterable", "True, якщо всі елементи істинні.", 1, 1),
	map: doc("function, iterable", "Застосовує функцію до кожного елемента.", 2, Infinity),
	filter: doc("function, iterable", "Елементи, для яких функція дає True.", 2, 2),
	hex: doc("x", "Число в шістнадцятковому записі: hex(255) дає '0xff'.", 1, 1),
	bin: doc("x", "Число в двійковому записі: bin(5) дає '0b101'.", 1, 1)
};
/** Names that Python has without import, besides the builtins of the engine. */
var ExtraNames = [
	"__name__",
	"__file__",
	"__doc__",
	"__builtins__",
	"True",
	"False",
	"None"
];
var builtinSet = /* @__PURE__ */ new Set([...apiBuiltins, ...ExtraNames]);
var isBuiltin = (name) => builtinSet.has(name);
var builtinNames = apiBuiltins;
/** Keywords; `snippet` adds the usual form of the statement. */
var keywordSnippets = [
	{
		label: "if",
		snippet: "if ${умова}:\n	${}",
		info: "Умова: код усередині виконується, лише якщо умова істинна."
	},
	{
		label: "elif",
		snippet: "elif ${умова}:\n	${}",
		info: "Ще одна умова після if."
	},
	{
		label: "else",
		snippet: "else:\n	${}",
		info: "Що робити, коли умови не справдилися."
	},
	{
		label: "for",
		snippet: "for ${i} in range(${10}):\n	${}",
		info: "Цикл: повторює код для кожного числа або елемента."
	},
	{
		label: "while",
		snippet: "while ${умова}:\n	${}",
		info: "Цикл, що повторює код, поки умова істинна."
	},
	{
		label: "def",
		snippet: "def ${name}(${}):\n	${}",
		info: "Створює власну функцію."
	},
	{
		label: "class",
		snippet: "class ${Name}:\n	def __init__(self${}):\n		${}",
		info: "Створює клас."
	},
	{
		label: "return",
		snippet: "return ${}",
		info: "Повертає значення з функції."
	},
	{
		label: "import",
		snippet: "import ${}",
		info: "Підключає модуль: import turtle."
	},
	{
		label: "from",
		snippet: "from ${tkinter} import ${*}",
		info: "Підключає імена з модуля: from tkinter import *."
	},
	{
		label: "try",
		snippet: "try:\n	${}\nexcept ${ValueError}:\n	${}",
		info: "Перехоплює помилку, щоб програма не зупинилася."
	},
	{
		label: "with",
		snippet: "with ${open('файл.txt')} as ${f}:\n	${}",
		info: "Відкриває файл і сам закриває його."
	},
	{
		label: "lambda",
		snippet: "lambda: ${}",
		info: "Коротка функція в один вираз: command=lambda: f(1)."
	}
];
var plainKeywords = [
	"and",
	"or",
	"not",
	"in",
	"is",
	"True",
	"False",
	"None",
	"break",
	"continue",
	"pass",
	"global",
	"nonlocal",
	"del",
	"assert",
	"except",
	"finally",
	"as",
	"yield",
	"raise"
];
var method = (name, params, info) => ({
	name,
	params,
	info
});
/** Methods of a string: they give a new string, the old one stays. */
var strMethods = [
	method("upper", "", "Рядок великими літерами."),
	method("lower", "", "Рядок малими літерами."),
	method("capitalize", "", "Перша літера велика, решта малі."),
	method("title", "", "Кожне слово з великої літери."),
	method("strip", "chars=None", "Рядок без пробілів на початку й у кінці."),
	method("split", "sep=None", "Ділить рядок на список слів."),
	method("replace", "old, new", "Замінює частину рядка на іншу."),
	method("find", "sub", "Де вперше трапляється частина рядка (-1, якщо немає)."),
	method("count", "sub", "Скільки разів трапляється частина рядка."),
	method("startswith", "prefix", "Чи починається рядок з цього тексту."),
	method("endswith", "suffix", "Чи закінчується рядок цим текстом."),
	method("isdigit", "", "Чи складається рядок лише з цифр."),
	method("isalpha", "", "Чи складається рядок лише з літер."),
	method("join", "iterable", "Склеює елементи списку через цей рядок."),
	method("format", "*args", "Підставляє значення замість {}."),
	method("center", "width", "Рядок посередині поля заданої ширини.")
];
/** Methods of a list: they change the list itself. */
var listMethods = [
	method("append", "x", "Додає елемент у кінець списку."),
	method("insert", "i, x", "Вставляє елемент на місце i."),
	method("pop", "i=-1", "Забирає й повертає елемент (останній, якщо без числа)."),
	method("remove", "x", "Видаляє перший такий елемент."),
	method("index", "x", "Номер першого такого елемента."),
	method("count", "x", "Скільки разів елемент є в списку."),
	method("sort", "reverse=False", "Сортує сам список."),
	method("reverse", "", "Перевертає сам список."),
	method("clear", "", "Видаляє всі елементи."),
	method("copy", "", "Копія списку."),
	method("extend", "iterable", "Додає всі елементи іншого списку.")
];
var dictMethods = [
	method("keys", "", "Ключі словника."),
	method("values", "", "Значення словника."),
	method("items", "", "Пари ключ-значення: for k, v in d.items()."),
	method("get", "key, default=None", "Значення за ключем або default, якщо ключа немає."),
	method("pop", "key", "Забирає значення за ключем."),
	method("update", "other", "Додає пари з іншого словника.")
];
/** What a function of a module returns, when it is not a class: `turtle.Screen()` gives the screen. */
var FactoryResults = {
	"turtle.Screen": "turtle._Screen",
	"turtle.getscreen": "turtle._Screen",
	"turtle.getturtle": "turtle.Turtle"
};
var TypeKinds = {
	Str: "str",
	Int: "int",
	Float: "float",
	Bool: "bool",
	List: "list",
	Dict: "dict",
	Module: "module",
	Instance: "instance",
	ApiClass: "api-class",
	ApiFunction: "api-function",
	OwnFunction: "own-function",
	Unknown: "unknown"
};
var unknown = { kind: TypeKinds.Unknown };
var simple = (kind) => ({ kind });
/** Members of a class of the engine with those of its bases, without the names that start with `_`. */
var classMembers = (key) => {
	const out = /* @__PURE__ */ new Map();
	const add = (k, depth) => {
		const cls = apiClasses[k];
		if (cls === void 0 || depth > 12) return;
		for (const [name, item] of Object.entries(cls.members)) if (!out.has(name) && !name.startsWith("_")) out.set(name, item);
		for (const base of cls.bases) add(base, depth + 1);
	};
	add(key, 0);
	return out;
};
var moduleMembers = (path) => new Map(Object.entries(apiModules[path] ?? {}));
var isKnownModule = (path) => path in apiModules;
/** The type of a name of a module of the engine. */
var itemType = (path, name, item) => {
	if (item === void 0) return isKnownModule(`${path}.${name}`) ? {
		kind: TypeKinds.Module,
		path: `${path}.${name}`
	} : unknown;
	const [kind, cls, params] = item;
	if (kind === "c") return {
		kind: TypeKinds.ApiClass,
		cls,
		name,
		...params === void 0 ? {} : { params }
	};
	if (kind === "f") return {
		kind: TypeKinds.ApiFunction,
		path,
		name,
		...params === void 0 ? {} : { params }
	};
	if (kind === "m") return {
		kind: TypeKinds.Module,
		path: `${path}.${name}`
	};
	return unknown;
};
/** The type of a member: `tkinter.Tk`, `root.title`, `turtle.forward`. */
var memberType = (owner, name) => {
	if (owner.kind === TypeKinds.Module) return itemType(owner.path, name, apiModules[owner.path]?.[name]);
	if (owner.kind === TypeKinds.Instance) {
		const item = classMembers(owner.cls).get(name);
		if (item === void 0) return unknown;
		const [kind, cls, params] = item;
		if (kind === "f") return {
			kind: TypeKinds.ApiFunction,
			path: owner.cls,
			name,
			...params === void 0 ? {} : { params }
		};
		if (kind === "c") return {
			kind: TypeKinds.ApiClass,
			cls,
			name,
			...params === void 0 ? {} : { params }
		};
		return unknown;
	}
	return unknown;
};
var StrResults = /* @__PURE__ */ new Set([
	"input",
	"str",
	"repr",
	"chr",
	"hex",
	"bin",
	"oct"
]);
var IntResults = /* @__PURE__ */ new Set([
	"int",
	"len",
	"ord",
	"round"
]);
var StrMethodsToStr = /* @__PURE__ */ new Set([
	"upper",
	"lower",
	"capitalize",
	"title",
	"strip",
	"lstrip",
	"rstrip",
	"replace",
	"format",
	"center",
	"join"
]);
var MaxDepth = 8;
/** The type of the result of a call. */
var callResult = (callee, calleeName) => {
	if (callee.kind === TypeKinds.ApiClass) return {
		kind: TypeKinds.Instance,
		cls: callee.cls
	};
	if (callee.kind === TypeKinds.ApiFunction) {
		const factory = FactoryResults[`${callee.path}.${callee.name}`];
		return factory === void 0 ? unknown : {
			kind: TypeKinds.Instance,
			cls: factory
		};
	}
	if (callee.kind !== TypeKinds.Unknown || !isBuiltin(calleeName)) return unknown;
	if (StrResults.has(calleeName)) return simple("str");
	if (IntResults.has(calleeName)) return simple("int");
	if (calleeName === "float") return simple("float");
	if (calleeName === "bool") return simple("bool");
	if (calleeName === "list" || calleeName === "sorted") return simple("list");
	if (calleeName === "dict") return simple("dict");
	return unknown;
};
/** Types in one model of the code. */
var typer = (model) => {
	const text = (node) => model.code.slice(node.from, node.to);
	const typeOfName = (name, scope, depth) => {
		if (depth > MaxDepth) return unknown;
		const found = resolve(name, scope, model.module);
		if (found === null) {
			for (const path of visibleStarImports(scope)) {
				const item = apiModules[path]?.[name];
				if (item !== void 0) return itemType(path, name, item);
			}
			return unknown;
		}
		const types = found.bindings.map((binding) => {
			if (binding.kind === BindingKinds.Import) {
				if (binding.module === void 0) return unknown;
				if (binding.imported === void 0) return {
					kind: TypeKinds.Module,
					path: binding.module
				};
				return itemType(binding.module, binding.imported, apiModules[binding.module]?.[binding.imported]);
			}
			if (binding.kind === BindingKinds.Function) return {
				kind: TypeKinds.OwnFunction,
				name
			};
			if (binding.kind === BindingKinds.Variable && binding.value !== void 0) return typeOf(binding.value, binding.scope, depth + 1);
			return unknown;
		});
		const first = types[0] ?? unknown;
		return types.every((t) => JSON.stringify(t) === JSON.stringify(first)) ? first : unknown;
	};
	const typeOf = (node, scope, depth) => {
		if (depth > MaxDepth) return unknown;
		switch (node.name) {
			case "Number": return /[.eE]/.test(text(node)) && !/^0[xX]/.test(text(node)) ? simple("float") : simple("int");
			case "String":
			case "FormatString":
			case "ContinuedString": return simple("str");
			case "Boolean": return simple("bool");
			case "ArrayExpression":
			case "ArrayComprehensionExpression": return simple("list");
			case "DictionaryExpression":
			case "DictionaryComprehensionExpression": return simple("dict");
			case "ParenthesizedExpression": {
				const inner = node.firstChild?.nextSibling;
				return inner === null || inner === void 0 ? unknown : typeOf(inner, scope, depth + 1);
			}
			case "VariableName": return typeOfName(text(node), scope, depth + 1);
			case "MemberExpression": {
				const object = node.firstChild;
				const property = node.getChild("PropertyName");
				if (object === null || property === null) return unknown;
				return memberType(typeOf(object, scope, depth + 1), text(property));
			}
			case "CallExpression": {
				const callee = node.firstChild;
				if (callee === null) return unknown;
				if (callee.name === "MemberExpression") {
					const object = callee.firstChild;
					const property = callee.getChild("PropertyName");
					if (object !== null && property !== null && typeOf(object, scope, depth + 1).kind === TypeKinds.Str) {
						if (StrMethodsToStr.has(text(property))) return simple("str");
						if (text(property) === "split") return simple("list");
					}
				}
				return callResult(typeOf(callee, scope, depth + 1), callee.name === "VariableName" ? text(callee) : "");
			}
			case "BinaryExpression": {
				const left = node.firstChild;
				const right = node.lastChild;
				const op = left?.nextSibling;
				if (left === null || right === null || op === null || op === void 0 || op.name !== "ArithOp") return unknown;
				const a = typeOf(left, scope, depth + 1).kind;
				const b = typeOf(right, scope, depth + 1).kind;
				if (a === TypeKinds.Str && b === TypeKinds.Str && text(op) === "+") return simple("str");
				const numbers = /* @__PURE__ */ new Set([TypeKinds.Int, TypeKinds.Float]);
				if (numbers.has(a) && numbers.has(b)) return text(op) === "/" || a === TypeKinds.Float || b === TypeKinds.Float ? simple("float") : simple("int");
				return unknown;
			}
			default: return unknown;
		}
	};
	return {
		typeOf: (node, scope) => typeOf(node, scope, 0),
		typeOfName: (name, scope) => typeOfName(name, scope, 0)
	};
};
// src/core/check-kit.ts
var CheckSeverities = {
	Error: "error",
	Warning: "warning"
};
/** `1 значення`, `5 значень`. */
var valuesWord = (count) => {
	const tens = count % 100;
	const ones = count % 10;
	if (tens >= 11 && tens <= 14) return `${count} значень`;
	if (ones === 1) return `${count} значення`;
	if (ones >= 2 && ones <= 4) return `${count} значення`;
	return `${count} значень`;
};
/** Edits between two words; two neighbour letters swapped (`titel`, `title`) count as one. */
var levenshtein = (a, b) => {
	const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i === 0 ? j : j === 0 ? i : 0));
	for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
		const cost = a[i - 1] === b[j - 1] ? 0 : 1;
		const row = d[i] ?? [];
		row[j] = Math.min((d[i - 1]?.[j] ?? 0) + 1, (row[j - 1] ?? 0) + 1, (d[i - 1]?.[j - 1] ?? 0) + cost);
		if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j] ?? 0, (d[i - 2]?.[j - 2] ?? 0) + 1);
	}
	return d[a.length]?.[b.length] ?? 0;
};
/** A known name that differs only in letter case or in 1–2 letters. */
var similarName = (name, candidates) => {
	const sameCase = candidates.find((c) => c !== name && c.toLowerCase() === name.toLowerCase());
	if (sameCase !== void 0) return sameCase;
	const limit = name.length <= 3 ? 0 : name.length <= 5 ? 1 : 2;
	return candidates.filter((c) => c !== name && Math.abs(c.length - name.length) <= limit).map((c) => ({
		c,
		d: levenshtein(name.toLowerCase(), c.toLowerCase())
	})).filter((x) => x.d <= limit).sort((a, b) => a.d - b.d)[0]?.c;
};
var readArgs = (ctx, list) => {
	const parts = [];
	for (let child = list.firstChild; child !== null; child = child.nextSibling) parts.push(child);
	let positional = 0;
	let spread = false;
	const keywords = [];
	const values = [];
	const keywordValues = /* @__PURE__ */ new Map();
	let i = 0;
	while (i < parts.length) {
		const part = parts[i];
		if (part === void 0) break;
		if (part.name === "(" || part.name === ")" || part.name === ",") {
			i += 1;
			continue;
		}
		if (part.name === "*" || part.name === "**") {
			spread = true;
			i += 2;
			continue;
		}
		if (part.name === "VariableName" && parts[i + 1]?.name === "AssignOp") {
			const value = parts[i + 2];
			keywords.push({
				name: ctx.text(part),
				node: part
			});
			if (value !== void 0) keywordValues.set(ctx.text(part), value);
			i += 3;
			continue;
		}
		if (part.name === "for") return {
			positional: 1,
			keywords,
			spread: true,
			values,
			keywordValues
		};
		positional += 1;
		values.push(part);
		i += 1;
	}
	return {
		positional,
		keywords,
		spread,
		values,
		keywordValues
	};
};
/** The one `def` of a name: not changed by other assignments, not decorated. */
var ownFunction = (ctx, node, scope) => {
	if (node.name !== "VariableName") return void 0;
	const found = resolve(ctx.text(node), scope, ctx.model.module);
	if (found === null || found.bindings.length !== 1) return void 0;
	const fn = found.bindings[0]?.fn;
	return fn === void 0 || fn.decorated || fn.method ? void 0 : fn;
};
/** The scope of a node: the innermost scope that contains it. */
var scopeOf = (model, pos) => {
	let scope = model.module;
	for (;;) {
		const inner = scope.children.find((child) => child.from <= pos && pos < child.to && !(child.kind === ScopeKinds.Function && pos < (child.fn?.node.getChild("Body")?.from ?? child.from)));
		if (inner === void 0) return scope;
		scope = inner;
	}
};
/** The variable has text from `input()` in every assignment. */
var fromInput = (ctx, node, scope) => {
	const found = resolve(ctx.text(node), scope, ctx.model.module);
	if (found === null) return false;
	return found.bindings.every((b) => {
		const value = b.value;
		if (value?.name !== "CallExpression") return false;
		const callee = value.firstChild;
		return callee?.name === "VariableName" && ctx.text(callee) === "input";
	});
};
var inputMessage = (name) => `У \`${name}\` — текст, який ввели в \`input()\`, а не число. Щоб рахувати, перетвори його: \`${name} = int(input(...))\` або \`float(input(...))\`.`;
// src/core/code-check-more.ts
/** Names of classes for a message: `вікно Tk`. */
var ClassWords = {
	Tk: "вікна",
	Toplevel: "вікна",
	Turtle: "черепашки",
	_Screen: "екрана",
	Label: "напису",
	Button: "кнопки",
	Entry: "поля",
	Canvas: "полотна",
	Frame: "рамки",
	Text: "текстового поля",
	Listbox: "списку",
	Scale: "повзунка",
	Checkbutton: "прапорця",
	Radiobutton: "перемикача",
	StringVar: "змінної StringVar",
	IntVar: "змінної IntVar"
};
var ownerWord = (type, objectText) => {
	if (type.kind === TypeKinds.Module) return `модуля \`${type.path}\``;
	if (type.kind !== TypeKinds.Instance) return void 0;
	const name = type.cls.split(".").at(-1) ?? type.cls;
	return `\`${objectText}\` (${ClassWords[name] ?? `об'єкта ${name}`})`;
};
/** `root.titel(...)`, `turtle.forwad(100)`, `math.sqr(4)`: a member that the module or the object does not have. */
var checkMember = (ctx, node, scope) => {
	const object = node.firstChild;
	const property = node.getChild("PropertyName");
	if (object === null || property === null) return;
	const name = ctx.text(property);
	const type = ctx.types.typeOf(object, scope);
	if (type.kind === TypeKinds.Module) {
		if (moduleMembers(type.path).has(name) || isKnownModule(`${type.path}.${name}`) || !(type.path in apiModules)) return;
	} else if (type.kind === TypeKinds.Instance) {
		if (node.parent?.name !== "CallExpression" || node.parent.firstChild?.from !== node.from || node.parent.firstChild.to !== node.to) return;
		if (!(type.cls in apiClasses) || classMembers(type.cls).has(name) || new RegExp(`\\.${name}\\s*=`).test(ctx.model.code)) return;
	} else return;
	const owner = ownerWord(type, ctx.text(object));
	if (owner === void 0) return;
	const guess = similarName(name, type.kind === TypeKinds.Module ? [...moduleMembers(type.path).keys()] : [...classMembers(type.kind === TypeKinds.Instance ? type.cls : "").keys()]);
	ctx.add(property.from, property.to, CheckSeverities.Error, `У ${owner} немає \`${name}\`.${guess === void 0 ? " Перевір, чи правильно написане слово." : ` Можливо, \`${guess}\`?`}`);
};
/** `import turtl`, `from tkinter import Buton`: a module or a name that the engine does not have. */
var checkImport = (ctx, node) => {
	const parts = [];
	for (let child = node.firstChild; child !== null; child = child.nextSibling) parts.push(child);
	const isFrom = parts[0]?.name === "from";
	const importAt = parts.findIndex((p) => p.name === "import");
	const pathNodes = isFrom ? parts.slice(1, importAt) : [];
	const modules = [];
	if (isFrom) {
		const first = pathNodes[0];
		const last = pathNodes.at(-1);
		if (first !== void 0 && last !== void 0) modules.push({
			first,
			last
		});
	} else {
		let group = [];
		for (const part of [...parts.slice(1), null]) {
			if (part === null || part.name === "," || part.name === "as") {
				const first = group[0];
				const last = group.at(-1);
				if (first !== void 0 && last !== void 0 && group.every((g) => g.name === "VariableName" || g.name === ".")) modules.push({
					first,
					last
				});
				group = [];
				if (part?.name === "as") group = [part];
				continue;
			}
			group.push(part);
		}
	}
	for (const { first, last } of modules) {
		if (first.name !== "VariableName") continue;
		const top = ctx.text(first);
		if (!apiImportable.includes(top)) {
			const guess = similarName(top, apiImportable.filter((m) => !m.startsWith("_")));
			ctx.add(first.from, first.to, CheckSeverities.Error, `Модуля \`${top}\` немає.${guess === void 0 ? " У цьому редакторі є, наприклад, `turtle`, `tkinter`, `random`, `math`, `time`." : ` Можливо, \`${guess}\`?`}`);
			return;
		}
		const path = ctx.model.code.slice(first.from, last.to).replace(/\s+/g, "");
		if (path !== top && path in apiModules === false && apiModules[top] !== void 0 && !isKnownModule(path)) {
			ctx.add(first.from, last.to, CheckSeverities.Error, `Модуля \`${path}\` немає.`);
			return;
		}
	}
	if (!isFrom) return;
	const path = ctx.model.code.slice(pathNodes[0]?.from ?? 0, pathNodes.at(-1)?.to ?? 0).replace(/\s+/g, "");
	if (!isKnownModule(path)) return;
	const members = moduleMembers(path);
	parts.slice(importAt + 1).forEach((part, i, rest) => {
		if (part.name !== "VariableName" || rest[i - 1]?.name === "as") return;
		const name = ctx.text(part);
		if (members.has(name) || isKnownModule(`${path}.${name}`)) return;
		const guess = similarName(name, [...members.keys()]);
		ctx.add(part.from, part.to, CheckSeverities.Error, `У модулі \`${path}\` немає \`${name}\`.${guess === void 0 ? "" : ` Можливо, \`${guess}\`?`}`);
	});
};
/** `"Тобі " + vik` where `vik` is a number: TypeError. */
var checkTextPlusNumber = (ctx, node, scope) => {
	const left = node.firstChild;
	const op = left?.nextSibling;
	const right = node.lastChild;
	if (left === null || op === null || op === void 0 || right === null || op.name !== "ArithOp" || ctx.text(op) !== "+") return;
	const kinds = [left, right].map((side) => ctx.types.typeOf(side, scope).kind);
	const numeric = (kind) => kind === TypeKinds.Int || kind === TypeKinds.Float;
	const textSide = kinds[0] === TypeKinds.Str ? left : kinds[1] === TypeKinds.Str ? right : null;
	const numberSide = textSide === left ? right : left;
	const numberKind = textSide === left ? kinds[1] : kinds[0];
	if (textSide === null || numberKind === void 0 || !numeric(numberKind)) return;
	if (textSide.name === "VariableName" && fromInput(ctx, textSide, scope)) return;
	const raw = ctx.text(numberSide);
	const value = numberSide.name === "ParenthesizedExpression" ? raw.slice(1, -1).trim() : raw;
	ctx.add(numberSide.from, numberSide.to, CheckSeverities.Error, `Не можна додати текст і число: \`${value}\` — число. Перетвори його на текст: \`str(${value})\`, або напиши f-рядок: \`f"... {${value}} ..."\`.`);
};
var ConditionalNodes = /* @__PURE__ */ new Set(["IfStatement"]);
var BindingStatements = /* @__PURE__ */ new Set([
	"AssignStatement",
	"UpdateStatement",
	"ForStatement",
	"WhileStatement",
	"WithStatement",
	"TryStatement",
	"FunctionDefinition",
	"ClassDefinition",
	"DecoratedStatement",
	"ImportStatement",
	"ExpressionStatement"
]);
/** The statement surely gives the name a value: an `if` only when it has `else` and every branch does. */
var surelyBinds = (statement, bindings) => {
	const inside = (b) => statement.from <= b.from && b.to <= statement.to;
	if (!bindings.some(inside)) return false;
	if (statement.name === "IfStatement") {
		let hasElse = false;
		const bodies = [];
		for (let child = statement.firstChild; child !== null; child = child.nextSibling) {
			if (child.name === "else") hasElse = true;
			if (child.name === "Body") bodies.push(child);
		}
		return hasElse && bodies.every((body) => bodyBinds(body, bindings));
	}
	return BindingStatements.has(statement.name) || !ConditionalNodes.has(statement.name);
};
var bodyBinds = (body, bindings) => {
	for (let child = body.firstChild; child !== null; child = child.nextSibling) if (surelyBinds(child, bindings)) return true;
	return false;
};
/** A variable that gets a value only in an `if` (without `else`) and is read after it. */
var checkMaybeUnbound = (ctx, use, reported) => {
	const found = resolve(use.name, use.scope, ctx.model.module);
	if (found === null || found.scope !== use.scope || use.scope.kind === ScopeKinds.Class || use.scope.kind === ScopeKinds.Comprehension) return;
	const { bindings } = found;
	if (bindings.some((b) => b.kind === BindingKinds.Param || b.kind === BindingKinds.Import && b.at <= use.from) || !bindings.some((b) => b.at <= use.from) || use.scope.kind === ScopeKinds.Lambda || use.scope.globals.has(use.name)) return;
	const before = (b) => b.at <= use.from;
	const within = (node) => (b) => node.from <= b.from && b.to <= node.to;
	for (let node = use.node; node !== null; node = node.parent) {
		const parent = node.parent;
		if (parent === null) break;
		if (parent.name !== "Body" && parent.name !== "Script") continue;
		for (let prev = node.prevSibling; prev !== null; prev = prev.prevSibling) if (surelyBinds(prev, bindings)) return;
		const compound = parent.parent;
		if (parent.name === "Script" || compound === null || compound.name === "FunctionDefinition") break;
		if (compound.name === "IfStatement") {
			const firstBody = compound.getChild("Body");
			if (bindings.some((b) => before(b) && b.from >= compound.from && b.to <= (firstBody?.from ?? compound.from))) return;
			continue;
		}
		if (bindings.some((b) => before(b) && within(compound)(b))) return;
	}
	const key = `${use.name}@maybe@${use.scope.from}`;
	if (reported.has(key)) return;
	reported.add(key);
	ctx.add(use.from, use.to, CheckSeverities.Warning, `Змінна \`${use.name}\` отримує значення лише всередині \`if\`. Якщо умова не справдиться, тут буде помилка. Дай їй значення до \`if\` (наприклад, \`${use.name} = 0\`) або додай \`else\`.`);
};
/** `def f` twice in one scope, and a method without `self`. */
var checkDefinitions = (ctx, scope) => {
	for (const [name, bindings] of scope.bindings) {
		const defs = bindings.filter((b) => b.kind === BindingKinds.Function && b.fn !== void 0 && !b.fn.decorated);
		if (defs.length < 2 || bindings.some((b) => b.kind !== BindingKinds.Function)) continue;
		if (defs.some((d) => {
			for (let p = d.fn?.node.parent ?? null; p !== null && p.from >= scope.from && p.name !== "Script"; p = p.parent) {
				if (p.name === "IfStatement" || p.name === "TryStatement") return true;
				if (p.name === "Body" && p.parent?.name !== "ClassDefinition") break;
			}
			return false;
		})) continue;
		const first = defs[0];
		for (const again of defs.slice(1)) ctx.add(again.from, again.to, CheckSeverities.Warning, `Функцію \`${name}\` уже створено в рядку ${ctx.line(first?.from ?? 0)}. Друга \`def ${name}\` замінює першу, і перша вже не працюватиме. Дай функціям різні назви.`);
	}
	for (const child of scope.children) {
		const fn = child.fn;
		if (fn !== void 0 && fn.method && !fn.decorated) {
			const first = fn.params[0];
			if (first === void 0 || first.kind !== ParamKinds.Positional) {
				const nameNode = fn.node.getChild("VariableName");
				const params = ["self", ...fn.params.map((p) => p.name)].join(", ");
				if (nameNode !== null) ctx.add(nameNode.from, nameNode.to, CheckSeverities.Error, `Метод \`${fn.name}\` отримує сам об'єкт першим значенням, тому йому потрібен параметр \`self\`: \`def ${fn.name}(${params}):\`.`);
			}
		}
		checkDefinitions(ctx, child);
	}
};
var ListChangers = /* @__PURE__ */ new Set([
	"append",
	"sort",
	"reverse",
	"insert",
	"extend",
	"remove",
	"clear"
]);
/** `s = suma(2, 3)` where `suma` has no `return`; `a = a.sort()`; `x = print(...)`: the value is None. */
var checkNoneResult = (ctx, call, scope) => {
	const parent = call.parent;
	const assigned = parent?.name === "AssignStatement" && parent.lastChild?.from === call.from ? parent.firstChild : null;
	const printed = parent?.name === "ArgList" && parent.parent?.firstChild?.name === "VariableName" && ctx.text(parent.parent.firstChild) === "print" && resolve("print", scope, ctx.model.module) === null;
	if (assigned === null && !printed) return;
	const where = assigned !== null ? `у \`${ctx.text(assigned)}\` буде None` : "`print` виведе None";
	const callee = call.firstChild;
	if (callee === null) return;
	const fn = ownFunction(ctx, callee, scope);
	if (fn !== void 0) {
		if (fn.returnsValue || fn.node.getChild("Body")?.getChild("PassStatement") !== null && bodyIsPass(ctx, fn)) return;
		ctx.add(call.from, call.to, CheckSeverities.Warning, `Функція \`${fn.name}\` нічого не повертає (у ній немає \`return\`), тому ${where}. Якщо функція має дати значення, поверни його: \`return ...\`.`);
		return;
	}
	if (assigned === null) return;
	if (callee.name === "VariableName" && ctx.text(callee) === "print" && resolve("print", scope, ctx.model.module) === null) {
		ctx.add(call.from, call.to, CheckSeverities.Warning, `\`print\` лише виводить текст і повертає None, тому в \`${ctx.text(assigned)}\` буде None.`);
		return;
	}
	if (callee.name !== "MemberExpression") return;
	const object = callee.firstChild;
	const property = callee.getChild("PropertyName");
	if (object === null || property === null || !ListChangers.has(ctx.text(property))) return;
	const found = object.name === "VariableName" ? resolve(ctx.text(object), scope, ctx.model.module) : null;
	if (!(ctx.types.typeOf(object, scope).kind === TypeKinds.List || (found?.bindings.some((b) => b.value !== void 0 && b.value.from !== call.from && ctx.types.typeOf(b.value, b.scope).kind === TypeKinds.List) ?? false))) return;
	ctx.add(call.from, call.to, CheckSeverities.Error, `\`${ctx.text(property)}()\` змінює сам список і повертає None, тому в \`${ctx.text(assigned)}\` буде None. Напиши просто \`${ctx.text(call)}\` окремим рядком.`);
};
/** A function whose body is only `pass`: a stub that the student fills later. */
var bodyIsPass = (ctx, fn) => {
	const body = fn.node.getChild("Body");
	return body !== null && ctx.text(body).replace(/^:\s*/, "").trim() === "pass";
};
// src/core/code-check.ts
var LoopNodes = /* @__PURE__ */ new Set(["ForStatement", "WhileStatement"]);
/** Builtins that give a value: without brackets the variable gets the function. */
var ValueFunctions = /* @__PURE__ */ new Set([
	"input",
	"int",
	"float",
	"str",
	"len",
	"abs",
	"round",
	"max",
	"min",
	"sum",
	"sorted"
]);
/** Calls whose result is the point: alone on a line they change nothing. */
var ResultFunctions = /* @__PURE__ */ new Set([
	"int",
	"float",
	"str",
	"round",
	"abs",
	"len",
	"sorted"
]);
/** Widgets whose `command` is called without values. */
var ButtonWidgets = /* @__PURE__ */ new Set([
	"Button",
	"Checkbutton",
	"Radiobutton"
]);
var StrNewValue = /* @__PURE__ */ new Set([
	"upper",
	"lower",
	"capitalize",
	"title",
	"strip",
	"lstrip",
	"rstrip",
	"replace"
]);
/** Names that can be read at a use: for "maybe you meant". */
var candidatesAt = (scope) => {
	const own = visibleBindings(scope).map((b) => b.name);
	const starred = visibleStarImports(scope).flatMap((path) => Object.keys(apiModules[path] ?? {}));
	return [
		...own,
		...starred,
		...Object.keys(builtinDocs)
	];
};
/** A name that is never created, or created only below the place where it is read. */
var checkNames = (ctx) => {
	const { model } = ctx;
	const unknownStar = (scope) => visibleStarImports(scope).some((path) => !isKnownModule(path));
	const reported = /* @__PURE__ */ new Set();
	for (const use of model.uses) {
		const found = resolve(use.name, use.scope, model.module);
		if (found === null) {
			if (isBuiltin(use.name) || unknownStar(use.scope)) continue;
			if (visibleStarImports(use.scope).some((path) => apiModules[path]?.[use.name] !== void 0)) continue;
			const fn = enclosingFunction(use.scope);
			const key = `${use.name}@${fn?.node.from ?? -1}`;
			if (reported.has(key)) continue;
			reported.add(key);
			ctx.add(use.from, use.to, CheckSeverities.Error, undefinedMessage(use, fn));
			continue;
		}
		const before = ctx.warningsCount();
		checkOrder(ctx, use, found.scope, found.bindings, reported);
		if (ctx.warningsCount() === before) checkMaybeUnbound(ctx, use, reported);
	}
};
var undefinedMessage = (use, fn) => {
	const head = `Ім'я \`${use.name}\` ніде не створене.`;
	const similar = similarName(use.name, candidatesAt(use.scope));
	if (similar !== void 0) return `${head} Можливо, ти мав на увазі \`${similar}\`?`;
	if (fn !== void 0 && !fn.method) {
		const params = [...fn.params.map((p) => p.name), use.name].join(", ");
		return `${head} Якщо це значення, яке функція \`${fn.name}\` має отримати, додай параметр: \`def ${fn.name}(${params}):\`. Або створи його раніше: \`${use.name} = 0\`.`;
	}
	return `${head} Спершу присвой йому значення, наприклад \`${use.name} = 0\`, або перевір, чи правильно воно написане.`;
};
/** Read before it gets a value: Python runs the code from top to bottom. */
var checkOrder = (ctx, use, scope, bindings, reported) => {
	if (use.scope !== scope || scope.kind === ScopeKinds.Class) return;
	if (bindings.some((b) => b.at <= use.from)) return;
	if (bindings.some((b) => b.kind === BindingKinds.Param || b.kind === BindingKinds.Import && scope.kind !== ScopeKinds.Module)) return;
	if (hasAncestor(use.node, LoopNodes, scope.from) && bindings.some((b) => b.from >= scope.from)) {
		if (bindings.some((b) => {
			for (let p = use.node.parent; p !== null && p.from >= scope.from; p = p.parent) if (LoopNodes.has(p.name) && p.from <= b.from && b.to <= p.to) return true;
			return false;
		})) return;
	}
	if (hasAncestor(use.node, /* @__PURE__ */ new Set(["TryStatement"]), scope.from)) return;
	const key = `${use.name}@order@${scope.from}`;
	if (reported.has(key)) return;
	reported.add(key);
	const first = bindings.reduce((a, b) => b.from < a.from ? b : a);
	const line = ctx.line(first.from);
	if (scope.kind === ScopeKinds.Function) {
		const global = ctx.model.module.bindings.has(use.name);
		const fn = scope.fn;
		if (global && fn !== void 0) return ctx.add(use.from, use.to, CheckSeverities.Error, `У функції \`${fn.name}\` змінна \`${use.name}\` змінюється, тому Python вважає її новою, своєю для функції, і тут вона ще без значення. Щоб змінювати загальну змінну, напиши на початку функції: \`global ${use.name}\`.`);
		return ctx.add(use.from, use.to, CheckSeverities.Error, `Змінна \`${use.name}\` отримує значення нижче, у рядку ${line}, а тут її вже читають. Python виконує рядки згори вниз.`);
	}
	if (first.kind === BindingKinds.Function) return ctx.add(use.from, use.to, CheckSeverities.Error, `Функцію \`${use.name}\` створено нижче, у рядку ${line}, а Python виконує програму згори вниз. Перенеси \`def ${use.name}\` вище за цей рядок.`);
	ctx.add(use.from, use.to, CheckSeverities.Error, `Змінна \`${use.name}\` отримує значення нижче, у рядку ${line}, а тут її вже читають. Python виконує програму згори вниз: присвой значення раніше.`);
};
var ownSignature = (fn) => ({
	name: fn.name,
	positional: fn.params.filter((p) => p.kind === ParamKinds.Positional),
	keywordOnly: fn.params.filter((p) => p.kind === ParamKinds.KeywordOnly),
	star: fn.params.some((p) => p.kind === ParamKinds.Star),
	doubleStar: fn.params.some((p) => p.kind === ParamKinds.DoubleStar),
	def: `def ${fn.name}(${fn.paramsText.trim()}):`
});
/** The signature of `a, b=1, *args` from `python-api.ts`. */
var apiSignature = (name, params) => {
	const parts = splitParams(params);
	const positional = [];
	const keywordOnly = [];
	let star = false;
	let doubleStar = false;
	for (const part of parts) if (part.startsWith("**")) doubleStar = true;
	else if (part.startsWith("*")) star = true;
	else {
		const param = {
			name: part.split("=")[0]?.trim() ?? part,
			hasDefault: part.includes("=")
		};
		if (star) keywordOnly.push(param);
		else positional.push(param);
	}
	return {
		name,
		positional,
		keywordOnly,
		star,
		doubleStar
	};
};
/** A call with a different number of values than the function takes. */
var argsMessage = (sig, args) => {
	const max = sig.positional.length;
	const where = sig.def === void 0 ? "" : ` (\`${sig.def}\`)`;
	if (!sig.star && args.positional > max) {
		if (max === 0) return `Функція \`${sig.name}\` не приймає значень${where}, а тут їй передають ${valuesWord(args.positional)}.`;
		const names = sig.positional.map((p) => p.name).join(", ");
		return `Функція \`${sig.name}\` приймає ${valuesWord(max)} (\`${names}\`), а тут їй передають ${valuesWord(args.positional)}.${sig.def === void 0 ? "" : ` Додай параметр у \`${sig.def}\` або прибери зайве значення.`}`;
	}
	const known = new Set([...sig.positional, ...sig.keywordOnly].map((p) => p.name));
	const strange = args.keywords.find((k) => !known.has(k.name));
	if (strange !== void 0 && !sig.doubleStar) {
		const list = [...known].join(", ");
		return `У функції \`${sig.name}\` немає параметра \`${strange.name}\`.${list === "" ? "" : ` Її параметри: \`${list}\`.`}`;
	}
	if (args.spread) return void 0;
	const given = new Set(args.keywords.map((k) => k.name));
	const missing = [...sig.positional.slice(args.positional).filter((p) => !p.hasDefault && !given.has(p.name)), ...sig.keywordOnly.filter((p) => !p.hasDefault && !given.has(p.name))];
	if (missing.length === 0) return void 0;
	const need = sig.positional.filter((p) => !p.hasDefault).length;
	const names = missing.map((p) => `\`${p.name}\``).join(", ");
	return `Функція \`${sig.name}\` чекає ${valuesWord(need)}${where}, а тут їй передають ${valuesWord(args.positional + args.keywords.length)}. Бракує значення для ${names}.`;
};
var signatureOf = (ctx, callee, scope) => {
	const own = ownFunction(ctx, callee, scope);
	if (own !== void 0) return ownSignature(own);
	const type = ctx.types.typeOf(callee, scope);
	if ((type.kind === TypeKinds.ApiFunction || type.kind === TypeKinds.ApiClass) && type.params !== void 0) {
		if (type.kind === TypeKinds.ApiFunction && !isKnownModule(type.path) && !(type.path in apiClasses)) return void 0;
		return apiSignature(type.name, type.params);
	}
};
var checkCall = (ctx, call, scope) => {
	const callee = call.firstChild;
	const list = call.getChild("ArgList");
	if (callee === null || list === null) return;
	const args = readArgs(ctx, list);
	const calleeName = callee.name === "VariableName" ? ctx.text(callee) : "";
	const builtin = calleeName !== "" && resolve(calleeName, scope, ctx.model.module) === null ? builtinDocs[calleeName] : void 0;
	if (builtin !== void 0 && !args.spread && args.keywords.length === 0) {
		if (args.positional > builtin.max) return ctx.add(callee.from, list.to, CheckSeverities.Error, `\`${calleeName}\` приймає ${builtin.max === 0 ? "не більше 0 значень" : `не більше ${valuesWord(builtin.max)}`}, а тут їй передають ${valuesWord(args.positional)}.`);
		if (args.positional < builtin.min) return ctx.add(callee.from, list.to, CheckSeverities.Error, `\`${calleeName}\` потрібно ${valuesWord(builtin.min)} в дужках: \`${calleeName}(${builtin.params})\`.`);
	}
	const sig = signatureOf(ctx, callee, scope);
	if (sig !== void 0) {
		const message = argsMessage(sig, args);
		const hint = sig.name === "geometry" && args.positional > 1 ? " Розмір пишуть одним рядком: `root.geometry('400x300')`." : "";
		if (message !== void 0) ctx.add(callee.from, list.to, CheckSeverities.Error, message + hint);
	}
	checkTkCallbacks(ctx, callee, args, scope);
	checkStrArgs(ctx, calleeName, builtin !== void 0, args, scope);
};
/** `range(a)` where `a` is text from `input()`. */
var checkStrArgs = (ctx, calleeName, builtin, args, scope) => {
	if (!builtin || calleeName !== "range") return;
	for (const value of args.values) if (value.name === "VariableName" && ctx.types.typeOf(value, scope).kind === TypeKinds.Str && fromInput(ctx, value, scope)) ctx.add(value.from, value.to, CheckSeverities.Error, inputMessage(ctx.text(value)));
};
/** tkinter: `command=f()`, `bind('<1>', f)` with `def f():`, `command=f` with `def f(event):`. */
var checkTkCallbacks = (ctx, callee, args, scope) => {
	const method = callee.name === "MemberExpression" ? ctx.text(callee.getChild("PropertyName") ?? callee) : "";
	const calleeLast = callee.name === "VariableName" ? ctx.text(callee) : method;
	const handlers = [];
	const command = args.keywordValues.get("command");
	if (command !== void 0) handlers.push({
		value: command,
		where: "command",
		event: false
	});
	if (method === "bind" || method === "bind_all" || method === "tag_bind") {
		const handler = args.values[method === "tag_bind" ? 2 : 1];
		if (handler !== void 0) handlers.push({
			value: handler,
			where: method,
			event: true
		});
	}
	if (method === "after") {
		const handler = args.values[1];
		if (handler !== void 0) handlers.push({
			value: handler,
			where: "after",
			event: false
		});
	}
	for (const { value, where, event } of handlers) {
		if (value.name === "CallExpression") {
			const fn = ownFunction(ctx, value.firstChild ?? value, scope);
			if (fn === void 0 || fn.returnsValue) continue;
			const callText = ctx.text(value);
			const target = where === "command" ? `command=${fn.name}` : fn.name;
			ctx.add(value.from, value.to, CheckSeverities.Warning, `Тут \`${callText}\` з дужками: функцію буде викликано одразу, ще до ${event ? "події" : "кліку"}, а ${where === "command" ? "кнопка" : `\`${where}\``} отримає лише її результат (None). Прибери дужки: \`${target}\`.${where === "command" && callText.includes("(") && !callText.endsWith("()") ? ` Щоб передати значення, використай \`lambda\`: \`command=lambda: ${callText}\`.` : ""}`);
			continue;
		}
		const fn = ownFunction(ctx, value, scope);
		if (fn === void 0) continue;
		const sig = ownSignature(fn);
		const required = sig.positional.filter((p) => !p.hasDefault);
		if (event && sig.positional.length === 0 && !sig.star) ctx.add(value.from, value.to, CheckSeverities.Error, `Функція для \`${where}\` отримує подію (\`event\`), а в \`${sig.def ?? ""}\` для неї немає параметра. Додай його: \`def ${fn.name}(event):\`.`);
		if (!event && required.length > 0 && (where !== "command" || ButtonWidgets.has(calleeLast))) {
			const first = required[0]?.name ?? "x";
			const rest = fn.params.map((p) => p.name === first ? `${first}=None` : p.name).join(", ");
			ctx.add(value.from, value.to, CheckSeverities.Error, `${where === "command" ? "Кнопка" : `\`${where}\``} викликає \`${fn.name}\` без значень, а \`${sig.def ?? ""}\` чекає ${required.map((p) => `\`${p.name}\``).join(", ")}. Дай параметру значення за замовчуванням: \`def ${fn.name}(${rest}):\`${where === "command" ? ` або передай значення через \`lambda\`: \`command=lambda: ${fn.name}(...)\`` : ""}.`);
		}
	}
};
/** `a - 1`, `a + 1`, `a > 5` where `a` is text from `input()`. */
var checkArithmetic = (ctx, node, scope) => {
	const left = node.firstChild;
	const op = left?.nextSibling;
	const right = node.lastChild;
	if (left === null || op === null || op === void 0 || right === null || left === right) return;
	const opText = ctx.text(op);
	const sides = [left, right];
	const typeKinds = sides.map((side) => ctx.types.typeOf(side, scope).kind);
	const numeric = (kind) => kind === TypeKinds.Int || kind === TypeKinds.Float;
	sides.forEach((side, index) => {
		if (side.name !== "VariableName" || typeKinds[index] !== TypeKinds.Str || !fromInput(ctx, side, scope)) return;
		const other = typeKinds[1 - index] ?? TypeKinds.Unknown;
		const arithmetic = op.name === "ArithOp" && ([
			"-",
			"/",
			"//",
			"**"
		].includes(opText) || opText === "+" && numeric(other) || opText === "*" && other === TypeKinds.Float);
		const compare = op.name === "CompareOp" && [
			"<",
			">",
			"<=",
			">="
		].includes(opText) && numeric(other);
		if (arithmetic || compare) return ctx.add(side.from, side.to, CheckSeverities.Error, inputMessage(ctx.text(side)));
		if (op.name === "CompareOp" && (opText === "==" || opText === "!=") && numeric(other)) ctx.add(side.from, side.to, CheckSeverities.Warning, `\`${ctx.text(side)}\` — текст з \`input()\`, а праворуч число, тому \`${opText}\` ${opText === "==" ? "завжди дає False" : "завжди дає True"}. Перетвори текст на число: \`${ctx.text(side)} = int(input(...))\`.`);
	});
};
/** `x = input` and `root.mainloop` without brackets. */
var checkNoBrackets = (ctx, node, scope) => {
	if (node.name === "AssignStatement") {
		const value = node.lastChild;
		const target = node.firstChild;
		if (value?.name !== "VariableName" || target === null) return;
		const name = ctx.text(value);
		if (!ValueFunctions.has(name) || resolve(name, scope, ctx.model.module) !== null) return;
		const call = name === "input" ? "input()" : `${name}(...)`;
		ctx.add(value.from, value.to, CheckSeverities.Warning, `Тут у \`${ctx.text(target)}\` потрапляє сама функція \`${name}\`, а не ${name === "input" ? "те, що ввели" : "її результат"}. Додай дужки: \`${call}\`.`);
		return;
	}
	const expr = node.firstChild;
	if (expr === null || expr.name !== "VariableName" && expr.name !== "MemberExpression") return;
	const type = ctx.types.typeOf(expr, scope);
	if (!((expr.name === "VariableName" ? ownFunction(ctx, expr, scope) : void 0) !== void 0 || type.kind === TypeKinds.ApiFunction || expr.name === "VariableName" && resolve(ctx.text(expr), scope, ctx.model.module) === null && builtinDocs[ctx.text(expr)] !== void 0)) return;
	ctx.add(expr.from, expr.to, CheckSeverities.Warning, `Функцію \`${ctx.text(expr)}\` тут не викликано: бракує дужок. Напиши \`${ctx.text(expr)}()\`.`);
};
/** `int(a)` or `name.upper()` alone on a line: the result is lost. */
var checkLostResult = (ctx, node, scope) => {
	const call = node.firstChild;
	if (call?.name !== "CallExpression") return;
	const callee = call.firstChild;
	const list = call.getChild("ArgList");
	if (callee === null || list === null) return;
	if (callee.name === "VariableName") {
		const name = ctx.text(callee);
		if (!ResultFunctions.has(name) || resolve(name, scope, ctx.model.module) !== null) return;
		const first = readArgs(ctx, list).values[0];
		const target = first?.name === "VariableName" ? ctx.text(first) : "x";
		ctx.add(call.from, call.to, CheckSeverities.Warning, `Результат \`${ctx.text(call)}\` нікуди не записано, тому нічого не зміниться. Запиши його: \`${target} = ${ctx.text(call)}\`${name === "int" || name === "float" ? " або одразу виведи: `print(...)`" : ""}.`);
		return;
	}
	if (callee.name !== "MemberExpression") return;
	const object = callee.firstChild;
	const property = callee.getChild("PropertyName");
	if (object?.name !== "VariableName" || property === null || !StrNewValue.has(ctx.text(property))) return;
	if (ctx.types.typeOf(object, scope).kind !== TypeKinds.Str) return;
	ctx.add(call.from, call.to, CheckSeverities.Warning, `Рядок у Python не змінюється: \`${ctx.text(property)}()\` дає новий рядок. Запиши його: \`${ctx.text(object)} = ${ctx.text(call)}\`.`);
};
var walk = (ctx) => {
	const visit = (node) => {
		const scope = () => scopeOf(ctx.model, node.from);
		if (node.name === "CallExpression") {
			checkCall(ctx, node, scope());
			checkNoneResult(ctx, node, scope());
		} else if (node.name === "BinaryExpression") {
			checkArithmetic(ctx, node, scope());
			checkTextPlusNumber(ctx, node, scope());
		} else if (node.name === "MemberExpression") checkMember(ctx, node, scope());
		else if (node.name === "ImportStatement") checkImport(ctx, node);
		else if (node.name === "AssignStatement") checkNoBrackets(ctx, node, scope());
		else if (node.name === "ExpressionStatement") {
			checkNoBrackets(ctx, node, scope());
			checkLostResult(ctx, node, scope());
		}
		for (let child = node.firstChild; child !== null; child = child.nextSibling) visit(child);
	};
	visit(ctx.model.tree.topNode);
};
/** Mistakes of the code that compiles; nothing for code with a syntax error (the syntax check marks it). */
var checkCode = (code) => {
	const model = analyze(code);
	if (model.broken) return [];
	const warnings = [];
	const lineStarts = [0];
	for (let i = 0; i < code.length; i++) if (code[i] === "\n") lineStarts.push(i + 1);
	const ctx = {
		model,
		types: typer(model),
		text: (node) => code.slice(node.from, node.to),
		line: (pos) => {
			let line = 0;
			while (line + 1 < lineStarts.length && (lineStarts[line + 1] ?? Infinity) <= pos) line += 1;
			return line + 1;
		},
		warningsCount: () => warnings.length,
		add: (from, to, severity, message) => {
			if (warnings.some((w) => w.from === from && w.to === to)) return;
			warnings.push({
				from,
				to,
				severity,
				message
			});
		}
	};
	if (!model.unsupported && !/\b(exec|eval|globals|locals|setattr|__import__)\s*\(/.test(code)) checkNames(ctx);
	walk(ctx);
	checkDefinitions(ctx, model.module);
	return warnings.sort((a, b) => a.from - b.from).slice(0, 12);
};
// src/core/punctuation.ts
/**
* Phone keyboards change `"` to `“` and `-` to `–` (smart punctuation). Python does not accept these
* characters, so the editor changes them back when the student types or pastes code. `«»` stays:
* students use them inside Ukrainian text.
*/
var replacements = [
	[/[“”„]/g, "\""],
	[/[‘’‚]/g, "'"],
	[/[–—−]/g, "-"]
];
var plainPunctuation = (text) => replacements.reduce((result, [pattern, plain]) => result.replace(pattern, plain), text);
// src/core/session.ts
/**
* One "Run" of a program on the page: starts the worker, keeps the time limit, asks for `input()` values
* and runs the program again with them (`protocol.ts`), sends the user actions in the windows of a tkinter
* program, gets the data of the web for `get_json` (`web-fetch.ts`) and builds the state that the view shows.
*/
var StopReasons = {
	User: "user",
	TimeLimit: "time-limit",
	OutputLimit: "output-limit",
	LoadFailed: "load-failed"
};
var idleView = {
	status: { _tag: "Idle" },
	chunks: [],
	ops: [],
	scene: Option.none(),
	dialogs: [],
	images: /* @__PURE__ */ new Map(),
	downloads: []
};
/** A dialog that the engine sent but the page cannot read: the student can only close it. */
var brokenAsk = {
	kind: "question",
	title: "",
	message: "",
	buttons: ["ok"]
};
var MaxSeed = 2 ** 30;
var isBusy = (status) => status._tag === "Loading" || status._tag === "Running";
var tooManyRequests = (url) => ({
	_tag: "Failed",
	url,
	reason: `Програма просить дані забагато разів: не більше 10 адрес за один запуск.`
});
var createRunSession = (createWorker, onChange, fetchWeb) => {
	let worker = null;
	/** Messages of a worker that was stopped are not used. */
	let generation = 0;
	let timer = null;
	let code = "";
	let seed = 0;
	let inputs = [];
	let view = idleView;
	/** Output of the current replay. Replays repeat the output of the previous ones first. */
	let segmentChunks = [];
	let segmentOps = [];
	/** User actions that the worker did not finish yet. Pointer moves are dropped while it is busy. */
	let pending = 0;
	/** Answers to the dialogs of the run (before `mainloop()`), sent with each replay. */
	let runAnswers = [];
	/** The user action whose handler asks, with the answers so far; null when the run itself asks. */
	let asker = null;
	/** Answers of the web that the run got (`get_json`), sent with each replay and each user action. */
	let web = [];
	const publish = (next) => {
		view = next;
		onChange(view);
	};
	const clearTimer = () => {
		if (timer !== null) clearTimeout(timer);
		timer = null;
	};
	const kill = () => {
		clearTimer();
		worker?.terminate();
		worker = null;
		generation++;
	};
	const finish = (status) => {
		clearTimer();
		publish({
			...view,
			status
		});
	};
	const halt = (reason) => {
		kill();
		const closed = reason === StopReasons.User ? {
			scene: Option.none(),
			dialogs: []
		} : {};
		publish({
			...view,
			...closed,
			status: {
				_tag: "Stopped",
				reason
			}
		});
	};
	const armTimer = () => {
		clearTimer();
		timer = setTimeout(() => {
			halt(StopReasons.TimeLimit);
		}, TimeLimitMs);
	};
	const sceneAfter = (scenes) => {
		const last = scenes.at(-1);
		if (last === void 0) return view.scene;
		const update = decodeScene(last);
		switch (update._tag) {
			case "Scene": return Option.some(update.scene);
			case "Closed": return Option.none();
			case "Invalid": return view.scene;
		}
	};
	const imagesAfter = (images) => {
		if (images.length === 0) return view.images;
		const next = new Map(view.images);
		for (const json of images) Option.map(decodeImage(json), (image) => next.set(image.id, image));
		return next;
	};
	const downloadsAfter = (files) => files.length === 0 ? view.downloads : [...view.downloads.filter((d) => !files.some((f) => f.name === d.name)), ...files];
	const done = () => {
		pending = Math.max(0, pending - 1);
	};
	const onMessage = (message) => {
		switch (message._tag) {
			case "Started":
				armTimer();
				return publish({
					...view,
					status: { _tag: "Running" }
				});
			case "Handling": return armTimer();
			case "Progress": {
				segmentChunks = [...segmentChunks, ...message.chunks];
				segmentOps = [...segmentOps, ...message.ops];
				const dialogs = message.dialogs.flatMap((d) => Option.toArray(decodeDialog(d)));
				return publish({
					status: view.status,
					chunks: segmentChunks.length >= view.chunks.length ? segmentChunks : view.chunks,
					ops: segmentOps.length >= view.ops.length ? segmentOps : view.ops,
					scene: sceneAfter(message.scenes),
					dialogs: dialogs.length === 0 ? view.dialogs : [...view.dialogs, ...dialogs],
					images: imagesAfter(message.images ?? []),
					downloads: downloadsAfter(message.downloads ?? [])
				});
			}
			case "Asking":
				asker = message.event;
				if (asker !== null) done();
				return finish({
					_tag: "Asking",
					ask: Option.getOrElse(decodeAsk(message.dialog), () => brokenAsk)
				});
			case "Waiting":
				done();
				return finish({ _tag: "Window" });
			case "Finished":
				done();
				return finish({ _tag: "Finished" });
			case "NeedInput": return finish({ _tag: "WaitingInput" });
			case "NeedData":
				if (message.event !== null) done();
				return getData(message.url, message.event);
			case "Failed":
				done();
				return finish({
					_tag: "Failed",
					error: explainError(message.traceback, code)
				});
			case "OutputLimit": return halt(StopReasons.OutputLimit);
			case "LoadFailed": return halt(StopReasons.LoadFailed);
			case "Checked": return;
		}
	};
	const workerNow = () => {
		if (worker !== null) return worker;
		const own = generation;
		const created = createWorker((message) => {
			if (own === generation) onMessage(message);
		});
		worker = created;
		return created;
	};
	const segment = () => {
		segmentChunks = [];
		segmentOps = [];
		publish({
			...view,
			status: { _tag: "Loading" }
		});
		workerNow().post({
			_tag: "Run",
			code,
			inputs: [...inputs],
			seed,
			answers: [...runAnswers],
			files,
			web: [...web]
		});
	};
	/** The program waits for the data of `url`: the page gets it and runs the program (or its handler) again. */
	const getData = (url, event) => {
		clearTimer();
		const own = generation;
		(web.length >= 10 ? Promise.resolve(tooManyRequests(url)) : fetchWeb(url)).then((data) => {
			if (own !== generation) return;
			web = [...web, data];
			if (event === null) return segment();
			armTimer();
			postEvent({
				...event,
				web: [...web]
			});
		});
	};
	/** Files of the last answer: the engine writes them once. */
	let files = [];
	const postEvent = (request) => {
		if (worker === null) return;
		pending++;
		worker.post(request);
	};
	return {
		start: (source) => {
			if (isBusy(view.status) || view.status._tag === "Window" || view.status._tag === "Asking") kill();
			pending = 0;
			code = source;
			seed = Math.floor(Math.random() * MaxSeed);
			inputs = [];
			runAnswers = [];
			files = [];
			asker = null;
			web = [];
			view = idleView;
			segment();
		},
		provideInput: (value) => {
			if (view.status._tag !== "WaitingInput") return;
			inputs = [...inputs, value];
			files = [];
			segment();
		},
		send: (input, layout) => {
			if (view.status._tag !== "Window" || worker === null) return;
			if (input._tag === "Mouse" && input.kind === MouseKinds.Motion && pending > 0) return;
			postEvent({
				_tag: "Event",
				input,
				layout,
				answers: [],
				web: [...web]
			});
		},
		answer: (value, given = []) => {
			if (view.status._tag !== "Asking") return;
			const json = JSON.stringify(value ?? null);
			if (asker === null) {
				runAnswers = [...runAnswers, json];
				files = given;
				return segment();
			}
			const request = {
				...asker,
				answers: [...asker.answers ?? [], json],
				files: given,
				web: [...web]
			};
			publish({
				...view,
				status: { _tag: "Running" }
			});
			postEvent(request);
		},
		dismissDownload: (name) => {
			publish({
				...view,
				downloads: view.downloads.filter((d) => d.name !== name)
			});
		},
		closeDialog: () => {
			if (view.dialogs.length > 0) publish({
				...view,
				dialogs: view.dialogs.slice(1)
			});
		},
		stop: () => {
			if (isBusy(view.status) || view.status._tag === "Window" || view.status._tag === "Asking") return halt(StopReasons.User);
			if (view.status._tag === "WaitingInput") finish({
				_tag: "Stopped",
				reason: StopReasons.User
			});
		},
		dispose: kill
	};
};
/**
* The real worker for the browser. `create` starts the worker file of the page (see `startPythonWorker`), for example
* `() => new Worker(new URL("./python-worker.ts", import.meta.url), { type: "module" })`. Each call starts a new
* worker; the engine loads in it once.
*/
var browserWorker = (create) => (onMessage) => {
	const worker = create();
	worker.addEventListener("message", (event) => {
		onMessage(event.data);
	});
	worker.addEventListener("error", () => {
		onMessage({
			_tag: "LoadFailed",
			message: "worker error"
		});
	});
	return {
		post: (request) => {
			worker.postMessage(request);
		},
		terminate: () => {
			worker.terminate();
		}
	};
};
// src/core/web-fetch.ts
/**
* The page reads data from the web for `get_json` of a student program (`engine/web.ts`). Only GET, without
* cookies and without the referrer, only the hosts of `WebHosts`, at most `MaxWebBytes`, with a time limit.
* All problems become `Failed` with a Ukrainian reason: the program gets it as `OSError`.
*/
/** How long the page waits for a service. */
var WebTimeoutMs = 1e4;
var failed = (url, reason) => ({
	_tag: "Failed",
	url,
	reason
});
var read = async (url, signal) => {
	const response = await fetch(url, {
		method: "GET",
		credentials: "omit",
		referrerPolicy: "no-referrer",
		redirect: "error",
		signal
	});
	if (!response.ok) return failed(url, `Сайт відповів помилкою ${response.status}. Перевір адресу.`);
	const body = await response.text();
	if (body.length > 1e6) return failed(url, "Сайт дав забагато даних. Попроси менше: менше днів або менше значень.");
	return {
		_tag: "Body",
		url,
		body
	};
};
var fetchWebData = async (url) => {
	const problem = webUrlProblem(url);
	if (problem !== "") return failed(url, problem);
	const controller = new AbortController();
	const timer = setTimeout(() => {
		controller.abort();
	}, WebTimeoutMs);
	try {
		return await read(url, controller.signal);
	} catch {
		return failed(url, "Не вдалося отримати дані з сайту. Перевір інтернет і спробуй ще раз.");
	} finally {
		clearTimeout(timer);
	}
};
export { scopeAt as C, analyze as S, visibleStarImports as T, moduleMembers as _, createRunSession as a, typer as b, checkCode as c, builtinDocs as d, builtinNames as f, listMethods as g, keywordSnippets as h, browserWorker as i, CheckSeverities as l, dictMethods as m, fetchWebData as n, idleView as o, classMembers as p, StopReasons as r, plainPunctuation as s, WebTimeoutMs as t, TypeKinds as u, plainKeywords as v, visibleBindings as w, BindingKinds as x, strMethods as y };
