import { C as runTrial, D as TurnEnds, E as wordsOf, O as workerDriver, S as normalizeOutput, T as verdictMessage, _ as answerIsRight, a as topics, b as missingWords, c as allSteps, d as emptyProgress, f as isStepDone, g as taskSteps, h as missionScore, i as topicLabel, l as checkMission, m as markSolved, n as notTaught, o as trackedWords, p as makeReport, r as topicById, s as unknownWords, t as featuresOf, u as currentStep, v as checkProgram, w as showsValue, x as normalizeAnswer, y as linesOf } from "./curriculum-LpTFiCxA.js";
// src/quests/types.ts
/**
* Missions of the Python tasks: a story told by steps. A lesson explains new words of Python, a program step asks
* for a program that the trainer runs on trials, an answer step asks for a value that the student finds with a
* program. In all texts, words in `backticks` are Python code.
*/
/** Who speaks a story line: the robot Біт (chat bubbles), the narrator or the captain of the station. */
var Speakers = {
	Robot: "robot",
	Narrator: "narrator",
	Captain: "captain"
};
// src/quests/missions/window-kit.ts
/** Small builders for the steps of the missions with windows. */
var type = (field, text) => ({
	_tag: "Type",
	field,
	text
});
var click = (button) => ({
	_tag: "Click",
	button
});
var pick = (text) => ({
	_tag: "Pick",
	text
});
var shows = (text) => ({
	_tag: "Shows",
	text
});
var trial$4 = (label, actions, expect, why) => ({
	_tag: "Window",
	label,
	actions,
	expect,
	why
});
var program$4 = (s) => ({
	kind: "program",
	...s
});
/** Clicks on the buttons of the keys, one by one: "12+3=" is 1, 2, +, 3, =. */
var keys = (text) => [...text].map(click);
// src/quests/missions/cafe.ts
/**
* Mission «Кафе «Орбіта»», after the calculators: the student makes the order window of the café of the station.
* Radio buttons for one choice, check boxes for many, `IntVar` and `BooleanVar`, and loops that count in the
* function of a button. It fits the topics of grade 8 about check boxes, radio buttons and loops (paragraphs 17–19).
*/
var SIZE = `from tkinter import *

root = Tk()
root.title("Кафе Орбіта")
size = IntVar()
size.set(100)
Radiobutton(root, text="Мала", variable=size, value=100).pack()
Radiobutton(root, text="Середня", variable=size, value=150).pack()
Radiobutton(root, text="Велика", variable=size, value=200).pack()
price = Label(root, text="")

def order():
    price["text"] = f"Ціна: {size.get()} грн"

Button(root, text="Замовити", command=order).pack()
price.pack()
root.mainloop()
`;
var TOPPINGS = `from tkinter import *

root = Tk()
root.title("Кафе Орбіта")
cheese = IntVar()
mushrooms = IntVar()
Checkbutton(root, text="Сир", variable=cheese).pack()
Checkbutton(root, text="Гриби", variable=mushrooms).pack()
total = Label(root, text="")

def count():
    price = 100
    if cheese.get() == 1:
        price = price + 20
    if mushrooms.get() == 1:
        price = price + 30
    total["text"] = f"Разом: {price} грн"

Button(root, text="Порахувати", command=count).pack()
total.pack()
root.mainloop()
`;
var DELIVERY = `from tkinter import *

root = Tk()
root.title("Кафе Орбіта")
amount = Entry(root)
amount.pack()
delivery = BooleanVar()
Checkbutton(root, text="Доставка", variable=delivery).pack()
total = Label(root, text="")

def count():
    price = int(amount.get())
    if delivery.get() and price < 300:
        price = price + 50
    total["text"] = f"До сплати: {price} грн"

Button(root, text="Разом", command=count).pack()
total.pack()
root.mainloop()
`;
var PIGGY = `from tkinter import *

root = Tk()
root.title("Скарбничка")
days = Entry(root)
days.pack()
result = Label(root, text="")

def count():
    n = int(days.get())
    money = 0
    for day in range(1, n + 1):
        money = money + 5 * day
    result["text"] = f"Зібрано: {money} грн"

Button(root, text="Порахувати", command=count).pack()
result.pack()
root.mainloop()
`;
var ROCKET = `from tkinter import *

root = Tk()
root.title("Ракета")
goal = Entry(root)
goal.pack()
result = Label(root, text="")

def count():
    target = int(goal.get())
    height = 0
    second = 0
    while height < target:
        second = second + 1
        height = height + 10 * second
    result["text"] = f"Секунд: {second}"

Button(root, text="Старт", command=count).pack()
result.pack()
root.mainloop()
`;
var size = program$4({
	id: "pizza-size",
	title: "Розмір піци",
	story: [{
		speaker: "captain",
		text: "На станції відкрили кафе «Орбіта». Космонавти хочуть замовляти піцу через вікно на екрані."
	}, {
		speaker: "robot",
		text: "Розмір піци буває лише один: мала, середня або велика. Для такого вибору є перемикачі `Radiobutton`."
	}],
	task: "Зроби три перемикачі: `Мала` (100 грн), `Середня` (150 грн), `Велика` (200 грн). Спочатку вибрано `Мала`. Кнопка `Замовити` показує в написі ціну вибраної піци.",
	solution: SIZE,
	starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Кафе Орбіта\")\nsize = IntVar()\n\nroot.mainloop()\n",
	trials: [
		trial$4("Нічого не вибрали", [click("Замовити")], [shows("100")], "Спочатку має бути вибрано `Мала`: задай `size.set(100)`."),
		trial$4("Середня", [pick("Середня"), click("Замовити")], [shows("150")], "Після вибору `Середня` ціна — 150. Задай перемикачу `value=150` і спільну змінну `variable=size`."),
		trial$4("Велика", [pick("Велика"), click("Замовити")], [shows("200")], "Після вибору `Велика` ціна — 200. Ціну бери з `size.get()`.")
	],
	mustUse: ["Radiobutton", "IntVar"],
	hints: [
		"Перемикач: `Radiobutton(root, text=\"Мала\", variable=size, value=100).pack()`. У всіх трьох — та сама `size`.",
		"Початковий вибір: `size.set(100)`.",
		"У функції кнопки: `price[\"text\"] = f\"Ціна: {size.get()} грн\"`."
	],
	clue: "Кафе приймає замовлення на піцу."
});
var toppings = program$4({
	id: "toppings",
	title: "Начинки",
	story: [{
		speaker: "robot",
		text: "До піци можна додати сир і гриби. Можна одне, обидва або нічого. Такий вибір роблять прапорці `Checkbutton`."
	}],
	task: "Піца коштує 100 грн. Зроби прапорці `Сир` (+20 грн) і `Гриби` (+30 грн). Кнопка `Порахувати` показує в написі ціну піци з вибраними начинками.",
	solution: TOPPINGS,
	starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Кафе Орбіта\")\ncheese = IntVar()\n\nroot.mainloop()\n",
	trials: [
		trial$4("Без начинок", [click("Порахувати")], [shows("100")], "Без начинок піца коштує 100 грн."),
		trial$4("Сир", [pick("Сир"), click("Порахувати")], [shows("120")], "З сиром: 100 + 20 = 120. Коли прапорець вибрано, його змінна дорівнює 1."),
		trial$4("Сир і гриби", [
			pick("Сир"),
			pick("Гриби"),
			click("Порахувати")
		], [shows("150")], "З сиром і грибами: 100 + 20 + 30 = 150. Кожен прапорець перевір окремим `if`.")
	],
	mustUse: ["Checkbutton", "IntVar"],
	hints: [
		"Прапорець: `Checkbutton(root, text=\"Сир\", variable=cheese).pack()`. Для грибів — своя змінна `mushrooms = IntVar()`.",
		"У функції почни з `price = 100`, а тоді: `if cheese.get() == 1: price = price + 20`.",
		"Так само для грибів, і в кінці — `total[\"text\"] = f\"Разом: {price} грн\"`."
	],
	clue: "До піци тепер можна додати начинки."
});
var delivery = program$4({
	id: "delivery",
	title: "Доставка",
	story: [{
		speaker: "robot",
		text: "Піцу можна доставити в каюту. Доставка коштує 50 грн, але для замовлень від 300 грн вона безкоштовна."
	}, {
		speaker: "robot",
		text: "Коли прапорець означає «так» або «ні», зручно взяти `BooleanVar`: його `get()` дає `True` або `False`."
	}],
	task: "Зроби поле для суми замовлення, прапорець `Доставка` і кнопку `Разом`. Кнопка показує суму до сплати: з доставкою додай 50 грн, якщо сума менша за 300.",
	solution: DELIVERY,
	starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Кафе Орбіта\")\namount = Entry(root)\namount.pack()\n\nroot.mainloop()\n",
	trials: [
		trial$4("200 грн без доставки", [type(1, "200"), click("Разом")], [shows("200")], "Без доставки сума не змінюється."),
		trial$4("200 грн з доставкою", [
			type(1, "200"),
			pick("Доставка"),
			click("Разом")
		], [shows("250")], "З доставкою: 200 + 50 = 250."),
		trial$4("300 грн з доставкою", [
			type(1, "300"),
			pick("Доставка"),
			click("Разом")
		], [shows("300")], "Від 300 грн доставка безкоштовна: умова — `price < 300`.")
	],
	mustUse: ["Checkbutton", "BooleanVar"],
	hints: [
		"Змінна прапорця: `delivery = BooleanVar()`, а прапорець — `Checkbutton(root, text=\"Доставка\", variable=delivery).pack()`.",
		"У функції: `price = int(amount.get())`.",
		"Умова: `if delivery.get() and price < 300:` — тоді додай 50."
	],
	clue: "Піца долітає до кожної каюти."
});
var piggy = program$4({
	id: "piggy-bank",
	title: "Скарбничка",
	story: [{
		speaker: "robot",
		text: "Кухар збирає на нову піч: першого дня кладе 5 грн, другого 10, третього 15, і так щодня на 5 більше."
	}],
	task: "Зроби поле для кількості днів і кнопку `Порахувати`. Кнопка показує, скільки гривень зібрано за ці дні.",
	solution: PIGGY,
	starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Скарбничка\")\ndays = Entry(root)\ndays.pack()\n\nroot.mainloop()\n",
	trials: [
		trial$4("1 день", [type(1, "1"), click("Порахувати")], [shows("5")], "За один день — 5 грн."),
		trial$4("4 дні", [type(1, "4"), click("Порахувати")], [shows("50")], "За 4 дні: 5 + 10 + 15 + 20 = 50. Додавай гроші кожного дня в циклі `for`."),
		trial$4("10 днів", [type(1, "10"), click("Порахувати")], [shows("275")], "За 10 днів: 5 + 10 + … + 50 = 275.")
	],
	mustUse: ["for"],
	hints: [
		"У функції кнопки: `n = int(days.get())` і `money = 0`.",
		"`for day in range(1, n + 1):` — дні від 1 до `n`. Кожного дня: `money = money + 5 * day`.",
		"Після циклу покажи `money` у написі."
	],
	clue: "Кухар знає, коли купить нову піч."
});
var rocket = program$4({
	id: "rocket-climb",
	title: "Злет ракети",
	story: [{
		speaker: "captain",
		text: "Вантажна ракета везе продукти для кафе. Першої секунди вона піднімається на 10 м, другої на 20, третьої на 30 — щосекунди на 10 м більше."
	}, {
		speaker: "robot",
		text: "Скільки секунд треба, щоб піднятися на задану висоту? Наперед невідомо, тож потрібен `while`."
	}],
	task: "Зроби поле для висоти і кнопку `Старт`. Кнопка показує, за скільки секунд ракета досягне цієї висоти або підніметься вище.",
	solution: ROCKET,
	starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Ракета\")\ngoal = Entry(root)\ngoal.pack()\n\nroot.mainloop()\n",
	trials: [
		trial$4("Висота 5", [type(1, "5"), click("Старт")], [shows("1")], "За першу секунду ракета вже на 10 м, а це більше за 5."),
		trial$4("Висота 100", [type(1, "100"), click("Старт")], [shows("4")], "10 + 20 + 30 + 40 = 100: рівно 4 секунди. Умова циклу — `height < target`."),
		trial$4("Висота 101", [type(1, "101"), click("Старт")], [shows("5")], "Після 4 секунд ракета на 100 м, а треба 101, тож потрібна ще одна секунда.")
	],
	mustUse: ["while"],
	hints: [
		"Почни з `height = 0` і `second = 0`.",
		"`while height < target:` — у тілі збільш `second` на 1 і додай до висоти `10 * second`.",
		"Після циклу покажи `second` у написі."
	],
	clue: "Продукти для кафе вже на орбіті."
});
var cafe = {
	id: "cafe",
	title: "Кафе «Орбіта»",
	summary: "На станції відкрилося кафе, і йому потрібна програма замовлень: розмір піци, начинки, доставка, скарбничка кухаря й злет вантажної ракети. Тут ти навчишся перемикачів, прапорців і циклів у віконних програмах.",
	file: "кафе.py",
	chapters: [{
		id: "choices",
		fits: ["8-17", "8-16"],
		title: "Вибір у вікні",
		topics: "Radiobutton, Checkbutton, IntVar, BooleanVar",
		steps: [
			{
				kind: "lesson",
				id: "radio-lesson",
				title: "Перемикачі",
				story: [{
					speaker: "robot",
					text: "Перемикач — це кружечок біля напису. З кількох перемикачів однієї групи вибраний завжди лише один."
				}],
				explain: [
					"`IntVar()` — змінна вікна для цілого числа. `size.get()` дає її значення, а `size.set(100)` задає його.",
					"`Radiobutton(root, text=\"Мала\", variable=size, value=100)` — перемикач. Коли його вибирають, змінна `size` стає 100.",
					"Перемикачі з тією самою змінною — одна група: вибрати можна лише один. `size.set(100)` вибирає перемикач зі значенням 100 одразу."
				],
				syntax: "v = IntVar()\nv.set(1)\nRadiobutton(root, text=\"…\", variable=v, value=1).pack()",
				notes: [
					{
						code: "size = IntVar()",
						text: "Змінна для перемикачів"
					},
					{
						code: "size.set(100)",
						text: "Вибрати перемикач зі значенням 100"
					},
					{
						code: "size.get()",
						text: "Значення вибраного перемикача"
					}
				],
				teaches: [
					"IntVar",
					"Radiobutton",
					".set"
				],
				example: "from tkinter import *\n\nroot = Tk()\ndrink = IntVar()\ndrink.set(1)\nRadiobutton(root, text=\"Чай\", variable=drink, value=1).pack()\nRadiobutton(root, text=\"Сік\", variable=drink, value=2).pack()\nchoice = Label(root, text=\"\")\nchoice.pack()\n\ndef show():\n    choice[\"text\"] = f\"Вибрано: {drink.get()}\"\n\nButton(root, text=\"Показати\", command=show).pack()\nroot.mainloop()\n"
			},
			size,
			{
				kind: "lesson",
				id: "checkbox-lesson",
				title: "Прапорці",
				story: [{
					speaker: "robot",
					text: "Прапорець — квадратик із галочкою. Кожен прапорець вмикають і вимикають окремо."
				}],
				explain: [
					"`Checkbutton(root, text=\"Сир\", variable=cheese)` — прапорець. Коли галочку ставлять, `cheese` стає 1, коли знімають — 0.",
					"У кожного прапорця своя змінна: так програма знає, що саме вибрано.",
					"`BooleanVar()` — змінна для «так» або «ні». З нею `delivery.get()` дає `True` чи `False`, і її можна одразу писати в `if`."
				],
				syntax: "v = IntVar()\nCheckbutton(root, text=\"…\", variable=v).pack()\nif v.get() == 1:\n    …",
				notes: [
					{
						code: "cheese = IntVar()",
						text: "1 — галочка є, 0 — немає"
					},
					{
						code: "fast = BooleanVar()",
						text: "`True` — галочка є, `False` — немає"
					},
					{
						code: "if fast.get():",
						text: "Якщо галочку поставили"
					}
				],
				teaches: ["Checkbutton", "BooleanVar"],
				example: "from tkinter import *\n\nroot = Tk()\nsugar = BooleanVar()\nCheckbutton(root, text=\"З цукром\", variable=sugar).pack()\nanswer = Label(root, text=\"\")\nanswer.pack()\n\ndef show():\n    if sugar.get():\n        answer[\"text\"] = \"Чай з цукром\"\n    else:\n        answer[\"text\"] = \"Чай без цукру\"\n\nButton(root, text=\"Готово\", command=show).pack()\nroot.mainloop()\n"
			},
			toppings,
			delivery
		]
	}, {
		id: "window-loops",
		fits: ["8-18", "8-19"],
		title: "Цикли у вікні",
		topics: "for і while у функції кнопки",
		steps: [
			{
				kind: "lesson",
				id: "window-loop-lesson",
				title: "Цикл у функції кнопки",
				story: [{
					speaker: "robot",
					text: "Цикли `for` і `while` працюють і у віконних програмах: їх пишемо у функції кнопки."
				}],
				explain: [
					"Функція кнопки бере дані з поля, рахує в циклі й показує результат у написі.",
					"`range(1, n + 1)` дає числа від 1 до `n`: другий аргумент у `range` не входить.",
					"Якщо невідомо, скільки буде повторів, бери `while` з умовою."
				],
				syntax: "def count():\n    n = int(field.get())\n    for i in range(1, n + 1):\n        …\n    label[\"text\"] = …",
				notes: [{
					code: "range(1, 5)",
					text: "1, 2, 3, 4"
				}, {
					code: "range(1, n + 1)",
					text: "Від 1 до `n`"
				}],
				teaches: [],
				example: "from tkinter import *\n\nroot = Tk()\nfield = Entry(root)\nfield.pack()\nresult = Label(root, text=\"\")\nresult.pack()\n\ndef count():\n    n = int(field.get())\n    total = 0\n    for i in range(1, n + 1):\n        total = total + i\n    result[\"text\"] = f\"1 + … + {n} = {total}\"\n\nButton(root, text=\"Порахувати\", command=count).pack()\nroot.mainloop()\n"
			},
			piggy,
			rocket
		]
	}],
	ending: [{
		speaker: "captain",
		text: "Кафе «Орбіта» працює без черг. Космонавти задоволені!"
	}, {
		speaker: "robot",
		text: "Ти вмієш робити перемикачі, прапорці й цикли у вікнах. Наступна місія — «Бібліотека даних»: списки, рядки й модулі."
	}]
};
// src/quests/missions/calculator.ts
/**
* Mission «Свій калькулятор»: the student makes a calculator with windows from nothing, step by step: a window
* with a label, a field and a button, four operations, and protection from mistakes with `if`. The trials type
* into the fields and click the buttons of the student's window, then read what the window shows. It fits the
* topics of grade 8 about buttons, labels and fields (paragraphs 12–16).
*/
var WINDOW = `from tkinter import *

root = Tk()
root.title("Калькулятор")
Label(root, text="Мій калькулятор").pack()
root.mainloop()
`;
var DOUBLE = `from tkinter import *

root = Tk()
root.title("Калькулятор")
entry = Entry(root)
entry.pack()

def double():
    n = int(entry.get())
    result["text"] = n * 2

Button(root, text="x2", command=double).pack()
result = Label(root, text="")
result.pack()
root.mainloop()
`;
var SUM = `from tkinter import *

root = Tk()
root.title("Калькулятор")
a = Entry(root)
a.pack()
b = Entry(root)
b.pack()

def add():
    result["text"] = int(a.get()) + int(b.get())

Button(root, text="+", command=add).pack()
result = Label(root, text="")
result.pack()
root.mainloop()
`;
var FOUR = `from tkinter import *

root = Tk()
root.title("Калькулятор")
a = Entry(root)
a.pack()
b = Entry(root)
b.pack()
result = Label(root, text="")

def add():
    result["text"] = int(a.get()) + int(b.get())

def sub():
    result["text"] = int(a.get()) - int(b.get())

def mul():
    result["text"] = int(a.get()) * int(b.get())

def div():
    result["text"] = int(a.get()) / int(b.get())

Button(root, text="+", command=add).pack()
Button(root, text="-", command=sub).pack()
Button(root, text="*", command=mul).pack()
Button(root, text="/", command=div).pack()
result.pack()
root.mainloop()
`;
var SAFE$1 = `from tkinter import *

root = Tk()
root.title("Калькулятор")
a = Entry(root)
a.pack()
b = Entry(root)
b.pack()
result = Label(root, text="")

def empty():
    return a.get() == "" or b.get() == ""

def add():
    if empty():
        result["text"] = "Введи число"
    else:
        result["text"] = float(a.get()) + float(b.get())

def sub():
    if empty():
        result["text"] = "Введи число"
    else:
        result["text"] = float(a.get()) - float(b.get())

def mul():
    if empty():
        result["text"] = "Введи число"
    else:
        result["text"] = float(a.get()) * float(b.get())

def div():
    if empty():
        result["text"] = "Введи число"
    elif float(b.get()) == 0:
        result["text"] = "На нуль ділити не можна"
    else:
        result["text"] = float(a.get()) / float(b.get())

Button(root, text="+", command=add).pack()
Button(root, text="-", command=sub).pack()
Button(root, text="*", command=mul).pack()
Button(root, text="/", command=div).pack()
result.pack()
root.mainloop()
`;
var window = program$4({
	id: "window",
	title: "Перше вікно",
	story: [{
		speaker: "robot",
		text: "Справжні програми мають вікна з кнопками. Почнемо з порожнього вікна з написом."
	}],
	task: "Створи вікно із заголовком `Калькулятор` і написом (`Label`) `Мій калькулятор`.",
	solution: WINDOW,
	starter: "from tkinter import *\n\nroot = Tk()\n",
	trials: [trial$4("Вікно відкривається", [], [{
		_tag: "Title",
		text: "Калькулятор"
	}, {
		_tag: "Widget",
		kind: "Label",
		text: "Мій калькулятор"
	}], "У вікні має бути напис `Label` з текстом «Мій калькулятор». Не забудь `.pack()`, щоб напис з'явився.")],
	mustUse: [
		"Tk",
		"Label",
		"mainloop"
	],
	hints: [
		"Заголовок вікна задає `root.title(\"Калькулятор\")`.",
		"Напис: `Label(root, text=\"Мій калькулятор\").pack()`.",
		"Останній рядок програми — `root.mainloop()`: він тримає вікно відкритим."
	],
	clue: "Вікно калькулятора відкривається."
});
var double = program$4({
	id: "double",
	title: "Кнопка «x2»",
	story: [{
		speaker: "robot",
		text: "Тепер навчимо вікно рахувати. Почнемо з однієї дії: подвоїти число."
	}],
	task: "Зроби вікно з полем введення (`Entry`), кнопкою `x2` і написом (`Label`). Коли натискають `x2`, напис показує число з поля, помножене на 2.",
	solution: DOUBLE,
	starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Калькулятор\")\n\nroot.mainloop()\n",
	trials: [
		trial$4("21 × 2", [type(1, "21"), click("x2")], [shows("42")], "Після натискання `x2` напис має показати подвоєне число."),
		trial$4("−5 × 2", [type(1, "-5"), click("x2")], [shows("-10")], "Від'ємні числа теж подвоюються: −5 × 2 = −10."),
		trial$4("7 × 2", [type(1, "7"), click("x2")], [shows("14")], "Перетвори текст поля на число: `int(entry.get())`, інакше «7» × 2 дасть «77».")
	],
	mustUse: [
		"Entry",
		"Button",
		"def"
	],
	hints: [
		"Спершу створи поле `entry = Entry(root)` і напис `result = Label(root, text=\"\")`, і для кожного викличи `.pack()`.",
		"Напиши функцію `def double():`, яка бере число `int(entry.get())` і змінює напис: `result[\"text\"] = n * 2`.",
		"Кнопка викликає функцію без дужок: `Button(root, text=\"x2\", command=double).pack()`."
	],
	clue: "Калькулятор уміє подвоювати."
});
var sum = program$4({
	id: "sum",
	title: "Додавання",
	story: [{
		speaker: "robot",
		text: "Справжній калькулятор працює з двома числами. Додай друге поле."
	}],
	task: "Зроби вікно з двома полями (`Entry`), кнопкою `+` і написом. Кнопка `+` показує в написі суму двох чисел.",
	solution: SUM,
	starter: "",
	trials: [
		trial$4("2 + 3", [
			type(1, "2"),
			type(2, "3"),
			click("+")
		], [shows("5")], "Після `+` напис має показати суму двох чисел."),
		trial$4("10 + (−4)", [
			type(1, "10"),
			type(2, "-4"),
			click("+")
		], [shows("6")], "Сума неправильна. Перетвори обидва поля на числа: `int(a.get()) + int(b.get())`."),
		trial$4("40 + 2", [
			type(1, "40"),
			type(2, "2"),
			click("+")
		], [shows("42")], "Якщо видно «402», то числа склеїлися як текст. Перетвори їх через `int()`.")
	],
	mustUse: ["Entry", "Button"],
	hints: ["Два поля: `a = Entry(root)` і `b = Entry(root)`, кожне з `.pack()`.", "У функції кнопки: `result[\"text\"] = int(a.get()) + int(b.get())`."],
	clue: "Калькулятор додає два числа."
});
var four = program$4({
	id: "four",
	title: "Чотири дії",
	story: [{
		speaker: "robot",
		text: "Додай кнопки `-`, `*` і `/`. Для кожної кнопки — своя функція."
	}],
	task: "Зроби калькулятор із двома полями, кнопками `+`, `-`, `*`, `/` і написом для результату.",
	solution: FOUR,
	starter: "",
	trials: [
		trial$4("6 + 3", [
			type(1, "6"),
			type(2, "3"),
			click("+")
		], [shows("9")], "Кнопка `+` має показати суму."),
		trial$4("6 − 8", [
			type(1, "6"),
			type(2, "8"),
			click("-")
		], [shows("-2")], "Кнопка `-` має показати різницю: перше число мінус друге."),
		trial$4("6 × 7", [
			type(1, "6"),
			type(2, "7"),
			click("*")
		], [shows("42")], "Кнопка `*` має показати добуток."),
		trial$4("7 ÷ 2", [
			type(1, "7"),
			type(2, "2"),
			click("/")
		], [shows("3.5")], "Кнопка `/` має показати частку: 7 / 2 = 3.5. Ділення націло `//` тут не підходить.")
	],
	mustUse: ["def"],
	hints: ["Напиши чотири функції: `add`, `sub`, `mul`, `div`. Вони відрізняються лише знаком дії.", "Для кожної кнопки: `Button(root, text=\"-\", command=sub).pack()`."],
	clue: "Калькулятор знає всі чотири дії."
});
var safe = program$4({
	id: "safe",
	title: "Захист від помилок",
	story: [{
		speaker: "robot",
		text: "Спробуй поділити на 0 або натиснути кнопку з порожнім полем: програма зламається з помилкою. Справжній калькулятор так не робить."
	}],
	task: "Зроби калькулятор із чотирма діями, який працює з дробами (`2.5`). Якщо якесь поле порожнє, напис показує `Введи число`. Якщо ділять на 0 — `На нуль ділити не можна`.",
	solution: SAFE$1,
	starter: FOUR,
	trials: [
		trial$4("2.5 + 1.25", [
			type(1, "2.5"),
			type(2, "1.25"),
			click("+")
		], [shows("3.75")], "Калькулятор має працювати з дробами. Замість `int()` використай `float()`."),
		trial$4("Ділення на 0", [
			type(1, "5"),
			type(2, "0"),
			click("/")
		], [shows("На нуль ділити не можна")], "Перед діленням перевір, чи друге число не 0."),
		trial$4("Порожнє поле", [type(2, "3"), click("+")], [shows("Введи число")], "Перше поле порожнє. Перевір поля до обчислення: `if a.get() == \"\" or b.get() == \"\":`."),
		trial$4("9 × 0.5", [
			type(1, "9"),
			type(2, "0.5"),
			click("*")
		], [shows("4.5")], "Множення має працювати і з дробами.")
	],
	mustUse: ["if", "float"],
	hints: [
		"`float(\"2.5\")` дає число 2.5. Заміни всі `int()` на `float()`.",
		"Порожнє поле дає порожній рядок: `a.get() == \"\"`. Поєднай перевірки двох полів через `or`.",
		"У функції ділення: `if` порожнє поле, `elif float(b.get()) == 0:`, `else:` поділити."
	],
	clue: "Калькулятор не боїться помилок."
});
var calculator = {
	id: "calculator",
	title: "Свій калькулятор",
	summary: "Зроби з нуля справжній калькулятор у вікні: поле, кнопки, чотири дії й захист від помилок. Усе на Python і tkinter.",
	file: "калькулятор.py",
	chapters: [
		{
			id: "first-window",
			fits: ["7-11", "8-13"],
			title: "Перше вікно",
			topics: "Tk, Label, pack, mainloop",
			steps: [{
				kind: "lesson",
				id: "window-lesson",
				title: "Вікно програми",
				story: [{
					speaker: "robot",
					text: "Пригадаймо, як зробити вікно з написом."
				}],
				explain: [
					"`from tkinter import *` підключає модуль. `root = Tk()` створює головне вікно, а `root.title(\"…\")` дає йому заголовок.",
					"`Label(root, text=\"…\")` створює напис у вікні. Щоб він з'явився, його треба розмістити: `.pack()` ставить елементи один під одним.",
					"Останній рядок — `root.mainloop()`: вікно чекає дій людини, доки його не закриють."
				],
				syntax: "from tkinter import *\nroot = Tk()\nLabel(root, text=\"напис\").pack()\nroot.mainloop()",
				notes: [
					{
						code: "root = Tk()",
						text: "Створює вікно."
					},
					{
						code: "root.title(\"Привіт\")",
						text: "Заголовок вікна."
					},
					{
						code: "Label(root, text=\"Привіт\").pack()",
						text: "Напис у вікні."
					},
					{
						code: "root.mainloop()",
						text: "Тримає вікно відкритим."
					}
				],
				example: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Привіт\")\nLabel(root, text=\"Моє перше вікно\", font=(\"Arial\", 16)).pack()\nroot.mainloop()\n",
				teaches: ["Label"]
			}, window]
		},
		{
			id: "button",
			fits: ["8-12", "8-14"],
			title: "Поле і кнопка",
			topics: "Entry, Button, def, command",
			steps: [{
				kind: "lesson",
				id: "button-lesson",
				title: "Поле, кнопка й функція",
				story: [{
					speaker: "robot",
					text: "Кнопка викликає функцію. А функція може прочитати поле й змінити напис."
				}],
				explain: [
					"`Entry(root)` — поле для введення. `entry.get()` повертає текст із поля (рядок!), тому для чисел потрібен `int()`.",
					"`def назва():` створює функцію: рядки з відступом виконуються, коли її викликають.",
					"`Button(root, text=\"OK\", command=назва)` — кнопка, яка викликає функцію. Назву функції пиши без дужок.",
					"`напис[\"text\"] = …` змінює текст напису."
				],
				syntax: "def дія():\n    n = int(entry.get())\n    напис[\"text\"] = n\n\nButton(root, text=\"OK\", command=дія).pack()",
				notes: [
					{
						code: "entry = Entry(root)",
						text: "Поле для введення."
					},
					{
						code: "entry.get()",
						text: "Текст із поля."
					},
					{
						code: "command=hello",
						text: "Кнопка викличе функцію `hello`."
					},
					{
						code: "label[\"text\"] = \"Так\"",
						text: "Новий текст напису."
					}
				],
				example: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Привітання\")\nentry = Entry(root)\nentry.pack()\n\ndef hello():\n    label[\"text\"] = \"Привіт, \" + entry.get() + \"!\"\n\nButton(root, text=\"Привітатися\", command=hello).pack()\nlabel = Label(root, text=\"\")\nlabel.pack()\nroot.mainloop()\n",
				teaches: [
					"Entry",
					"Button",
					".get"
				]
			}, double]
		},
		{
			id: "operations",
			fits: ["8-14"],
			title: "Чотири дії",
			topics: "два поля, кілька функцій",
			steps: [sum, four]
		},
		{
			id: "errors",
			fits: ["8-15", "8-16"],
			title: "Захист від помилок",
			topics: "float, if, elif, or",
			steps: [{
				kind: "lesson",
				id: "check-lesson",
				title: "Перевіряємо дані",
				story: [{
					speaker: "robot",
					text: "Люди натискають кнопки як завгодно. Хороша програма спершу перевіряє дані."
				}],
				explain: [
					"`float(\"2.5\")` перетворює текст на дробове число, а `int()` уміє лише цілі.",
					"Порожнє поле дає порожній рядок: умова `a.get() == \"\"` правдива, коли в полі нічого немає.",
					"`or` поєднує умови: `a.get() == \"\" or b.get() == \"\"` правдива, якщо порожнє хоча б одне поле.",
					"Ділення на 0 теж краще перевірити заздалегідь: `elif float(b.get()) == 0:`."
				],
				syntax: "if умова1:\n    дії\nelif умова2:\n    дії\nelse:\n    дії",
				notes: [
					{
						code: "float(\"2.5\")",
						text: "`2.5`"
					},
					{
						code: "a.get() == \"\"",
						text: "Поле порожнє."
					},
					{
						code: "x == \"\" or y == \"\"",
						text: "Порожнє хоча б одне."
					}
				],
				example: "from tkinter import *\n\nroot = Tk()\nentry = Entry(root)\nentry.pack()\n\ndef half():\n    if entry.get() == \"\":\n        label[\"text\"] = \"Поле порожнє\"\n    else:\n        label[\"text\"] = float(entry.get()) / 2\n\nButton(root, text=\"Половина\", command=half).pack()\nlabel = Label(root, text=\"\")\nlabel.pack()\nroot.mainloop()\n",
				teaches: ["float"]
			}, safe]
		}
	],
	ending: [{
		speaker: "robot",
		text: "Твій калькулятор готовий! У ньому все, як у справжнього: поля, чотири дії й захист від помилок."
	}, {
		speaker: "robot",
		text: "Хочеш калькулятор із кнопками-цифрами, як на телефоні? Наступна місія — «Калькулятор Pro»."
	}]
};
// src/quests/missions/calculator-pro.ts
/**
* Mission «Калькулятор Pro», after «Свій калькулятор»: a calculator that is not afraid of letters, and a keypad
* with digits. It teaches what the school topics do not have: `try`/`except`, `.grid()`, `lambda` and `eval`.
*/
var SAFE = `from tkinter import *

root = Tk()
root.title("Калькулятор")
a = Entry(root)
a.pack()
b = Entry(root)
b.pack()
result = Label(root, text="")

def calc(op):
    try:
        x = float(a.get())
        y = float(b.get())
    except ValueError:
        result["text"] = "Введи число"
        return
    if op == "+":
        result["text"] = x + y
    elif op == "-":
        result["text"] = x - y
    elif op == "*":
        result["text"] = x * y
    elif y == 0:
        result["text"] = "На нуль ділити не можна"
    else:
        result["text"] = x / y

def add():
    calc("+")

def sub():
    calc("-")

def mul():
    calc("*")

def div():
    calc("/")

Button(root, text="+", command=add).pack()
Button(root, text="-", command=sub).pack()
Button(root, text="*", command=mul).pack()
Button(root, text="/", command=div).pack()
result.pack()
root.mainloop()
`;
var KEYPAD = `from tkinter import *

root = Tk()
root.title("Калькулятор")
display = Entry(root, width=16, justify="right")
display.grid(row=0, column=0, columnspan=4)

def press(key):
    display.insert(END, key)

def clear():
    display.delete(0, END)

def equals():
    expression = display.get()
    display.delete(0, END)
    try:
        display.insert(END, eval(expression))
    except ZeroDivisionError:
        display.insert(END, "Помилка")

rows = ["789/", "456*", "123-", "C0=+"]
for r in range(4):
    for c in range(4):
        key = rows[r][c]
        if key == "C":
            command = clear
        elif key == "=":
            command = equals
        else:
            command = lambda k=key: press(k)
        Button(root, text=key, width=4, command=command).grid(row=r + 1, column=c)

root.mainloop()
`;
var letters = program$4({
	id: "letters",
	title: "Літери замість чисел",
	story: [{
		speaker: "robot",
		text: "Спробуй ввести в поле літери: `float(\"abc\")` зупинить програму з помилкою. Перевірити це умовою важко, а `try` ловить таку помилку."
	}],
	task: "Зроби калькулятор із чотирма діями, який працює з дробами (`2.5`). Якщо в полі не число, напис показує `Введи число`. Якщо ділять на 0 — `На нуль ділити не можна`.",
	solution: SAFE,
	starter: "",
	trials: [
		trial$4("2.5 + 1.25", [
			type(1, "2.5"),
			type(2, "1.25"),
			click("+")
		], [shows("3.75")], "Калькулятор має працювати з дробами. Замість `int()` використай `float()`."),
		trial$4("Ділення на 0", [
			type(1, "5"),
			type(2, "0"),
			click("/")
		], [shows("На нуль ділити не можна")], "Перед діленням перевір, чи друге число не 0."),
		trial$4("Літери в полі", [
			type(1, "abc"),
			type(2, "3"),
			click("+")
		], [shows("Введи число")], "Коли в полі не число, `float()` дає помилку `ValueError`. Злови її в `try`/`except`."),
		trial$4("9 × 0.5", [
			type(1, "9"),
			type(2, "0.5"),
			click("*")
		], [shows("4.5")], "Множення має працювати і з дробами.")
	],
	mustUse: ["try", "except"],
	hints: [
		"`float(\"2.5\")` дає число 2.5, а `float(\"abc\")` — помилку `ValueError`.",
		"Обгорни читання полів у `try:` … `except ValueError:` і там напиши `result[\"text\"] = \"Введи число\"`.",
		"Перед діленням: `if y == 0:` показати повідомлення, `else:` поділити."
	],
	clue: "Калькулятор не боїться навіть літер."
});
var keypad = program$4({
	id: "keypad",
	title: "Кнопки з цифрами",
	story: [{
		speaker: "robot",
		text: "Останній крок — справжній калькулятор: табло й кнопки з цифрами, як на телефоні."
	}],
	task: "Зроби калькулятор із табло (`Entry`) і кнопками `0`–`9`, `+`, `-`, `*`, `/`, `=` і `C`. Кнопки цифр і дій дописують свій символ на табло, `=` показує результат, `C` очищає табло. Ділення на 0 показує `Помилка`.",
	solution: KEYPAD,
	starter: "",
	trials: [
		trial$4("12 + 3 =", keys("12+3="), [shows("15")], "Натисни 1, 2, +, 3, =: табло має показати 15."),
		trial$4("9 × 8 =", keys("9*8="), [shows("72")], "Натисни 9, *, 8, =: табло має показати 72."),
		trial$4("Очищення", keys("7C4="), [shows("4")], "Після `C` табло має очиститися: 7, C, 4, = дає 4."),
		trial$4("Ділення на 0", keys("8/0="), [shows("Помилка")], "Ділення на 0 має показати `Помилка`, а не зупинити програму.")
	],
	mustUse: ["grid"],
	hints: [
		"Кнопки зручно розставити сіткою: `Button(...).grid(row=1, column=0)`.",
		"Кнопка дописує символ: `display.insert(END, \"7\")`. Щоб не писати 16 функцій, використай `lambda k=key: press(k)` у циклі.",
		"`eval(\"12+3\")` рахує вираз з рядка. А `display.delete(0, END)` очищає табло."
	],
	clue: "Калькулятор готовий!"
});
var calculatorPro = {
	id: "calculator-pro",
	title: "Калькулятор Pro",
	summary: "Продовження «Свого калькулятора»: калькулятор, що не боїться літер, і клавіатура з цифрами, як на телефоні. Тут ти навчишся `try`, `lambda`, `eval` і сітки `grid`.",
	file: "калькулятор_pro.py",
	chapters: [{
		id: "errors",
		fits: ["8-16"],
		title: "Ловимо помилки",
		topics: "try, except",
		steps: [{
			kind: "lesson",
			id: "try-lesson",
			title: "Ловимо помилки",
			story: [{
				speaker: "robot",
				text: "Люди вводять що завгодно. Хороша програма не ламається, а пояснює, що не так."
			}],
			explain: [
				"`float(\"2.5\")` перетворює текст на дробове число. Якщо в тексті не число, Python видає помилку `ValueError`.",
				"`try:` пробує виконати рядки з відступом. Якщо там сталася помилка, Python не зупиняється, а виконує рядки після `except ValueError:`.",
				"`try` і `except` не вчать у школі, але ними користуються в кожній справжній програмі.",
				"`return` у функції завершує її одразу: решта рядків не виконується."
			],
			syntax: "try:\n    x = float(a.get())\nexcept ValueError:\n    напис[\"text\"] = \"Введи число\"\n    return",
			notes: [
				{
					code: "float(\"2.5\")",
					text: "`2.5`"
				},
				{
					code: "float(\"abc\")",
					text: "Помилка `ValueError`."
				},
				{
					code: "except ValueError:",
					text: "Що робити, коли сталася така помилка."
				}
			],
			example: "text = input(\"Число: \")\ntry:\n    x = float(text)\n    print(\"Половина:\", x / 2)\nexcept ValueError:\n    print(\"Це не число\")\n",
			teaches: ["try", "except"]
		}, letters]
	}, {
		id: "keypad",
		fits: ["8-12", "8-14"],
		title: "Кнопки з цифрами",
		topics: "grid, lambda, eval",
		steps: [{
			kind: "lesson",
			id: "keypad-lesson",
			title: "Сітка кнопок",
			story: [{
				speaker: "robot",
				text: "Шістнадцять кнопок не пишуть по одній. Їх створює цикл, а розставляє сітка."
			}],
			explain: [
				"`.grid(row=1, column=2)` ставить елемент у рядок 1 і стовпець 2 сітки. `columnspan=4` розтягує його на 4 стовпці.",
				"`display.insert(END, \"7\")` дописує текст у кінець поля, а `display.delete(0, END)` очищає поле.",
				"`lambda k=key: press(k)` — коротка функція без назви. Так кожна кнопка циклу викликає `press` зі своєю цифрою.",
				"`eval(\"12+3\")` рахує вираз, записаний у рядку, і дає `15`.",
				"`[\"789/\", \"456*\"]` — список: кілька значень в одних квадратних дужках. `rows[0]` — перше значення, а `rows[0][1]` — друга літера першого рядка. `str(5)` перетворює число на текст `\"5\"`."
			],
			syntax: "for r in range(4):\n    for c in range(4):\n        Button(root, text=..., command=...).grid(row=r, column=c)",
			notes: [
				{
					code: "w.grid(row=0, column=1)",
					text: "Місце в сітці."
				},
				{
					code: "e.insert(END, \"5\")",
					text: "Дописати в кінець поля."
				},
				{
					code: "e.delete(0, END)",
					text: "Очистити поле."
				},
				{
					code: "eval(\"2*21\")",
					text: "`42`"
				}
			],
			example: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Сітка\")\ndisplay = Entry(root)\ndisplay.grid(row=0, column=0, columnspan=3)\n\ndef press(key):\n    display.insert(END, key)\n\nfor i in range(9):\n    key = str(i + 1)\n    Button(root, text=key, width=4, command=lambda k=key: press(k)).grid(row=i // 3 + 1, column=i % 3)\nroot.mainloop()\n",
			teaches: [
				".grid",
				"lambda",
				"eval",
				".insert",
				".delete",
				"END",
				"str",
				"<list>"
			]
		}, keypad]
	}],
	ending: [{
		speaker: "robot",
		text: "Твій калькулятор Pro готовий! У ньому все, як у справжнього: табло, клавіатура, чотири дії й захист від помилок."
	}, {
		speaker: "robot",
		text: "Спробуй додати свої кнопки: квадрат числа, корінь чи відсотки."
	}]
};
// src/quests/missions/data-library.ts
/**
* Mission «Бібліотека даних», the last of the course: the archive of the station keeps lists of numbers and
* records. Lists and their methods, slices, sorting, methods of strings and the module `math`. It fits the topics
* of grade 9 (paragraphs 9–13).
*/
var trial$3 = (label, input, output, why, mistakes) => ({
	_tag: "Console",
	label,
	input,
	output,
	why,
	mistakes
});
var program$3 = (s) => ({
	kind: "program",
	...s
});
var READ_NUMBERS = "nums = list(map(int, input().split()))\n";
var cargo$1 = program$3({
	id: "cargo-mass",
	title: "Вантаж",
	story: [{
		speaker: "captain",
		text: "Вантажний корабель привіз ящики. Їхні маси записано в один рядок через пробіл."
	}, {
		speaker: "robot",
		text: "Рядок `input().split()` розріжу на частини, `map(int, …)` зробить з них числа, а `list(…)` складе їх у список."
	}],
	task: "Програма читає один рядок із масами ящиків через пробіл і виводить загальну масу.",
	solution: READ_NUMBERS + "print(sum(nums))\n",
	starter: "nums = input().split()\n",
	trials: [
		trial$3("Три ящики", "10 20 30", "60", "10 + 20 + 30 = 60.", [{
			output: "102030",
			why: "Маси склеїлися як текст. Перетвори їх на числа: `list(map(int, input().split()))`."
		}]),
		trial$3("Один ящик", "7", "7", "Коли ящик один, загальна маса дорівнює його масі.", []),
		trial$3("П'ять ящиків", "5 15 25 35 45", "125", "5 + 15 + 25 + 35 + 45 = 125.", [])
	],
	mustUse: ["split", "sum"],
	hints: ["Список чисел: `nums = list(map(int, input().split()))`.", "Сума елементів списку — `sum(nums)`."],
	clue: "Маса вантажу записана в архів."
});
var signals = program$3({
	id: "signals",
	title: "Сильні сигнали",
	story: [{
		speaker: "robot",
		text: "Антена ловить сигнали різної сили. Слабкі (менші за 50) — це шум. Збери в окремий список лише сильні сигнали."
	}],
	task: "Програма читає рядок сил сигналів через пробіл і виводить список (як його виводить `print`) лише тих, що не менші за 50.",
	solution: READ_NUMBERS + "strong = []\nfor x in nums:\n    if x >= 50:\n        strong.append(x)\nprint(strong)\n",
	starter: READ_NUMBERS + "strong = []\n",
	trials: [
		trial$3("Змішані", "20 70 50 49 90", "[70, 50, 90]", "Сильні сигнали — 70, 50 і 90. Сигнал 50 теж сильний: умова `x >= 50`.", [{
			output: "[70, 90]",
			why: "Сигнал 50 не менший за 50, тож він сильний. Умова — `x >= 50`."
		}]),
		trial$3("Лише шум", "10 20 30", "[]", "Коли сильних сигналів немає, список порожній: `[]`.", []),
		trial$3("Усі сильні", "55 60", "[55, 60]", "Усі сигнали сильні, тож у списку обидва.", [])
	],
	mustUse: ["append", "for"],
	hints: [
		"Почни з порожнього списку `strong = []`.",
		"У циклі `for x in nums:` перевір `if x >= 50:` і додай `strong.append(x)`.",
		"Після циклу — `print(strong)`."
	],
	clue: "Шум відсіяно, сильні сигнали в архіві."
});
var squares$1 = program$3({
	id: "squares-list",
	title: "Квадрати",
	story: [{
		speaker: "robot",
		text: "Для креслення відсіку треба площі квадратних панелей. Список квадратів можна зібрати одним рядком."
	}],
	task: "Програма читає рядок сторін панелей через пробіл і виводить список їхніх площ (квадратів сторін). Збери список одним рядком у квадратних дужках.",
	solution: READ_NUMBERS + "print([x * x for x in nums])\n",
	starter: READ_NUMBERS,
	trials: [trial$3("1 2 3", "1 2 3", "[1, 4, 9]", "Квадрати 1, 2, 3 — це 1, 4, 9.", []), trial$3("10 5", "10 5", "[100, 25]", "Квадрати 10 і 5 — це 100 і 25.", [])],
	mustUse: ["for"],
	hints: ["Список у квадратних дужках: `[x * x for x in nums]`.", "Виведи його: `print([x * x for x in nums])`."],
	clue: "Площі панелей пораховано."
});
var record = program$3({
	id: "record",
	title: "Рекорд",
	story: [{
		speaker: "captain",
		text: "У тренажерному залі записують, скільки разів космонавти підтягнулися. Хто рекордсмен?"
	}],
	task: "Програма читає рядок результатів через пробіл і виводить три рядки: найбільший результат, найменший і номер найбільшого (номери від 1; якщо рекордів кілька, то номер першого).",
	solution: READ_NUMBERS + "print(max(nums))\nprint(min(nums))\nprint(nums.index(max(nums)) + 1)\n",
	starter: READ_NUMBERS,
	trials: [
		trial$3("Один рекорд", "5 12 8", "12\n5\n2", "Найбільше 12, найменше 5, а 12 стоїть другим.", [{
			output: "12\n5\n1",
			why: "`index` рахує з 0, а номери людей — з 1. Додай 1: `nums.index(max(nums)) + 1`."
		}]),
		trial$3("Два рекорди", "9 3 9", "9\n3\n1", "Коли рекордів кілька, `index` дає номер першого.", []),
		trial$3("Один результат", "4", "4\n4\n1", "Коли результат один, він і найбільший, і найменший.", [])
	],
	mustUse: [
		"max",
		"min",
		"index"
	],
	hints: ["`max(nums)` і `min(nums)` дають найбільший і найменший елементи.", "`nums.index(x)` — місце `x` у списку, рахуючи з 0. Додай 1."],
	clue: "Рекордсмена записано в архів."
});
var queue = program$3({
	id: "queue",
	title: "Черга на шлюз",
	story: [{
		speaker: "robot",
		text: "До шлюзу стоїть черга з номерів космонавтів. Перші троє вже виходять, а останні двоє ще вдягають скафандри."
	}, {
		speaker: "robot",
		text: "Зріз `nums[:3]` — перші три елементи, а `nums[-2:]` — останні два."
	}],
	task: "Програма читає рядок номерів через пробіл (їх щонайменше 5) і виводить два списки: перших трьох і останніх двох.",
	solution: READ_NUMBERS + "print(nums[:3])\nprint(nums[-2:])\n",
	starter: READ_NUMBERS,
	trials: [trial$3("П'ятеро", "1 2 3 4 5", "[1, 2, 3]\n[4, 5]", "Перші троє — `[1, 2, 3]`, останні двоє — `[4, 5]`.", []), trial$3("Семеро", "7 14 21 28 35 42 49", "[7, 14, 21]\n[42, 49]", "Перші троє — `[7, 14, 21]`, останні двоє — `[42, 49]`.", [{
		output: "[7, 14, 21]\n[28, 35]",
		why: "Останні двоє стоять у кінці списку: зріз `nums[-2:]` рахує з кінця."
	}])],
	mustUse: [],
	hints: ["Перші три: `nums[:3]`.", "Останні два: `nums[-2:]`."],
	clue: "Черга на шлюз розписана."
});
var leaderboard = program$3({
	id: "leaderboard",
	title: "Таблиця рекордів",
	story: [{
		speaker: "captain",
		text: "На екрані кают-компанії — таблиця рекордів гри. Там лише три найкращі результати, від найбільшого."
	}],
	task: "Програма читає рядок очок через пробіл (їх щонайменше 3) і виводить список трьох найбільших, від найбільшого до меншого.",
	solution: READ_NUMBERS + "print(sorted(nums, reverse=True)[:3])\n",
	starter: READ_NUMBERS,
	trials: [trial$3("П'ять гравців", "40 90 15 70 85", "[90, 85, 70]", "Три найбільші — 90, 85, 70, від найбільшого.", [{
		output: "[15, 40, 70]",
		why: "Це три найменші. Сортуй від більшого до меншого: `sorted(nums, reverse=True)`."
	}, {
		output: "[90, 85, 70, 40, 15]",
		why: "Таблиця має лише три місця. Візьми зріз `[:3]`."
	}]), trial$3("Рівні очки", "5 5 3", "[5, 5, 3]", "Однакові очки теж займають місця.", [])],
	mustUse: [],
	hints: ["`sorted(nums, reverse=True)` дає новий список від більшого до меншого.", "Перші три елементи — зріз `[:3]`."],
	clue: "Таблиця рекордів оновлена."
});
var accessCode = program$3({
	id: "access-code",
	title: "Код доступу",
	story: [{
		speaker: "robot",
		text: "Код доступу до архіву — рівно 4 цифри. Космонавти часом випадково ставлять пробіли на початку чи в кінці."
	}],
	task: "Програма читає код. Спочатку прибери пробіли на краях. Якщо код — рівно 4 цифри, виведи `Доступ дозволено`, інакше — `Неправильний код`.",
	solution: "code = input().strip()\nif code.isdigit() and len(code) == 4:\n    print(\"Доступ дозволено\")\nelse:\n    print(\"Неправильний код\")\n",
	starter: "code = input()\n",
	trials: [
		trial$3("1234", "1234", "Доступ дозволено", "`1234` — рівно 4 цифри.", []),
		trial$3("З пробілами", "  2580 ", "Доступ дозволено", "Пробіли на краях не рахуються: прибери їх через `strip()`.", []),
		trial$3("З літерою", "12a4", "Неправильний код", "У коді літера, тож він неправильний: перевір `isdigit()`.", []),
		trial$3("Задовгий", "12345", "Неправильний код", "У коді 5 цифр, а треба рівно 4: перевір `len(code) == 4`.", [])
	],
	mustUse: ["strip", "isdigit"],
	hints: ["`input().strip()` прибирає пробіли на краях.", "Умова: `code.isdigit() and len(code) == 4`."],
	clue: "Архів захищено кодом."
});
var cipher = program$3({
	id: "vowel-cipher",
	title: "Шифр архіваріуса",
	story: [{
		speaker: "robot",
		text: "Архіваріус ховає записи: замінює кожну літеру `о` на зірочку `*`. А ще рахує, скільки замін зробив."
	}],
	task: "Програма читає рядок і виводить два рядки: скільки в ньому літер `о` і цей рядок, де кожну `о` замінено на `*`.",
	solution: "s = input()\nprint(s.count(\"о\"))\nprint(s.replace(\"о\", \"*\"))\n",
	starter: "s = input()\n",
	trials: [
		trial$3("Космос", "космос", "2\nк*см*с", "У слові «космос» дві літери `о`.", []),
		trial$3("Речення", "орбіта довкола землі", "3\n*рбіта д*вк*ла землі", "Тут три літери `о`.", []),
		trial$3("Без о", "марс", "0\nмарс", "Коли літер `о` немає, рядок не змінюється.", [])
	],
	mustUse: ["count", "replace"],
	hints: ["`s.count(\"о\")` рахує літери `о`.", "`s.replace(\"о\", \"*\")` дає новий рядок із замінами."],
	clue: "Шифр архіваріуса розгадано."
});
var callsigns = program$3({
	id: "radio-callsign",
	title: "Міжнародний позивний",
	story: [{
		speaker: "captain",
		text: "Для зв'язку з іншими станціями позивний пишуть латиницею, великими літерами, а слова з'єднують дефісом."
	}],
	task: "Програма читає позивний латиницею (слова через пробіл) і виводить його великими літерами, а слова з'єднує дефісом `-`.",
	solution: "words = input().upper().split()\nprint(\"-\".join(words))\n",
	starter: "s = input()\n",
	trials: [
		trial$3("ad astra", "ad astra", "AD-ASTRA", "`ad astra` має стати `AD-ASTRA`.", [{
			output: "AD ASTRA",
			why: "Слова з'єднай дефісом: `\"-\".join(words)`."
		}]),
		trial$3("mriya one seven", "mriya one seven", "MRIYA-ONE-SEVEN", "Три слова — два дефіси.", []),
		trial$3("Одне слово", "orbit", "ORBIT", "Коли слово одне, дефісів немає.", [])
	],
	mustUse: ["upper", "join"],
	hints: ["`s.upper()` робить усі латинські літери великими.", "`split()` ділить на слова, а `\"-\".join(words)` з'єднує їх дефісом."],
	clue: "Позивний передано іншим станціям."
});
var distance = program$3({
	id: "distance",
	title: "Відстань до модуля",
	story: [{
		speaker: "robot",
		text: "До модуля треба пролетіти `a` метрів уперед і `b` метрів угору. Пряма відстань — гіпотенуза: корінь з `a * a + b * b`."
	}, {
		speaker: "robot",
		text: "Корінь дає `math.sqrt`, а `math.hypot(a, b)` рахує гіпотенузу одразу. Виведи відстань, округлену до цілого."
	}],
	task: "Програма читає два цілі числа `a` і `b` і виводить пряму відстань, округлену до цілого (`round`).",
	solution: "import math\n\na = int(input())\nb = int(input())\nprint(round(math.sqrt(a * a + b * b)))\n",
	starter: "import math\n\na = int(input())\nb = int(input())\n",
	trials: [
		trial$3("3 і 4", "3\n4", "5", "Корінь з 9 + 16 = 25 — це 5.", [{
			output: "5.0",
			why: "Округли відстань до цілого: `round(...)`."
		}, {
			output: "7",
			why: "Це сума `a + b`. Пряма відстань — корінь з `a * a + b * b`."
		}]),
		trial$3("6 і 8", "6\n8", "10", "Корінь з 36 + 64 = 100 — це 10.", []),
		trial$3("1 і 1", "1\n1", "1", "Корінь з 2 — це приблизно 1.41, після округлення 1.", [])
	],
	mustUse: ["math"],
	hints: ["Підключи модуль: `import math`.", "Відстань: `math.sqrt(a * a + b * b)` або `math.hypot(a, b)`, а тоді `round(...)`."],
	clue: "Маршрут до модуля прокладено."
});
var containers = program$3({
	id: "containers",
	title: "Контейнери",
	story: [{
		speaker: "captain",
		text: "У контейнер вміщається 6 балонів кисню. Скільки контейнерів треба на `n` балонів? Неповний контейнер теж треба брати."
	}],
	task: "Програма читає кількість балонів `n` і виводить, скільки контейнерів треба. Округли `n / 6` вгору через `math.ceil`.",
	solution: "import math\n\nn = int(input())\nprint(math.ceil(n / 6))\n",
	starter: "import math\n\nn = int(input())\n",
	trials: [
		trial$3("12 балонів", "12", "2", "12 балонів — рівно 2 контейнери.", []),
		trial$3("13 балонів", "13", "3", "13 балонів не вмістяться у 2 контейнери: потрібен третій.", [{
			output: "2",
			why: "Тринадцятий балон теж треба везти. Округли вгору: `math.ceil(n / 6)`."
		}]),
		trial$3("1 балон", "1", "1", "Навіть один балон їде в контейнері.", [])
	],
	mustUse: ["ceil"],
	hints: ["`math.ceil(x)` округлює вгору: `math.ceil(2.1)` — це 3."],
	clue: "Кисень спаковано в контейнери."
});
var dome = program$3({
	id: "dome",
	title: "Купол оранжереї",
	story: [{
		speaker: "robot",
		text: "Підлога оранжереї — коло радіусом `r`. Скільки цілих квадратних метрів плитки поміститься? Площа круга — `math.pi * r * r`."
	}],
	task: "Програма читає радіус `r` і виводить площу круга, округлену вниз до цілого (`math.floor`).",
	solution: "import math\n\nr = int(input())\nprint(math.floor(math.pi * r * r))\n",
	starter: "import math\n\nr = int(input())\n",
	trials: [
		trial$3("Радіус 10", "10", "314", "π · 10 · 10 ≈ 314.16, вниз — 314.", []),
		trial$3("Радіус 1", "1", "3", "π · 1 · 1 ≈ 3.14, вниз — 3.", []),
		trial$3("Радіус 5", "5", "78", "π · 5 · 5 ≈ 78.54, вниз — 78, а не 79.", [{
			output: "79",
			why: "Тут треба округлити вниз: `math.floor`, а не `round`."
		}])
	],
	mustUse: ["floor", "pi"],
	hints: ["`math.pi` — число π.", "`math.floor(x)` округлює вниз."],
	clue: "Плитку для оранжереї замовлено."
});
var dataLibrary = {
	id: "data-library",
	title: "Бібліотека даних",
	summary: "Архів станції повний чисел і записів: маси вантажів, сигнали антени, рекорди, коди й позивні. Тут ти навчишся списків, зрізів, сортування, методів рядків і модуля `math`.",
	file: "архів.py",
	chapters: [
		{
			id: "lists",
			fits: ["9-9", "8-18"],
			title: "Списки",
			topics: "list, split, map, append, sum",
			steps: [
				{
					kind: "lesson",
					id: "list-lesson",
					title: "Списки",
					story: [{
						speaker: "robot",
						text: "Коли даних багато, їх зберігають у списку: одна змінна — багато значень."
					}],
					explain: [
						"Список пишуть у квадратних дужках: `[10, 20, 30]`. Порожній список — `[]`.",
						"`input().split()` ділить рядок на слова за пробілами й дає список рядків. `map(int, …)` перетворює кожен на число, а `list(…)` збирає їх у список.",
						"`nums.append(x)` додає `x` у кінець списку. `sum(nums)` — сума, `len(nums)` — кількість елементів.",
						"`for x in nums:` перебирає всі елементи списку по черзі."
					],
					syntax: "nums = list(map(int, input().split()))\nnums.append(x)\nsum(nums)",
					notes: [
						{
							code: "\"1 2 3\".split()",
							text: "`['1', '2', '3']`"
						},
						{
							code: "list(map(int, [\"1\", \"2\"]))",
							text: "`[1, 2]`"
						},
						{
							code: "nums.append(4)",
							text: "Додати 4 в кінець"
						},
						{
							code: "sum([1, 2, 3])",
							text: "`6`"
						}
					],
					teaches: [
						"list",
						".split",
						"map",
						".append",
						"sum"
					],
					example: "nums = list(map(int, \"5 8 2\".split()))\nnums.append(10)\nprint(nums)\nprint(\"Сума:\", sum(nums))\nprint(\"Скільки:\", len(nums))\n"
				},
				cargo$1,
				signals,
				{
					kind: "lesson",
					id: "comprehension-lesson",
					title: "Список одним рядком",
					story: [{
						speaker: "robot",
						text: "Список можна зібрати без `append`, одним рядком."
					}],
					explain: ["`[x * 2 for x in nums]` — новий список: кожен елемент `nums`, помножений на 2.", "Можна додати умову: `[x for x in nums if x > 0]` — лише додатні."],
					syntax: "[вираз for x in список]",
					notes: [{
						code: "[x * 2 for x in [1, 2, 3]]",
						text: "`[2, 4, 6]`"
					}, {
						code: "[x for x in [-1, 5, 0] if x > 0]",
						text: "`[5]`"
					}],
					teaches: ["<comprehension>"],
					example: "nums = [3, -1, 4, -5]\nprint([x * 10 for x in nums])\nprint([x for x in nums if x > 0])\n"
				},
				squares$1
			]
		},
		{
			id: "list-work",
			fits: ["9-10", "9-11"],
			title: "Опрацювання списків",
			topics: "max, min, index, зрізи, sorted",
			steps: [
				{
					kind: "lesson",
					id: "list-tools-lesson",
					title: "Найбільший, найменший і зрізи",
					story: [{
						speaker: "robot",
						text: "Python уміє швидко знайти в списку найбільше, найменше та потрібну частину."
					}],
					explain: [
						"`max(nums)` і `min(nums)` — найбільший і найменший елементи. `nums.index(x)` — номер першого `x`, рахуючи з 0.",
						"Зріз `nums[1:3]` — елементи з номерами 1 і 2 (останній номер не входить). `nums[:3]` — перші три, `nums[-2:]` — останні два.",
						"`nums.remove(x)` прибирає перший `x`, а `nums.pop()` прибирає й повертає останній елемент."
					],
					syntax: "max(nums), min(nums)\nnums.index(x)\nnums[початок:кінець]",
					notes: [
						{
							code: "max([4, 9, 1])",
							text: "`9`"
						},
						{
							code: "[4, 9, 1].index(9)",
							text: "`1`"
						},
						{
							code: "[1, 2, 3, 4, 5][:3]",
							text: "`[1, 2, 3]`"
						},
						{
							code: "[1, 2, 3, 4, 5][-2:]",
							text: "`[4, 5]`"
						}
					],
					teaches: [
						"max",
						"min",
						".index",
						"<slice>",
						".remove",
						".pop"
					],
					example: "nums = [7, 3, 9, 1, 5]\nprint(max(nums), min(nums))\nprint(nums.index(9))\nprint(nums[1:3])\nnums.remove(3)\nprint(nums.pop())\nprint(nums)\n"
				},
				record,
				queue,
				{
					kind: "lesson",
					id: "sort-lesson",
					title: "Сортування",
					story: [{
						speaker: "robot",
						text: "Упорядкувати список — одна команда."
					}],
					explain: [
						"`sorted(nums)` дає новий список від меншого до більшого, а `sorted(nums, reverse=True)` — від більшого до меншого.",
						"`nums.sort()` упорядковує сам список, а `nums.reverse()` перевертає його.",
						"`True` означає «так», а `False` — «ні». `reverse=True` — «так, у зворотному порядку»."
					],
					syntax: "sorted(nums)\nsorted(nums, reverse=True)\nnums.sort()",
					notes: [{
						code: "sorted([3, 1, 2])",
						text: "`[1, 2, 3]`"
					}, {
						code: "sorted([3, 1, 2], reverse=True)",
						text: "`[3, 2, 1]`"
					}],
					teaches: [
						"sorted",
						"reverse",
						".sort",
						".reverse",
						"True",
						"False"
					],
					example: "nums = [40, 10, 30, 20]\nprint(sorted(nums))\nprint(sorted(nums, reverse=True))\nnums.sort()\nnums.reverse()\nprint(nums)\n"
				},
				leaderboard
			]
		},
		{
			id: "strings",
			fits: ["9-12"],
			title: "Рядки",
			topics: "strip, isdigit, count, replace, upper, join",
			steps: [
				{
					kind: "lesson",
					id: "string-methods-lesson",
					title: "Методи рядків",
					story: [{
						speaker: "robot",
						text: "Рядки теж мають свої команди-методи. Вони не змінюють рядок, а дають новий."
					}],
					explain: [
						"`s.strip()` прибирає пробіли на краях. `s.isdigit()` — `True`, якщо рядок складається лише з цифр.",
						"`s.count(\"о\")` рахує, скільки разів трапляється `о`. `s.find(\"ра\")` — номер, з якого `ра` починається (або -1).",
						"`s.replace(\"а\", \"*\")` замінює всі `а` на `*`. `s.startswith(\"ко\")` і `s.endswith(\"ос\")` перевіряють початок і кінець.",
						"`s.upper()` і `s.lower()` — великі й малі літери. `\"-\".join(words)` з'єднує список рядків дефісом."
					],
					syntax: "s.strip()\ns.replace(що, на_що)\n\"-\".join(список)",
					notes: [
						{
							code: "\" 42 \".strip()",
							text: "`42`"
						},
						{
							code: "\"2580\".isdigit()",
							text: "`True`"
						},
						{
							code: "\"космос\".count(\"о\")",
							text: "`2`"
						},
						{
							code: "\"mir\".upper()",
							text: "`MIR`"
						},
						{
							code: "\"-\".join([\"a\", \"b\"])",
							text: "`a-b`"
						}
					],
					teaches: [
						".strip",
						".isdigit",
						".count",
						".find",
						".replace",
						".startswith",
						".endswith",
						".upper",
						".lower",
						".join"
					],
					example: "s = \"  космос  \".strip()\nprint(s.count(\"о\"), s.find(\"мос\"))\nprint(s.replace(\"о\", \"0\"))\nprint(s.startswith(\"ко\"), s.endswith(\"ос\"))\nprint(\"-\".join(\"star ship\".upper().split()))\nprint(\"київ\".upper(), \"ORBIT\".lower(), \"2580\".isdigit())\n"
				},
				accessCode,
				cipher,
				callsigns
			]
		},
		{
			id: "modules",
			fits: ["9-13"],
			title: "Модуль math",
			topics: "math.sqrt, math.hypot, math.ceil, math.floor, math.pi",
			steps: [
				{
					kind: "lesson",
					id: "math-lesson",
					title: "Модуль math",
					story: [{
						speaker: "robot",
						text: "Модуль — набір готових команд. У модулі `math` — математика: корені, округлення, число π."
					}],
					explain: [
						"`import math` підключає модуль. Його команди пишемо з `math.` на початку.",
						"`math.sqrt(x)` — квадратний корінь. `math.hypot(a, b)` — гіпотенуза, тобто `math.sqrt(a * a + b * b)`. `math.pi` — число π ≈ 3.14159.",
						"`math.ceil(x)` округлює вгору, а `math.floor(x)` — вниз: `math.ceil(2.1)` — 3, `math.floor(2.9)` — 2."
					],
					syntax: "import math\nmath.sqrt(x)\nmath.ceil(x), math.floor(x)",
					notes: [
						{
							code: "math.sqrt(25)",
							text: "`5.0`"
						},
						{
							code: "math.hypot(3, 4)",
							text: "`5.0`"
						},
						{
							code: "math.ceil(4.2)",
							text: "`5`"
						},
						{
							code: "math.floor(4.8)",
							text: "`4`"
						},
						{
							code: "math.pi",
							text: "`3.141592653589793`"
						}
					],
					teaches: [
						"math",
						"sqrt",
						"hypot",
						"pi",
						"ceil",
						"floor"
					],
					example: "import math\n\nprint(math.sqrt(81), math.hypot(6, 8))\nprint(math.ceil(7 / 2), math.floor(7 / 2))\nprint(math.pi)\n"
				},
				distance,
				containers,
				dome
			]
		}
	],
	ending: [{
		speaker: "captain",
		text: "Архів станції в ідеальному порядку. Ти пройшов увесь курс Python!"
	}, {
		speaker: "robot",
		text: "Списки, рядки, модулі, вікна й черепашка — тепер ти справжній програміст. Спробуй придумати власну програму для станції."
	}]
};
// src/quests/missions/game-studio.ts
/**
* Mission «Ігрова студія»: the student joins a small game studio and makes parts of a game. Numbers with `round`
* and `abs`, `elif`, functions, a window with `tkinter`, events and message windows, and drawing on a `Canvas`.
* It fits the Python topics of grade 7 (paragraphs 8–13) and their practical works.
*/
var trial$2 = (label, input, output, why, mistakes) => ({
	_tag: "Console",
	label,
	input,
	output,
	why,
	mistakes
});
var average = program$4({
	id: "average",
	title: "Середня оцінка гри",
	story: [{
		speaker: "narrator",
		text: "Ти приходиш у маленьку ігрову студію. Тут роблять ігри для школярів, і тобі дають перше завдання."
	}, {
		speaker: "captain",
		text: "Я керівниця студії. Троє тестувальників оцінили нашу гру від 1 до 12. Порахуй середню оцінку, округлену до цілого."
	}],
	task: "Програма читає три цілі числа (оцінки) і виводить їхнє середнє, округлене до цілого числа.",
	solution: "a = int(input())\nb = int(input())\nc = int(input())\nprint(round((a + b + c) / 3))\n",
	starter: "a = int(input(\"Оцінка 1: \"))\n",
	trials: [
		trial$2("Оцінки 10, 11, 12", "10\n11\n12", "11", "Середнє 10, 11 і 12 — це 11.", [{
			output: "11.0",
			why: "Середнє правильне, але треба округлити до цілого: `round(число)`."
		}]),
		trial$2("Оцінки 9, 10, 10", "9\n10\n10", "10", "29 / 3 = 9.666…, а округлено до цілого — 10.", [
			{
				output: "9.666666666666666",
				why: "Середнє правильне, але треба округлити: `round(число)`."
			},
			{
				output: "9.666666666666667",
				why: "Середнє правильне, але треба округлити: `round(число)`."
			},
			{
				output: "9",
				why: "Ділення націло `//` відкидає дробову частину, а не округлює. Поділи звичайним `/` і округли через `round()`."
			},
			{
				output: "22",
				why: "Без дужок Python спершу ділить `c / 3`, а потім додає. Візьми суму в дужки: `(a + b + c) / 3`."
			}
		]),
		trial$2("Оцінки 7, 8, 10", "7\n8\n10", "8", "25 / 3 = 8.333…, а округлено до цілого — 8.", [])
	],
	mustUse: ["round"],
	hints: ["Суму трьох оцінок візьми в дужки й поділи на 3: `(a + b + c) / 3`.", "`round(x)` округлює число `x` до найближчого цілого."],
	clue: "Гра отримала середню оцінку."
});
var difference = program$4({
	id: "difference",
	title: "Різниця рахунку",
	story: [{
		speaker: "robot",
		text: "У грі двоє гравців. Табло має показувати, на скільки очок один випереджає іншого, і ця різниця завжди додатна."
	}],
	task: "Програма читає два цілі числа (очки двох гравців) і виводить різницю між ними без знака мінус.",
	solution: "a = int(input())\nb = int(input())\nprint(abs(a - b))\n",
	starter: "",
	trials: [
		trial$2("5 і 3", "5\n3", "2", "Різниця між 5 і 3 — це 2.", []),
		trial$2("3 і 15", "3\n15", "12", "Різниця між 3 і 15 — це 12, без мінуса.", [{
			output: "-12",
			why: "Різниця вийшла з мінусом. `abs()` прибирає знак: `abs(a - b)`."
		}]),
		trial$2("Нічия 7 і 7", "7\n7", "0", "Коли очок порівну, різниця 0.", [])
	],
	mustUse: ["abs"],
	hints: ["Відніми одне число від іншого.", "`abs(a - b)` дає різницю без знака мінус."],
	clue: "Табло показує, хто попереду і на скільки."
});
var rank = program$4({
	id: "rank",
	title: "Звання гравця",
	story: [{
		speaker: "captain",
		text: "Гравці отримують звання за очки: до 10 — «Новачок», від 10 до 49 — «Гравець», від 50 — «Майстер»."
	}],
	task: "Програма читає ціле число (очки) і виводить звання: `Новачок`, якщо очок менше за 10; `Гравець`, якщо менше за 50; інакше `Майстер`.",
	solution: "score = int(input())\nif score < 10:\n    print(\"Новачок\")\nelif score < 50:\n    print(\"Гравець\")\nelse:\n    print(\"Майстер\")\n",
	starter: "score = int(input(\"Очки: \"))\n",
	trials: [
		trial$2("3 очки", "3", "Новачок", "З 3 очками гравець — `Новачок`.", []),
		trial$2("Рівно 10", "10", "Гравець", "10 очок — це вже `Гравець`: новачок лише тоді, коли менше за 10.", []),
		trial$2("49 очок", "49", "Гравець", "49 очок — ще `Гравець`.", [{
			output: "Гравець\nМайстер",
			why: "Програма вивела два звання. Пиши `elif` і `else`, тоді спрацює лише одна гілка."
		}]),
		trial$2("Рівно 50", "50", "Майстер", "50 очок — це вже `Майстер`.", []),
		trial$2("120 очок", "120", "Майстер", "120 очок — `Майстер`.", [{
			output: "Гравець\nМайстер",
			why: "Програма вивела два звання. Пиши `elif` і `else`, тоді спрацює лише одна гілка."
		}])
	],
	mustUse: ["elif"],
	hints: [
		"Перша умова: `if score < 10:`.",
		"Друга: `elif score < 50:` — сюди потраплять лише ті, у кого 10 і більше.",
		"Усе інше — `else:`."
	],
	clue: "Гравці отримують звання."
});
var areas = program$4({
	id: "areas",
	title: "Коло чи квадрат",
	story: [{
		speaker: "robot",
		text: "У грі є щити: круглий і квадратний. Гравець вибирає той, що має більшу площу. Порахуємо площі функціями."
	}],
	task: "Напиши функції `circle_area(r)` (площа кола: 3.14 · r · r) і `square_area(a)` (площа квадрата: a · a), які повертають площу через `return`. Програма читає два цілі числа r і a і виводить `Коло`, якщо площа кола більша, `Квадрат`, якщо більша площа квадрата, і `Однаково`, якщо площі рівні.",
	solution: "def circle_area(r):\n    return 3.14 * r * r\n\ndef square_area(a):\n    return a * a\n\nr = int(input())\na = int(input())\nif circle_area(r) > square_area(a):\n    print(\"Коло\")\nelif circle_area(r) < square_area(a):\n    print(\"Квадрат\")\nelse:\n    print(\"Однаково\")\n",
	starter: "def circle_area(r):\n    return 3.14 * r * r\n",
	trials: [
		trial$2("r = 1, a = 1", "1\n1", "Коло", "Площа кола 3.14, площа квадрата 1: більше в кола.", []),
		trial$2("r = 1, a = 2", "1\n2", "Квадрат", "Площа кола 3.14, площа квадрата 4: більше в квадрата.", []),
		trial$2("r = 10, a = 10", "10\n10", "Коло", "Площа кола 314, площа квадрата 100.", []),
		trial$2("r = 0, a = 0", "0\n0", "Однаково", "Обидві площі 0, тож вони однакові.", [])
	],
	mustUse: ["def", "return"],
	hints: [
		"Друга функція схожа на першу: `def square_area(a):` і `return a * a`.",
		"Функцію викликають із числом у дужках: `circle_area(r)` дає площу кола.",
		"Порівняй `circle_area(r)` і `square_area(a)` через `if`, `elif` і `else`."
	],
	clue: "Щити гри мають правильні площі."
});
var discount = program$4({
	id: "discount",
	title: "Знижка в ігровій крамниці",
	story: [{
		speaker: "captain",
		text: "У крамниці гри діє акція: покупка від 1000 монет дешевшає на 10 %. Зроби функцію, що рахує ціну зі знижкою."
	}],
	task: "Напиши функцію `final(price)`, яка повертає ціну зі знижкою 10 %, якщо `price` не менша за 1000, і саму `price` інакше. Програма читає ціле число (ціну) і виводить `final(price)`.",
	solution: "def final(price):\n    if price >= 1000:\n        return price * 0.9\n    else:\n        return price\n\nprice = int(input())\nprint(final(price))\n",
	starter: "def final(price):\n",
	trials: [
		trial$2("1200 монет", "1200", "1080.0", "1200 − 10 % = 1080.0.", [{
			output: "120.0",
			why: "Функція повернула саму знижку. Ціна зі знижкою — це `price * 0.9` (або `price - price * 0.1`)."
		}]),
		trial$2("500 монет", "500", "500", "Покупка до 1000 монет без знижки: 500.", [{
			output: "450.0",
			why: "Знижка діє лише від 1000 монет. Перевір умову `if price >= 1000:`."
		}]),
		trial$2("Рівно 1000", "1000", "900.0", "Від 1000 монет знижка вже діє: 900.0. Використай `>=`, а не `>`.", [])
	],
	mustUse: ["def", "return"],
	hints: [
		"Усередині функції: `if price >= 1000:` і `return price * 0.9`.",
		"Інакше (`else:`) — `return price`.",
		"Виклик: `print(final(price))`."
	],
	clue: "Крамниця рахує знижки сама."
});
var quizWindow = program$4({
	id: "quiz-window",
	title: "Вікно гри",
	story: [{
		speaker: "robot",
		text: "Справжня гра має своє вікно. Зробимо вікно для шкільної вікторини."
	}],
	task: "Створи вікно із заголовком `Вікторина 7-Б`, розміром 400 на 300 пікселів і жовтим фоном (`yellow`).",
	solution: `from tkinter import *

root = Tk()
root.title("Вікторина 7-Б")
root.geometry("400x300")
root["bg"] = "yellow"
root.mainloop()
`,
	starter: "from tkinter import *\n\nroot = Tk()\n",
	trials: [trial$4("Вікно вікторини", [], [
		{
			_tag: "Title",
			text: "Вікторина 7-Б"
		},
		{
			_tag: "Size",
			width: 400,
			height: 300
		},
		{
			_tag: "Background",
			color: "yellow"
		}
	], "Задай заголовок `root.title(…)`, розмір `root.geometry(\"400x300\")` і фон `root[\"bg\"] = \"yellow\"`.")],
	mustUse: ["Tk", "mainloop"],
	hints: [
		"Заголовок: `root.title(\"Вікторина 7-Б\")`.",
		"Розмір пишуть із літерою x між числами: `root.geometry(\"400x300\")`.",
		"Фон: `root[\"bg\"] = \"yellow\"`. Останній рядок — `root.mainloop()`."
	],
	clue: "Гра має своє вікно."
});
var chameleon = program$4({
	id: "chameleon",
	title: "Гра «Хамелеон»",
	story: [{
		speaker: "captain",
		text: "Наша нова гра — «Хамелеон». Вікно змінює колір від клацання і вітає гравця, коли той натискає клавішу."
	}],
	task: "Зроби вікно «Хамелеон». Клацання мишею у вікні робить фон зеленим (`green`). Натискання будь-якої клавіші показує вікно повідомлення з текстом `Рівень пройдено!`.",
	solution: `from tkinter import *
from tkinter.messagebox import *

def click(event):
    root["bg"] = "green"

def key(event):
    showinfo("Хамелеон", "Рівень пройдено!")

root = Tk()
root.title("Хамелеон")
root.geometry("300x200")
root.bind("<1>", click)
root.bind("<KeyPress>", key)
root.mainloop()
`,
	starter: "from tkinter import *\nfrom tkinter.messagebox import *\n\nroot = Tk()\nroot.title(\"Хамелеон\")\nroot.geometry(\"300x200\")\nroot.mainloop()\n",
	trials: [trial$4("Клацання у вікні", [{
		_tag: "Tap",
		x: 150,
		y: 100
	}], [{
		_tag: "Background",
		color: "green"
	}], "Після клацання фон має стати зеленим. Прив'яжи функцію до клацання: `root.bind(\"<1>\", click)`."), trial$4("Натискання клавіші", [{
		_tag: "Key",
		key: "a"
	}], [{
		_tag: "Message",
		text: "Рівень пройдено"
	}], "Після натискання клавіші має з'явитися повідомлення. Прив'яжи функцію: `root.bind(\"<KeyPress>\", key)`, а в ній виклич `showinfo(…)`.")],
	mustUse: ["bind", "showinfo"],
	hints: [
		"Функція-обробник отримує подію: `def click(event):`.",
		"Усередині `click` зміни фон: `root[\"bg\"] = \"green\"`.",
		"`showinfo(\"Хамелеон\", \"Рівень пройдено!\")` показує повідомлення. Не забудь `from tkinter.messagebox import *`."
	],
	clue: "Хамелеон змінює колір і вітає гравця."
});
var grow = program$4({
	id: "grow",
	title: "Великий екран",
	story: [{
		speaker: "robot",
		text: "Гравці просять кнопку для великого екрана. Нехай це буде клавіша Enter."
	}],
	task: "Зроби вікно із заголовком `Гра` розміром 300 на 200. Коли натискають Enter (`<Return>`), вікно стає 500 на 400 і отримує заголовок `Великий екран`. Інші клавіші нічого не змінюють.",
	solution: `from tkinter import *

def grow(event):
    root.geometry("500x400")
    root.title("Великий екран")

root = Tk()
root.title("Гра")
root.geometry("300x200")
root.bind("<Return>", grow)
root.mainloop()
`,
	starter: "",
	trials: [trial$4("Натиснули Enter", [{
		_tag: "Key",
		key: "Enter"
	}], [{
		_tag: "Size",
		width: 500,
		height: 400
	}, {
		_tag: "Title",
		text: "Великий екран"
	}], "Після Enter вікно має стати 500x400 із заголовком «Великий екран». Прив'яжи функцію до `<Return>`."), trial$4("Натиснули іншу клавішу", [{
		_tag: "Key",
		key: "a"
	}], [{
		_tag: "Size",
		width: 300,
		height: 200
	}], "Інші клавіші не мають змінювати вікно. Прив'яжи функцію саме до `<Return>`, а не до `<KeyPress>`.")],
	mustUse: ["bind"],
	hints: [
		"На початку: `root.geometry(\"300x200\")`.",
		"У функції `def grow(event):` зміни розмір і заголовок.",
		"`root.bind(\"<Return>\", grow)` — функція спрацює лише від Enter."
	],
	clue: "Гра вміє розгортатися на великий екран."
});
var cover = program$4({
	id: "cover",
	title: "Обкладинка гри",
	story: [{
		speaker: "captain",
		text: "Грі потрібна обкладинка: будиночок під сонцем. Намалюй її на полотні."
	}],
	task: "Створи полотно (`Canvas`) 400 на 300 і намалюй на ньому будиночок: помаранчевий прямокутник (`orange`), коричневий дах-трикутник (`brown`, `create_polygon`) і жовте сонце-коло (`yellow`, `create_oval`).",
	solution: `from tkinter import *

root = Tk()
root.title("Обкладинка гри")
c = Canvas(root, width=400, height=300, bg="white")
c.pack()
c.create_rectangle(100, 200, 220, 300, fill="orange")
c.create_polygon(100, 200, 220, 200, 160, 130, fill="brown")
c.create_oval(260, 30, 320, 90, fill="yellow")
root.mainloop()
`,
	starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Обкладинка гри\")\n",
	trials: [trial$4("Обкладинка", [], [
		{
			_tag: "Draws",
			shape: "rectangle",
			fill: "orange",
			count: 1
		},
		{
			_tag: "Draws",
			shape: "polygon",
			fill: "brown",
			count: 1
		},
		{
			_tag: "Draws",
			shape: "oval",
			fill: "yellow",
			count: 1
		}
	], "Перевір фігури й кольори: `fill=\"orange\"`, `fill=\"brown\"`, `fill=\"yellow\"`. І не забудь `c.pack()`.")],
	mustUse: ["Canvas"],
	hints: [
		"Полотно: `c = Canvas(root, width=400, height=300, bg=\"white\")` і `c.pack()`.",
		"Прямокутник задають двома кутами: `c.create_rectangle(100, 200, 220, 300, fill=\"orange\")`.",
		"Трикутник — три точки: `c.create_polygon(100, 200, 220, 200, 160, 130, fill=\"brown\")`."
	],
	clue: "Обкладинка гри готова."
});
var forest = program$4({
	id: "forest",
	title: "Ліс для рівня",
	story: [{
		speaker: "robot",
		text: "Для рівня гри потрібен ліс. Малювати кожну ялинку окремо довго, тому зробимо функцію `tree`."
	}],
	task: "Напиши функцію `tree(x, y, a)`, яка малює зелену ялинку-трикутник (`green`): основа від (x; y) до (x + a; y), верхівка на 100 пікселів вище середини основи. Намалюй нею щонайменше три ялинки.",
	solution: `from tkinter import *

def tree(x, y, a):
    c.create_polygon(x, y, x + a, y, x + a // 2, y - 100, fill="green")

root = Tk()
root.title("Ліс")
c = Canvas(root, width=400, height=300, bg="white")
c.pack()
tree(10, 290, 80)
tree(140, 290, 120)
tree(300, 260, 60)
root.mainloop()
`,
	starter: "from tkinter import *\n\nroot = Tk()\nc = Canvas(root, width=400, height=300, bg=\"white\")\nc.pack()\n\nroot.mainloop()\n",
	trials: [trial$4("Три ялинки", [], [{
		_tag: "Draws",
		shape: "polygon",
		fill: "green",
		count: 3
	}], "На полотні мають бути щонайменше три зелені трикутники. Виклич функцію `tree` тричі.")],
	mustUse: ["def"],
	hints: [
		"Верхівка ялинки — точка `(x + a // 2, y - 100)`.",
		"`def tree(x, y, a):` і в ній `c.create_polygon(x, y, x + a, y, x + a // 2, y - 100, fill=\"green\")`.",
		"Виклич функцію тричі з різними числами: `tree(10, 290, 80)`."
	],
	clue: "Рівень гри має свій ліс."
});
var gameStudio = {
	id: "game-studio",
	title: "Ігрова студія",
	summary: "Тебе взяли в маленьку ігрову студію. Порахуй оцінки гри, дай гравцям звання, напиши функції для щитів і знижок, а потім зроби вікно гри, «Хамелеона» з подіями й обкладинку на полотні.",
	file: "студія.py",
	chapters: [
		{
			id: "numbers",
			title: "Оцінки гри",
			fits: ["7-8"],
			topics: "/, round, abs",
			steps: [
				{
					kind: "lesson",
					id: "round-lesson",
					title: "Дробові числа",
					story: [{
						speaker: "robot",
						text: "Ділення в Python часто дає дробове число. Його зручно округлювати."
					}],
					explain: [
						"`/` завжди дає дробове число (тип `float`): `7 / 2` — це `3.5`, а `6 / 2` — це `3.0`.",
						"`round(x)` округлює `x` до найближчого цілого: `round(9.67)` — це `10`, а `round(8.33)` — це `8`.",
						"`abs(x)` дає число без знака мінус: `abs(-5)` — це `5`, а `abs(5)` — теж `5`."
					],
					syntax: "round(число)\nabs(число)",
					notes: [
						{
							code: "round(9.67)",
							text: "`10`"
						},
						{
							code: "7 / 2",
							text: "`3.5`"
						},
						{
							code: "abs(3 - 10)",
							text: "`7`"
						}
					],
					example: "a = 29\nb = 3\nprint(\"Частка:\", a / b)\nprint(\"Округлено:\", round(a / b))\nprint(\"Різниця без знака:\", abs(b - a))\n",
					teaches: ["round", "abs"]
				},
				average,
				difference
			]
		},
		{
			id: "ranks",
			title: "Звання",
			fits: ["6-20", "7-9"],
			topics: "if, elif, else",
			steps: [{
				kind: "lesson",
				id: "elif-lesson",
				title: "Кілька гілок",
				story: [{
					speaker: "robot",
					text: "Коли варіантів більше двох, між `if` і `else` ставлять `elif`."
				}],
				explain: [
					"`elif` — це скорочення від «else if»: «а інакше, якщо…». Таких гілок може бути скільки завгодно.",
					"Python перевіряє умови згори вниз і виконує лише першу правдиву гілку. Решту він пропускає.",
					"`else` в кінці спрацює, коли жодна умова не правдива."
				],
				syntax: "if умова1:\n    дії\nelif умова2:\n    дії\nelse:\n    дії",
				notes: [
					{
						code: "if t < 0:",
						text: "Якщо мороз…"
					},
					{
						code: "elif t < 15:",
						text: "…а інакше, якщо прохолодно…"
					},
					{
						code: "else:",
						text: "…а інакше тепло."
					}
				],
				example: "t = int(input(\"Температура: \"))\nif t < 0:\n    print(\"Мороз\")\nelif t < 15:\n    print(\"Прохолодно\")\nelse:\n    print(\"Тепло\")\n",
				teaches: ["elif"]
			}, rank]
		},
		{
			id: "functions",
			title: "Функції",
			fits: ["7-10"],
			topics: "def, return",
			steps: [
				{
					kind: "lesson",
					id: "def-lesson",
					title: "Свої функції",
					story: [{
						speaker: "robot",
						text: "Функція — це програма в програмі. Її пишуть один раз, а викликають скільки треба."
					}],
					explain: [
						"`def назва(параметри):` створює функцію. Рядки з відступом — її тіло: вони виконуються, коли функцію викликають.",
						"`return значення` повертає результат. Тоді виклик функції можна вивести, покласти в змінну чи порівняти: `print(area(3, 4))`.",
						"Функцію треба описати вище за місце, де її викликають."
					],
					syntax: "def назва(a, b):\n    дії\n    return результат",
					notes: [
						{
							code: "def area(a, b):",
							text: "Функція з двома параметрами."
						},
						{
							code: "return a * b",
							text: "Повертає добуток."
						},
						{
							code: "s = area(3, 4)",
							text: "Виклик: у `s` буде `12`."
						}
					],
					example: "def perimeter(a, b):\n    return 2 * (a + b)\n\ndef area(a, b):\n    return a * b\n\nprint(\"Периметр:\", perimeter(30, 20))\nprint(\"Площа:\", area(30, 20))\n",
					teaches: ["def", "return"]
				},
				areas,
				discount
			]
		},
		{
			id: "window",
			title: "Вікно гри",
			fits: ["7-11"],
			topics: "tkinter, Tk, title, geometry, bg",
			steps: [{
				kind: "lesson",
				id: "tk-lesson",
				title: "Вікно програми",
				story: [{
					speaker: "robot",
					text: "Модуль `tkinter` малює вікна. Підключимо його й зробимо перше вікно."
				}],
				explain: [
					"`from tkinter import *` підключає модуль для вікон. `root = Tk()` створює головне вікно.",
					"`root.title(\"…\")` задає заголовок, `root.geometry(\"400x300\")` — ширину й висоту в пікселях.",
					"`root[\"bg\"] = \"yellow\"` змінює колір фону. Кольори пишуть англійською: `red`, `green`, `blue`, `yellow`, `white`.",
					"Останній рядок — `root.mainloop()`: вікно чекає дій людини, доки його не закриють."
				],
				syntax: "from tkinter import *\nroot = Tk()\nroot.title(\"Заголовок\")\nroot.geometry(\"400x300\")\nroot.mainloop()",
				notes: [
					{
						code: "root = Tk()",
						text: "Створює вікно."
					},
					{
						code: "root.geometry(\"300x200\")",
						text: "Розмір 300 на 200."
					},
					{
						code: "root[\"bg\"] = \"green\"",
						text: "Зелений фон."
					},
					{
						code: "root.mainloop()",
						text: "Тримає вікно відкритим."
					}
				],
				example: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Моя гра\")\nroot.geometry(\"300x200\")\nroot[\"bg\"] = \"lightblue\"\nroot.mainloop()\n",
				teaches: [
					"from",
					"tkinter",
					"Tk",
					".title",
					".geometry",
					".mainloop"
				]
			}, quizWindow]
		},
		{
			id: "events",
			title: "Події",
			fits: ["7-12"],
			topics: "bind, event, showinfo",
			steps: [
				{
					kind: "lesson",
					id: "event-lesson",
					title: "Події та повідомлення",
					story: [{
						speaker: "robot",
						text: "Гра відповідає гравцеві: на клацання, на клавіші. Це події, а функції, що на них відповідають, — обробники."
					}],
					explain: [
						"`root.bind(\"<1>\", click)` каже: коли клацнуть лівою кнопкою миші, виклич функцію `click`. Назву функції пиши без дужок.",
						"`\"<KeyPress>\"` — будь-яка клавіша, `\"<Return>\"` — лише Enter, `\"<space>\"` — пробіл.",
						"Обробник отримує подію в параметрі: `def click(event):`.",
						"`from tkinter.messagebox import *` підключає вікна повідомлень: `showinfo(\"Заголовок\", \"Текст\")`.",
						"Рядок із літерою `f` перед лапками підставляє значення змінних у фігурних дужках: `f\"Рахунок: {score}\"`."
					],
					syntax: "def click(event):\n    дії\n\nroot.bind(\"<1>\", click)",
					notes: [
						{
							code: "root.bind(\"<1>\", f)",
							text: "Клацання мишею."
						},
						{
							code: "root.bind(\"<KeyPress>\", f)",
							text: "Будь-яка клавіша."
						},
						{
							code: "root.bind(\"<Return>\", f)",
							text: "Клавіша Enter."
						},
						{
							code: "showinfo(\"Гра\", \"Привіт\")",
							text: "Вікно повідомлення."
						}
					],
					example: "from tkinter import *\nfrom tkinter.messagebox import *\n\ndef hello(event):\n    name = \"гравцю\"\n    showinfo(\"Гра\", f\"Привіт, {name}!\")\n\nroot = Tk()\nroot.title(\"Натисни Enter\")\nroot.geometry(\"300x200\")\nroot.bind(\"<Return>\", hello)\nroot.mainloop()\n",
					teaches: [
						".bind",
						"messagebox",
						"showinfo",
						"<f-string>"
					]
				},
				chameleon,
				grow
			]
		},
		{
			id: "canvas",
			title: "Малюємо на полотні",
			fits: ["7-13"],
			topics: "Canvas, create_rectangle, create_oval, create_polygon",
			steps: [
				{
					kind: "lesson",
					id: "canvas-lesson",
					title: "Полотно",
					story: [{
						speaker: "robot",
						text: "На полотні `Canvas` малюють фігури за координатами. Відлік іде від лівого верхнього кута, а вісь y дивиться вниз."
					}],
					explain: [
						"`c = Canvas(root, width=400, height=300, bg=\"white\")` створює полотно, а `c.pack()` ставить його у вікно.",
						"`c.create_rectangle(x1, y1, x2, y2)` малює прямокутник за двома протилежними кутами, `c.create_oval(…)` — овал у такому прямокутнику.",
						"`c.create_polygon(x1, y1, x2, y2, x3, y3)` з'єднує точки в многокутник, `c.create_line(…)` малює лінію.",
						"`fill=\"green\"` задає колір заливки, `outline` — колір контуру, `width` — товщину лінії."
					],
					syntax: "c = Canvas(root, width=400, height=300)\nc.pack()\nc.create_oval(x1, y1, x2, y2, fill=\"колір\")",
					notes: [
						{
							code: "c.create_rectangle(10, 10, 110, 60)",
							text: "Прямокутник 100 на 50."
						},
						{
							code: "c.create_oval(0, 0, 50, 50, fill=\"red\")",
							text: "Червоне коло."
						},
						{
							code: "c.create_line(0, 0, 400, 300, width=3)",
							text: "Товста лінія через полотно."
						}
					],
					example: "from tkinter import *\n\nroot = Tk()\nc = Canvas(root, width=300, height=200, bg=\"white\")\nc.pack()\nc.create_rectangle(20, 120, 120, 190, fill=\"orange\")\nc.create_oval(200, 20, 260, 80, fill=\"yellow\", outline=\"orange\", width=3)\nc.create_line(0, 195, 300, 195, width=4)\nroot.mainloop()\n",
					teaches: [
						"Canvas",
						".pack",
						"create_rectangle",
						"create_oval",
						"create_polygon",
						"create_line"
					]
				},
				cover,
				forest
			]
		}
	],
	ending: [{
		speaker: "captain",
		text: "Чудова робота! Гра готова: з оцінками, званнями, крамницею, вікном, «Хамелеоном» і обкладинкою."
	}, {
		speaker: "robot",
		text: "Наступна місія — «Свій калькулятор»: кнопки, написи й поля для введення."
	}]
};
// src/quests/missions/space-station.ts
/**
* Mission 1 of the course, «Космічна станція «Мрія»»: the student is the new programmer of the
* station and repairs its systems with `print`, `input`, arithmetic, `if`, `else` and `for`. Every program is
* checked by its output on several inputs, so any correct program is accepted.
*/
var trial$1 = (label, input, output, why, mistakes) => ({
	_tag: "Console",
	label,
	input,
	output,
	why,
	mistakes
});
var program$2 = (s) => ({
	kind: "program",
	mustUse: [],
	...s
});
/** Numbers typed with `input()` stay text: "7" + "3" is "73". */
var glued = (a, b) => ({
	output: a + b,
	why: `Програма склеїла ${a} і ${b} як текст. Те, що повертає \`input()\`, — це рядок. Перетвори його на число: \`int(input())\`.`
});
var greeting = program$2({
	id: "greeting",
	title: "Станція на зв'язку",
	story: [{
		speaker: "narrator",
		text: "Орбітальна станція «Мрія» летить на висоті 400 км. Сьогодні на борт прибуває новий бортовий програміст — ти."
	}, {
		speaker: "captain",
		text: "Програмісте, Земля чекає нашого сигналу. Передай два рядки, слово в слово, і ми почнемо роботу."
	}],
	task: "Напиши програму, яка виводить два рядки:\n`Станція Мрія на зв'язку!`\n`Екіпаж: 4 космонавти`",
	solution: "print(\"Станція Мрія на зв'язку!\")\nprint(\"Екіпаж: 4 космонавти\")\n",
	starter: "",
	trials: [trial$1("Сигнал на Землю", "", "Станція Мрія на зв'язку!\nЕкіпаж: 4 космонавти", "Земля отримала не той сигнал. Порівняй кожен рядок зі зразком: літери, пробіли, двокрапку й знак оклику.", [])],
	hints: [
		"Кожен рядок — це окремий `print()`.",
		"У слові «зв'язку» є апостроф. Тому текст бери в подвійні лапки: `\"...\"`.",
		"`print(\"Станція Мрія на зв'язку!\")` і ще один `print` для екіпажу."
	],
	clue: "Зв'язок із Землею налагоджено."
});
var water = program$2({
	id: "water",
	title: "Запас води",
	story: [{
		speaker: "captain",
		text: "Кожен із 4 космонавтів випиває 3 літри води на день. Скільки літрів нам треба на тиждень?"
	}, {
		speaker: "robot",
		text: "Python рахує, як калькулятор: `*` — множення. Не рахуй сам, нехай рахує програма!"
	}],
	task: "Виведи, скільки літрів води потрібно 4 космонавтам на 7 днів, якщо кожен випиває 3 літри на день. Програма має вивести лише число.",
	solution: "print(4 * 3 * 7)\n",
	starter: "",
	trials: [trial$1("Розрахунок на тиждень", "", "84", "Число неправильне. Перемнож кількість космонавтів, літри на день і кількість днів.", [{
		output: "4 * 3 * 7",
		why: "Програма вивела вираз як текст. Прибери лапки: `print(4 * 3 * 7)`."
	}, {
		output: "12",
		why: "Це запас лише на один день. Помнож ще на 7 днів."
	}])],
	hints: ["Множення в Python пишеться зірочкою: `*`.", "`print(4 * 3 * 7)` — без лапок, щоб Python порахував."],
	clue: "На тиждень потрібно 84 літри води."
});
var hello = program$2({
	id: "hello",
	title: "Привітання на борту",
	story: [{
		speaker: "robot",
		text: "До станції прилітають гості. Бортовий комп'ютер має питати ім'я і вітати кожного особисто."
	}],
	task: "Програма питає ім'я і виводить `Вітаю на борту, ІМ'Я!` Наприклад, для імені `Олена` вона виводить `Вітаю на борту, Олена!`",
	solution: "name = input(\"Як тебе звати? \")\nprint(\"Вітаю на борту, \" + name + \"!\")\n",
	starter: "name = input(\"Як тебе звати? \")\n",
	trials: [trial$1("Гостя Олена", "Олена", "Вітаю на борту, Олена!", "Привітання має бути точно за зразком: `Вітаю на борту, ` + ім'я + `!`.", [{
		output: "Вітаю на борту, name!",
		why: "Програма вивела слово «name», а не ім'я гостя. Змінну пиши без лапок: `\"Вітаю на борту, \" + name + \"!\"`."
	}, {
		output: "Вітаю на борту, Олена !",
		why: "Перед знаком оклику з'явився зайвий пробіл: `print` з комами ставить пробіли між значеннями. Склей рядки через `+`."
	}]), trial$1("Гість Тарас", "Тарас", "Вітаю на борту, Тарас!", "Програма має вітати того, чиє ім'я ввели, а не одне й те саме ім'я.", [{
		output: "Вітаю на борту, Тарас !",
		why: "Перед знаком оклику з'явився зайвий пробіл. Склей рядки через `+`."
	}])],
	mustUse: ["input"],
	hints: ["Ім'я вже зберігається у змінній `name`. Тепер виведи його разом із привітанням.", "Рядки можна склеїти знаком `+`: `\"Вітаю на борту, \" + name + \"!\"`."],
	clue: "Бортовий комп'ютер вітає гостей на ім'я."
});
var fuel = program$2({
	id: "fuel",
	title: "Два баки пального",
	story: [{
		speaker: "captain",
		text: "У нас два баки пального. Програма має питати, скільки тонн у кожному, і показувати, скільки разом."
	}, {
		speaker: "robot",
		text: "Обережно: `input()` завжди повертає текст. А текст «7» плюс текст «3» — це «73»!"
	}],
	task: "Програма читає два цілі числа (кожне в окремому рядку) і виводить їхню суму.",
	solution: "a = int(input())\nb = int(input())\nprint(a + b)\n",
	starter: "a = input(\"Бак 1: \")\nb = input(\"Бак 2: \")\nprint(a + b)\n",
	trials: [
		trial$1("Баки 7 і 3", "7\n3", "10", "Сума неправильна. Програма має додати два числа, які ввели.", [glued("7", "3")]),
		trial$1("Баки 25 і 17", "25\n17", "42", "Сума неправильна. Програма має додати два числа, які ввели.", [glued("25", "17")]),
		trial$1("Один бак порожній", "0\n12", "12", "Сума неправильна. Програма має додати два числа, які ввели.", [glued("0", "12")])
	],
	mustUse: ["int"],
	hints: ["Запусти стартову програму з числами 7 і 3. Бачиш «73»? Це склеєний текст.", "Перетвори текст на число функцією `int()`: `a = int(input(\"Бак 1: \"))`."],
	clue: "Разом у баках 42 тонни пального."
});
var session = program$2({
	id: "session",
	title: "Сеанс зв'язку",
	story: [{
		speaker: "robot",
		text: "Таймер показує тривалість сеансу зв'язку лише в хвилинах. Капітан хоче бачити години й хвилини."
	}, {
		speaker: "robot",
		text: "Підкажу дві дії: `//` ділить націло (`135 // 60` дає `2`), а `%` дає остачу (`135 % 60` дає `15`)."
	}],
	task: "Програма читає ціле число хвилин і виводить його як `2 год 15 хв` (для 135 хвилин).",
	solution: "m = int(input())\nprint(m // 60, \"год\", m % 60, \"хв\")\n",
	starter: "m = int(input(\"Хвилин: \"))\n",
	trials: [
		trial$1("135 хвилин", "135", "2 год 15 хв", "Перевір години (`m // 60`) і хвилини (`m % 60`) та формат: `2 год 15 хв`.", [{
			output: "2.25 год 15 хв",
			why: "Звичайне ділення `/` дає дріб. Для цілих годин потрібне ділення націло: `//`."
		}]),
		trial$1("Рівно година", "60", "1 год 0 хв", "Перевір години (`m // 60`) і хвилини (`m % 60`) та формат.", [{
			output: "1.0 год 0 хв",
			why: "Звичайне ділення `/` дає дріб. Для цілих годин потрібне ділення націло: `//`."
		}]),
		trial$1("Менше години", "59", "0 год 59 хв", "Навіть якщо годин 0, програма все одно має їх показати: `0 год 59 хв`.", [])
	],
	hints: ["Години: `m // 60`. Хвилини, що лишилися: `m % 60`.", "`print(m // 60, \"год\", m % 60, \"хв\")` — кома ставить пробіл між значеннями."],
	clue: "Сеанс зв'язку триває 2 год 15 хв."
});
var temperature = program$2({
	id: "temperature",
	title: "Датчик температури",
	story: [{
		speaker: "captain",
		text: "У модулі оранжереї зламалася сигналізація. Рослинам добре від 10 до 30 градусів."
	}, {
		speaker: "robot",
		text: "Програма має сама вирішувати, що вивести. Для цього є команда `if`."
	}],
	task: "Програма читає ціле число (температуру). Якщо вона більша за 30, виводить `Перегрів!`, якщо менша за 10 — `Холодно!`, а інакше — `Норма`.",
	solution: "t = int(input())\nif t > 30:\n    print(\"Перегрів!\")\nif t < 10:\n    print(\"Холодно!\")\nif t >= 10 and t <= 30:\n    print(\"Норма\")\n",
	starter: "t = int(input(\"Температура: \"))\n",
	trials: [
		trial$1("Спека 35°", "35", "Перегрів!", "При 35 градусах потрібно вивести `Перегрів!`.", []),
		trial$1("Мороз 5°", "5", "Холодно!", "При 5 градусах потрібно вивести `Холодно!`.", []),
		trial$1("Тепло 20°", "20", "Норма", "При 20 градусах усе гаразд: потрібно вивести `Норма`.", [{
			output: "Перегрів!\nНорма",
			why: "Програма вивела два слова. `Норма` має виводитися лише тоді, коли температура від 10 до 30: `if t >= 10 and t <= 30:`."
		}]),
		trial$1("Рівно 30°", "30", "Норма", "30 градусів — це ще норма: перегрів буде лише тоді, коли більше за 30. Використай `>`, а не `>=`.", []),
		trial$1("Рівно 10°", "10", "Норма", "10 градусів — це ще норма: холодно буде лише тоді, коли менше за 10. Використай `<`, а не `<=`.", [])
	],
	mustUse: ["if"],
	hints: [
		"Почни з `if t > 30:` і з відступом напиши `print(\"Перегрів!\")`.",
		"Друга перевірка — `if t < 10:`. Третя має бути правдивою, коли температура від 10 до 30: `if t >= 10 and t <= 30:`.",
		"Не забувай про двокрапку в кінці рядка з `if` і про відступ у 4 пробіли."
	],
	clue: "Сигналізація оранжереї знову працює."
});
var password = program$2({
	id: "password",
	title: "Пароль шлюзу",
	story: [{
		speaker: "captain",
		text: "Шлюз до відкритого космосу має відкриватися лише за паролем `зоря`."
	}, {
		speaker: "robot",
		text: "Щоб порівняти два значення, пиши `==` (два знаки рівності). Один знак `=` лише кладе значення в змінну."
	}],
	task: "Програма читає пароль. Якщо це `зоря`, вона виводить `Шлюз відкрито`, а інакше — `Доступ заборонено`.",
	solution: "p = input()\nif p == \"зоря\":\n    print(\"Шлюз відкрито\")\nelse:\n    print(\"Доступ заборонено\")\n",
	starter: "p = input(\"Пароль: \")\n",
	trials: [
		trial$1("Правильний пароль", "зоря", "Шлюз відкрито", "З правильним паролем `зоря` шлюз має відкритися.", []),
		trial$1("Пароль 1234", "1234", "Доступ заборонено", "З чужим паролем шлюз має лишитися зачиненим.", []),
		trial$1("Пароль «Зоря» з великої літери", "Зоря", "Доступ заборонено", "Для Python «Зоря» і «зоря» — різні рядки. Пароль має збігатися точно.", [])
	],
	mustUse: ["if", "else"],
	hints: ["Порівняй змінну з паролем: `if p == \"зоря\":`.", "Пароль — це текст, тому він у лапках. А `int()` тут не потрібен."],
	clue: "Шлюз відкривається лише за паролем."
});
var countdown = program$2({
	id: "countdown",
	title: "Зворотний відлік",
	story: [{
		speaker: "captain",
		text: "До Мрії летить вантажний корабель. Перед стикуванням потрібен зворотний відлік."
	}, {
		speaker: "robot",
		text: "`range` вміє рахувати й назад: `range(5, 0, -1)` дає 5, 4, 3, 2, 1."
	}],
	task: "Програма читає число n і виводить числа від n до 1 (кожне в окремому рядку), а потім `Старт!`.",
	solution: "n = int(input())\nfor i in range(n, 0, -1):\n    print(i)\nprint(\"Старт!\")\n",
	starter: "n = int(input(\"Відлік від: \"))\n",
	trials: [
		trial$1("Відлік від 3", "3", "3\n2\n1\nСтарт!", "Потрібні числа 3, 2, 1, а тоді `Старт!` один раз.", [
			{
				output: "3\nСтарт!\n2\nСтарт!\n1\nСтарт!",
				why: "`Старт!` виводиться в кожному кроці циклу. Напиши цей `print` без відступу, після циклу."
			},
			{
				output: "3\n2\n1\n0\nСтарт!",
				why: "Відлік має закінчитися на 1, без 0. У `range` останнє число не входить: `range(n, 0, -1)`."
			},
			{
				output: "1\n2\n3\nСтарт!",
				why: "Відлік іде вгору, а треба вниз. Використай `range(n, 0, -1)`."
			}
		]),
		trial$1("Відлік від 5", "5", "5\n4\n3\n2\n1\nСтарт!", "Потрібні числа від 5 до 1, а тоді `Старт!`.", []),
		trial$1("Відлік від 1", "1", "1\nСтарт!", "Від 1 відлік короткий: `1`, а тоді `Старт!`.", [])
	],
	mustUse: ["for"],
	hints: ["Цикл `for i in range(n, 0, -1):` дає числа від n до 1.", "`print(\"Старт!\")` пиши без відступу, після циклу, щоб він спрацював один раз."],
	clue: "Вантажний корабель пристикувався."
});
var cargo = program$2({
	id: "cargo",
	title: "Вантаж корабля",
	story: [{
		speaker: "robot",
		text: "Корабель привіз кілька контейнерів. Спершу введуть, скільки їх, а тоді — масу кожного. Капітан хоче знати загальну масу."
	}],
	task: "Програма читає число n, а потім n чисел (маси контейнерів, кожна в окремому рядку). Виведи загальну масу.",
	solution: "n = int(input())\ntotal = 0\nfor i in range(n):\n    total = total + int(input())\nprint(total)\n",
	starter: "n = int(input(\"Контейнерів: \"))\ntotal = 0\n",
	trials: [
		trial$1("3 контейнери", "3\n10\n20\n5", "35", "Маса неправильна. Додай масу кожного контейнера до `total`.", [{
			output: "5",
			why: "Програма показала лише останній контейнер. Додавай до суми: `total = total + int(input())`."
		}, {
			output: "0",
			why: "Сума лишилася 0. Усередині циклу читай масу й додавай її до `total`."
		}]),
		trial$1("Один контейнер", "1\n7", "7", "Для одного контейнера сума дорівнює його масі.", []),
		trial$1("4 однакові", "4\n2\n2\n2\n2", "8", "Маса неправильна. Додай масу кожного контейнера до `total`.", [{
			output: "2",
			why: "Програма показала лише останній контейнер. Додавай до суми: `total = total + int(input())`."
		}])
	],
	mustUse: ["for"],
	hints: [
		"Цикл `for i in range(n):` повториться n разів — стільки, скільки контейнерів.",
		"У тілі циклу читай масу й додавай її: `total = total + int(input())`.",
		"`print(total)` пиши після циклу, без відступу."
	],
	clue: "Вантаж корабля зважено."
});
var orbit = {
	kind: "answer",
	id: "orbit",
	title: "Висота орбіти",
	story: [{
		speaker: "captain",
		text: "Станція щодня трохи знижується, на 2 км. Програма рахує висоту через 10 днів."
	}, {
		speaker: "robot",
		text: "Зміни програму так, щоб вона порахувала висоту через 30 днів."
	}],
	question: "Якою буде висота станції через 30 днів? Впиши число кілометрів.",
	starter: "height = 400\nfor day in range(10):\n    height = height - 2\nprint(height)\n",
	accepted: ["340", "340 км"],
	hints: ["Запусти програму: вона показує висоту через 10 днів.", "Зміни `range(10)` на `range(30)` і запусти ще раз."],
	clue: "Через 30 днів станції треба підняти орбіту: висота буде 340 км."
};
var mirror = program$2({
	id: "mirror",
	title: "Дзеркальний шифр",
	story: [{
		speaker: "captain",
		text: "Земля передає секретні повідомлення задом наперед. Нам потрібен розшифровувач."
	}, {
		speaker: "robot",
		text: "Цикл `for` уміє йти по літерах рядка: `for ch in s:`. Якщо кожну нову літеру ставити на початок, рядок перевернеться."
	}],
	task: "Програма читає рядок і виводить його задом наперед. Наприклад, для `мрія` — `яірм`.",
	solution: "s = input()\nr = \"\"\nfor ch in s:\n    r = ch + r\nprint(r)\n",
	starter: "s = input(\"Повідомлення: \")\nr = \"\"\n",
	trials: [
		trial$1("Слово мрія", "мрія", "яірм", "Літери мають іти у зворотному порядку.", [{
			output: "мрія",
			why: "Рядок не перевернувся. Став кожну літеру на початок: `r = ch + r`, а не `r = r + ch`."
		}]),
		trial$1("Слово кит", "кит", "тик", "Літери мають іти у зворотному порядку.", []),
		trial$1("Два слова", "ой ні", "ін йо", "Пробіл — теж символ, він також має опинитися на своєму місці.", [])
	],
	mustUse: ["for"],
	hints: ["Почни з порожнього рядка `r = \"\"` і пройди по літерах: `for ch in s:`.", "У тілі циклу: `r = ch + r`. А `print(r)` — після циклу."],
	clue: "Розшифровувач готовий."
});
var spaceStation = {
	id: "space-station",
	title: "Космічна станція «Мрія»",
	summary: "Ти новий бортовий програміст орбітальної станції. Налагодь зв'язок із Землею, порахуй запаси, полагодь сигналізацію, шлюз і розшифровувач — і все це програмами на Python.",
	file: "станція.py",
	chapters: [
		{
			id: "contact",
			fits: [
				"5-20",
				"5-21",
				"7-8"
			],
			title: "Зв'язок із Землею",
			topics: "print, арифметика",
			steps: [
				{
					kind: "lesson",
					id: "print-lesson",
					title: "Перша програма",
					story: [{
						speaker: "robot",
						text: "Привіт! Я Біт, робот станції. Навчу тебе говорити з бортовим комп'ютером мовою Python."
					}],
					explain: [
						"`print()` виводить на екран те, що в дужках. Текст береться в лапки, а числа й обчислення — без лапок.",
						"Python рахує, як калькулятор: `+` додає, `-` віднімає, `*` множить, `/` ділить. `print(2 + 3)` виведе `5`, а `print(\"2 + 3\")` — сам текст `2 + 3`.",
						"Кожен `print` починає новий рядок. Через кому можна вивести кілька значень: Python поставить між ними пробіл."
					],
					syntax: "print(\"текст\")\nprint(число або вираз)",
					notes: [
						{
							code: "print(\"Привіт\")",
							text: "Виводить текст `Привіт`."
						},
						{
							code: "print(7 * 6)",
							text: "Виводить результат множення: `42`."
						},
						{
							code: "print(\"Разом:\", 5)",
							text: "Виводить `Разом: 5` — кома додає пробіл."
						}
					],
					example: "print(\"Бортовий комп'ютер увімкнено\")\nprint(\"2 + 3 =\", 2 + 3)\n",
					teaches: ["print"]
				},
				greeting,
				water
			]
		},
		{
			id: "computer",
			fits: [
				"5-22",
				"5-23",
				"6-18",
				"7-8"
			],
			title: "Бортовий комп'ютер",
			topics: "змінні, input, int, //, %",
			steps: [
				{
					kind: "lesson",
					id: "input-lesson",
					title: "Змінні та введення",
					story: [{
						speaker: "robot",
						text: "Щоб програма працювала з різними даними, вона має питати їх у людини."
					}],
					explain: [
						"Змінна — це коробка з назвою, у якій лежить значення: `fuel = 25`. Потім назву можна використовувати замість значення.",
						"`input()` чекає, доки людина щось введе, і повертає це як текст (рядок). Текст у дужках — підказка для людини: `input(\"Ім'я: \")`.",
						"Щоб рахувати з введеним числом, перетвори текст на ціле число: `int(input())`. Інакше `\"7\" + \"3\"` дасть `\"73\"`.",
						"`//` ділить націло, а `%` дає остачу: `17 // 5` — це `3`, а `17 % 5` — це `2`."
					],
					syntax: "змінна = input(\"Підказка: \")\nчисло = int(input())",
					notes: [
						{
							code: "name = input()",
							text: "Кладе в `name` те, що ввела людина (текст)."
						},
						{
							code: "n = int(input())",
							text: "Кладе в `n` введене ціле число."
						},
						{
							code: "a + b",
							text: "Для чисел — сума, для рядків — склеювання."
						},
						{
							code: "17 // 5, 17 % 5",
							text: "Ділення націло (`3`) та остача (`2`)."
						}
					],
					example: "name = input(\"Як тебе звати? \")\nage = int(input(\"Скільки тобі років? \"))\nprint(\"Привіт,\", name)\nprint(\"Через 10 років тобі буде\", age + 10)\n",
					teaches: ["input", "int"]
				},
				hello,
				fuel,
				session
			]
		},
		{
			id: "alarm",
			fits: [
				"5-26",
				"5-27",
				"5-28",
				"7-9",
				"8-15"
			],
			title: "Сигналізація",
			topics: "if, else, порівняння, and",
			steps: [
				{
					kind: "lesson",
					id: "if-lesson",
					title: "Умови",
					story: [{
						speaker: "robot",
						text: "Бортовий комп'ютер має реагувати по-різному: коли все гаразд і коли щось не так."
					}],
					explain: [
						"`if` виконує рядки з відступом лише тоді, коли умова правдива. `else` виконується, коли умова хибна.",
						"Якщо варіантів більше двох, напиши кілька команд `if` поспіль. Умови можна поєднувати: `and` — обидві правдиві, `or` — хоча б одна.",
						"Порівняння: `>` більше, `<` менше, `>=` не менше, `<=` не більше, `==` дорівнює, `!=` не дорівнює.",
						"Не забувай двокрапку в кінці рядка з `if` і `else` і відступ у 4 пробіли в наступних рядках."
					],
					syntax: "if умова:\n    дії\nelse:\n    дії",
					notes: [
						{
							code: "if x > 0:",
							text: "Якщо `x` більше за нуль…"
						},
						{
							code: "else:",
							text: "…а інакше."
						},
						{
							code: "if x > 0 and x < 10:",
							text: "Якщо `x` від 1 до 9."
						}
					],
					example: "level = int(input(\"Рівень кисню, %: \"))\nif level < 20:\n    print(\"Тривога!\")\nelse:\n    print(\"Кисню досить\")\nif level >= 20 and level < 50:\n    print(\"Але краще перевірити балони\")\n",
					teaches: [
						"if",
						"else",
						"and",
						"or",
						"not"
					]
				},
				temperature,
				password
			]
		},
		{
			id: "countdown",
			fits: [
				"5-29",
				"6-19",
				"8-18"
			],
			title: "Зворотний відлік",
			topics: "for, range",
			steps: [
				{
					kind: "lesson",
					id: "for-lesson",
					title: "Цикл for",
					story: [{
						speaker: "robot",
						text: "Якщо дію треба повторити багато разів, не пиши її багато разів — скористайся циклом."
					}],
					explain: [
						"`for i in range(5):` повторює рядки з відступом 5 разів. Змінна `i` по черзі дорівнює 0, 1, 2, 3, 4.",
						"`range(1, 6)` дає числа від 1 до 5: останнє число в `range` не входить.",
						"`range(10, 0, -2)` рахує назад із кроком 2: 10, 8, 6, 4, 2.",
						"Щоб накопичити суму, заведи змінну до циклу (`total = 0`) і додавай до неї в циклі: `total = total + x`."
					],
					syntax: "for i in range(початок, кінець, крок):\n    дії",
					notes: [
						{
							code: "range(3)",
							text: "0, 1, 2"
						},
						{
							code: "range(1, 4)",
							text: "1, 2, 3"
						},
						{
							code: "range(3, 0, -1)",
							text: "3, 2, 1"
						}
					],
					example: "for i in range(1, 6):\n    print(\"Модуль\", i, \"перевірено\")\nprint(\"Усі модулі в нормі\")\n",
					teaches: [
						"for",
						"in",
						"range"
					]
				},
				countdown,
				cargo,
				orbit
			]
		},
		{
			id: "cipher",
			title: "Шифр",
			fits: ["5-29", "9-12"],
			topics: "for по літерах рядка",
			steps: [
				{
					kind: "lesson",
					id: "word-loop-lesson",
					title: "Цикл по літерах",
					story: [{
						speaker: "robot",
						text: "Цикл `for` уміє ходити не лише по числах, а й по літерах слова."
					}],
					explain: [
						"`for ch in s:` проходить по літерах рядка `s`: змінна `ch` по черзі дорівнює кожній літері.",
						"`+` склеює рядки: `\"ab\" + \"c\"` дає `\"abc\"`, а `\"c\" + \"ab\"` дає `\"cab\"`.",
						"`\"\"` — порожній рядок. З нього зручно починати, щоб потім дописувати літери в циклі."
					],
					syntax: "for ch in s:\n    дії",
					notes: [
						{
							code: "for ch in \"Мрія\":",
							text: "`ch` по черзі: `М`, `р`, `і`, `я`."
						},
						{
							code: "r = r + ch",
							text: "Дописати літеру в кінець."
						},
						{
							code: "r = ch + r",
							text: "Дописати літеру на початок."
						}
					],
					example: "s = \"Мрія\"\nfor ch in s:\n    print(ch, \"*\")\n",
					teaches: []
				},
				mirror,
				{
					kind: "answer",
					id: "message",
					title: "Повідомлення з Землі",
					story: [{
						speaker: "narrator",
						text: "На станцію надходить повідомлення із Землі. Воно записане задом наперед."
					}, {
						speaker: "robot",
						text: "Встав свій розшифровувач у програму й прочитай повідомлення."
					}],
					question: "Що написано в повідомленні?",
					starter: "s = \"!имав ясьтєашип ялмеЗ\"\nprint(s)\n",
					accepted: ["Земля пишається вами!", "Земля пишається вами"],
					hints: ["Додай у програму цикл, що перевертає рядок, як у минулому завданні.", "`r = \"\"`, далі `for ch in s: r = ch + r` і `print(r)`."],
					clue: "Земля передала: «Земля пишається вами!»"
				}
			]
		}
	],
	ending: [{
		speaker: "captain",
		text: "Усі системи станції працюють! Ти справжній бортовий програміст."
	}, {
		speaker: "robot",
		text: "Ти вже знаєш `print`, `input`, умови й цикл `for`. Наступна місія — «Черепашка-художник»."
	}]
};
// src/quests/missions/station-secrets.ts
/**
* Mission «Таємниці станції», after «Космічна станція»: the loop `while` and the letters of a string by number,
* `len`. Each new word has a lesson before the first task that uses it.
*/
var trial = (label, input, output, why, mistakes) => ({
	_tag: "Console",
	label,
	input,
	output,
	why,
	mistakes
});
var program$1 = (s) => ({
	kind: "program",
	...s
});
var airlock = program$1({
	id: "airlock",
	title: "Наполегливий шлюз",
	story: [{
		speaker: "captain",
		text: "Космонавти скаржаться: шлюз питає пароль лише один раз. Він має питати знову й знову, доки не введуть `зоря`."
	}, {
		speaker: "robot",
		text: "Коли невідомо, скільки буде спроб, допоможе `while`: він повторює, доки умова правдива."
	}],
	task: "Програма читає паролі, доки не введуть `зоря`. Після кожного неправильного пароля виводить `Спроба не вдалася`, а після правильного — `Шлюз відкрито`.",
	solution: "p = input()\nwhile p != \"зоря\":\n    print(\"Спроба не вдалася\")\n    p = input()\nprint(\"Шлюз відкрито\")\n",
	starter: "p = input(\"Пароль: \")\n",
	trials: [
		trial("Одразу правильний", "зоря", "Шлюз відкрито", "З правильним паролем шлюз відкривається одразу, без повідомлень про невдалі спроби.", []),
		trial("Дві помилки", "1111\nмрія\nзоря", "Спроба не вдалася\nСпроба не вдалася\nШлюз відкрито", "Після кожного неправильного пароля — `Спроба не вдалася`, а після `зоря` — `Шлюз відкрито`.", [{
			output: "Спроба не вдалася\nШлюз відкрито",
			why: "Програма перевірила лише один неправильний пароль. Читай новий пароль усередині циклу `while`."
		}]),
		trial("П'ять помилок", "a\nb\nc\nd\ne\nзоря", "Спроба не вдалася\nСпроба не вдалася\nСпроба не вдалася\nСпроба не вдалася\nСпроба не вдалася\nШлюз відкрито", "Шлюз має питати стільки разів, скільки потрібно, а не певну кількість разів.", [])
	],
	mustUse: ["while"],
	hints: [
		"Умова циклу: поки пароль не `зоря` — `while p != \"зоря\":`.",
		"У тілі циклу виведи `Спроба не вдалася` і прочитай новий пароль: `p = input()`.",
		"`print(\"Шлюз відкрито\")` пиши після циклу."
	],
	clue: "Шлюз питає пароль, доки його не введуть правильно."
});
var algae = program$1({
	id: "algae",
	title: "Водорості в оранжереї",
	story: [{
		speaker: "robot",
		text: "В оранжереї ростуть водорості для кисню. Їхня маса подвоюється щогодини. Капітан питає: скільки годин чекати, доки маса досягне потрібної?"
	}],
	task: "Програма читає два цілі числа: масу водоростей зараз і потрібну масу. Виведи, скільки годин мине, доки маса стане не меншою за потрібну.",
	solution: "mass = int(input())\ngoal = int(input())\nhours = 0\nwhile mass < goal:\n    mass = mass * 2\n    hours = hours + 1\nprint(hours)\n",
	starter: "mass = int(input(\"Маса зараз: \"))\ngoal = int(input(\"Потрібна маса: \"))\nhours = 0\n",
	trials: [
		trial("Від 1 до 100", "1\n100", "7", "1, 2, 4, 8, 16, 32, 64, 128: потрібно 7 годин.", [{
			output: "6",
			why: "Через 6 годин маса лише 64, а треба 100. Цикл має тривати, доки маса менша за потрібну: `while mass < goal:`."
		}, {
			output: "128",
			why: "Програма вивела масу, а треба кількість годин. Рахуй години в окремій змінній."
		}]),
		trial("Від 3 до 48", "3\n48", "4", "3, 6, 12, 24, 48: маса 48 уже не менша за потрібну, тож 4 години.", [{
			output: "5",
			why: "Коли маса дорівнює потрібній, чекати вже не треба. Умова — `mass < goal`, а не `mass <= goal`."
		}]),
		trial("Уже досить", "50\n20", "0", "Маси вже досить, тож чекати 0 годин: цикл не має виконатися жодного разу.", [])
	],
	mustUse: ["while"],
	hints: ["Поки маса менша за потрібну (`while mass < goal:`), подвоюй її і додавай годину.", "У тілі циклу два рядки: `mass = mass * 2` і `hours = hours + 1`."],
	clue: "Оранжерея дасть досить кисню вже за кілька годин."
});
var callsign = program$1({
	id: "callsign",
	title: "Позивний",
	story: [{
		speaker: "robot",
		text: "Кожен корабель має позивний. Бортовий журнал записує першу літеру позивного, останню й кількість літер."
	}, {
		speaker: "robot",
		text: "Літери рядка мають номери від 0: `s[0]` — перша, `s[-1]` — остання. А `len(s)` — довжина."
	}],
	task: "Програма читає позивний і виводить три рядки: першу літеру, останню літеру й кількість літер.",
	solution: "s = input()\nprint(s[0])\nprint(s[-1])\nprint(len(s))\n",
	starter: "s = input(\"Позивний: \")\n",
	trials: [
		trial("Позивний Сокіл", "Сокіл", "С\nл\n5", "Для «Сокіл» потрібно: `С`, `л` і `5`.", [{
			output: "о\nл\n5",
			why: "Номери літер починаються з 0. Перша літера — `s[0]`, а не `s[1]`."
		}]),
		trial("Позивний Орбіта", "Орбіта", "О\nа\n6", "Для «Орбіта» потрібно: `О`, `а` і `6`.", []),
		trial("Позивний Я", "Я", "Я\nЯ\n1", "Коли в позивному одна літера, вона й перша, і остання.", [])
	],
	mustUse: ["len"],
	hints: ["Перша літера — `s[0]`, остання — `s[-1]`.", "Кількість літер дає `len(s)`."],
	clue: "Позивні кораблів записано в журнал."
});
var stationSecrets = {
	id: "station-secrets",
	title: "Таємниці станції",
	summary: "Продовження «Космічної станції»: шлюз, що питає пароль без кінця, водорості, що ростуть щогодини, і журнал позивних. Тут ти навчишся циклу `while` і роботи з літерами рядка.",
	file: "таємниці.py",
	chapters: [{
		id: "airlock",
		fits: [
			"6-21",
			"6-22",
			"8-19"
		],
		title: "Шлюз",
		topics: "while",
		steps: [
			{
				kind: "lesson",
				id: "while-lesson",
				title: "Цикл while",
				story: [{
					speaker: "robot",
					text: "Буває, що наперед невідомо, скільки разів повторювати. Тоді потрібен `while`."
				}],
				explain: [
					"`while умова:` повторює рядки з відступом, доки умова правдива. Щойно вона стане хибною, програма йде далі.",
					"Усередині циклу щось має змінюватися, інакше цикл ніколи не закінчиться. Тренажер зупинить таку програму через 5 секунд.",
					"`!=` означає «не дорівнює»: `while p != \"зоря\":` — поки пароль не `зоря`."
				],
				syntax: "while умова:\n    дії",
				notes: [{
					code: "while x < 100:",
					text: "Повторювати, доки `x` менше за 100."
				}, {
					code: "x = x * 2",
					text: "Зміна всередині циклу, яка колись зробить умову хибною."
				}],
				teaches: ["while"],
				example: "fuel = 100\nday = 0\nwhile fuel > 30:\n    fuel = fuel - 15\n    day = day + 1\nprint(\"Пального вистачить на\", day, \"днів\")\n"
			},
			airlock,
			algae
		]
	}, {
		id: "callsign",
		fits: ["9-12"],
		title: "Позивні",
		topics: "len, номери літер",
		steps: [{
			kind: "lesson",
			id: "string-lesson",
			title: "Літери за номерами",
			story: [{
				speaker: "robot",
				text: "У рядку кожна літера має свій номер. Це знадобиться для журналу позивних."
			}],
			explain: ["`len(s)` — кількість символів у рядку `s` (пробіли теж рахуються).", "Кожна літера має номер (індекс) від 0: `s[0]` — перша літера, `s[1]` — друга, а `s[-1]` — остання."],
			syntax: "len(s)\ns[0], s[-1]",
			notes: [
				{
					code: "len(\"Мрія\")",
					text: "`4`"
				},
				{
					code: "\"Мрія\"[0]",
					text: "`М`"
				},
				{
					code: "\"Мрія\"[-1]",
					text: "`я`"
				}
			],
			example: "s = \"Мрія\"\nprint(\"Літер:\", len(s))\nprint(\"Перша:\", s[0])\nprint(\"Остання:\", s[-1])\n",
			teaches: ["len", "<index>"]
		}, callsign]
	}],
	ending: [{
		speaker: "captain",
		text: "Ти розкрив усі таємниці станції. Таких програмістів на борту ще не було!"
	}, {
		speaker: "robot",
		text: "Тепер ти знаєш `while`, `len` і номери літер. Наступна місія — «Ігрова студія»."
	}]
};
// src/quests/missions/turtle-artist.ts
/**
* Mission «Черепашка-художник», after «Космічна станція»: the turtle draws on the wall of the station. Lines and
* turns, colours and fills, loops that draw figures, and nested loops. The trainer checks the drawing: the lines,
* their lengths, the colours and the fills.
*/
var lines = (length, count) => ({
	_tag: "Lines",
	length,
	count
});
var fill = (color) => ({
	_tag: "Fill",
	color
});
var dots = (count) => ({
	_tag: "Dots",
	count
});
var noLines = { _tag: "NoLines" };
var drawing = (label, input, expect, why) => ({
	_tag: "Drawing",
	label,
	input,
	expect,
	why
});
var program = (s) => ({
	kind: "program",
	...s
});
var square = program({
	id: "square",
	title: "Рамка для картини",
	story: [{
		speaker: "robot",
		text: "Капітан хоче розмалювати стіну кают-компанії. Почнемо з рамки: квадрат зі стороною 100 кроків."
	}, {
		speaker: "robot",
		text: "Черепашка йде вперед на `forward`, а повертає на `left` або `right`. У квадрата всі кути по 90 градусів."
	}],
	task: "Намалюй квадрат зі стороною 100.",
	solution: "import turtle\n\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)\n",
	starter: "import turtle\n\nturtle.forward(100)\nturtle.left(90)\n",
	trials: [drawing("Квадрат 100", "", [lines(100, 4)], "У квадрата 4 сторони по 100 кроків, а після кожної сторони черепашка повертає на 90 градусів.")],
	mustUse: ["forward"],
	hints: ["Сторона — `turtle.forward(100)`, поворот — `turtle.left(90)`.", "Повтори «сторона і поворот» 4 рази."],
	clue: "Рамка на стіні готова."
});
var stars = program({
	id: "constellation",
	title: "Сузір'я",
	story: [{
		speaker: "robot",
		text: "У рамці буде нічне небо. Поставимо три зорі, але без ліній між ними."
	}, {
		speaker: "robot",
		text: "Підніми перо `up()`, перейди `goto(x, y)`, а тоді постав зірку `dot(10)`."
	}],
	task: "Постав три крапки `dot` у різних місцях і не намалюй жодної лінії між ними.",
	solution: "import turtle\n\nturtle.up()\nturtle.goto(-80, 60)\nturtle.dot(10)\nturtle.goto(0, 100)\nturtle.dot(10)\nturtle.goto(70, 40)\nturtle.dot(10)\n",
	starter: "import turtle\n\nturtle.up()\nturtle.goto(-80, 60)\n",
	trials: [drawing("Три зорі", "", [dots(3)], "Потрібно три крапки: `turtle.dot(10)` три рази в різних місцях."), drawing("Без ліній", "", [noLines], "Між зорями не має бути ліній: перед `goto` підніми перо `turtle.up()`.")],
	mustUse: ["dot", "goto"],
	hints: ["Спочатку `turtle.up()`, щоб черепашка не малювала, коли йде.", "Для кожної зорі: `turtle.goto(x, y)` і `turtle.dot(10)`."],
	clue: "На небі засяяли три зорі."
});
var sun = program({
	id: "sun",
	title: "Сонце",
	story: [{
		speaker: "robot",
		text: "Над обрієм зійде сонце: жовте коло, зафарбоване всередині."
	}, {
		speaker: "robot",
		text: "Те, що черепашка намалює між `begin_fill()` і `end_fill()`, буде зафарбоване кольором `fillcolor`."
	}],
	task: "Намалюй коло радіусом 50 і зафарбуй його жовтим кольором (`\"yellow\"`).",
	solution: "import turtle\n\nturtle.color(\"orange\")\nturtle.fillcolor(\"yellow\")\nturtle.begin_fill()\nturtle.circle(50)\nturtle.end_fill()\n",
	starter: "import turtle\n\nturtle.fillcolor(\"yellow\")\n",
	trials: [drawing("Жовте сонце", "", [fill("yellow")], "Задай `turtle.fillcolor(\"yellow\")`, а коло малюй між `turtle.begin_fill()` і `turtle.end_fill()`.")],
	mustUse: [
		"begin_fill",
		"end_fill",
		"circle"
	],
	hints: ["Коло радіусом 50 — `turtle.circle(50)`.", "Перед колом — `turtle.begin_fill()`, після — `turtle.end_fill()`."],
	clue: "Сонце зійшло над станцією."
});
var flag = program({
	id: "flag",
	title: "Прапор",
	story: [{
		speaker: "captain",
		text: "На стіні має бути наш прапор: синя смуга згори, жовта знизу."
	}, {
		speaker: "robot",
		text: "Кожна смуга — прямокутник 200 на 60, зафарбований своїм кольором."
	}],
	task: "Намалюй прапор: синій (`\"blue\"`) прямокутник 200×60, а під ним жовтий (`\"yellow\"`) прямокутник 200×60.",
	solution: "import turtle\n\nturtle.fillcolor(\"blue\")\nturtle.begin_fill()\nturtle.forward(200)\nturtle.left(90)\nturtle.forward(60)\nturtle.left(90)\nturtle.forward(200)\nturtle.left(90)\nturtle.forward(60)\nturtle.left(90)\nturtle.end_fill()\n\nturtle.fillcolor(\"yellow\")\nturtle.begin_fill()\nturtle.forward(200)\nturtle.right(90)\nturtle.forward(60)\nturtle.right(90)\nturtle.forward(200)\nturtle.right(90)\nturtle.forward(60)\nturtle.right(90)\nturtle.end_fill()\n",
	starter: "import turtle\n\nturtle.fillcolor(\"blue\")\nturtle.begin_fill()\n",
	trials: [drawing("Синя смуга", "", [fill("blue")], "Верхню смугу зафарбуй кольором `\"blue\"`."), drawing("Жовта смуга", "", [fill("yellow")], "Нижню смугу зафарбуй кольором `\"yellow\"`.")],
	mustUse: ["begin_fill", "end_fill"],
	hints: [
		"Прямокутник: 200 вперед, поворот на 90, 60 вперед, поворот, і ще раз так само.",
		"Синю смугу малюй, повертаючи ліворуч (`left`), а жовту — праворуч (`right`): тоді вона буде під синьою.",
		"Перед кожною смугою задай свій `fillcolor` і огорни смугу в `begin_fill()` та `end_fill()`."
	],
	clue: "Прапор майорить на стіні станції."
});
var hexagon = program({
	id: "hexagon",
	title: "Соти",
	story: [{
		speaker: "robot",
		text: "В оранжереї живуть бджоли. Їхні соти — шестикутники."
	}, {
		speaker: "robot",
		text: "Шість однакових сторін і шість однакових поворотів — це робота для циклу `for`."
	}],
	task: "Намалюй шестикутник зі стороною 80 за допомогою циклу `for`. Кут повороту шестикутника — 60 градусів.",
	solution: "import turtle\n\nturtle.speed(0)\nfor i in range(6):\n    turtle.forward(80)\n    turtle.left(60)\nturtle.hideturtle()\n",
	starter: "import turtle\n\n",
	trials: [drawing("Шестикутник 80", "", [lines(80, 6)], "У шестикутника 6 сторін по 80, а повертати після кожної треба на 60 градусів.")],
	mustUse: ["for"],
	hints: ["`for i in range(6):` повторить рядки з відступом 6 разів.", "У тілі циклу: `turtle.forward(80)` і `turtle.left(60)`."],
	clue: "Бджоли мають нові соти."
});
var star = program({
	id: "star",
	title: "Зірка",
	story: [{
		speaker: "robot",
		text: "Над прапором засяє п'ятикутна зірка. Її кут повороту — 144 градуси."
	}],
	task: "Намалюй п'ятикутну зірку зі стороною 150 за допомогою циклу `for`.",
	solution: "import turtle\n\nturtle.color(\"gold\")\nfor i in range(5):\n    turtle.forward(150)\n    turtle.right(144)\n",
	starter: "import turtle\n\n",
	trials: [drawing("Зірка 150", "", [lines(150, 5)], "У зірки 5 променів-ліній по 150, поворот після кожної — 144 градуси.")],
	mustUse: ["for"],
	hints: ["Цикл на 5 повторів: `for i in range(5):`.", "У тілі: `turtle.forward(150)` і `turtle.right(144)`."],
	clue: "Зірка засяяла над прапором."
});
var polygon = program({
	id: "polygon",
	title: "Будь-який багатокутник",
	story: [{
		speaker: "captain",
		text: "Інженерам треба вікна різної форми: то трикутні, то восьмикутні."
	}, {
		speaker: "robot",
		text: "Нехай програма спитає кількість сторін. Повний оберт — 360 градусів, тож поворот — `360 / n`."
	}],
	task: "Програма читає ціле число `n` і малює правильний багатокутник з `n` сторонами по 50.",
	solution: "import turtle\n\nn = int(input())\nfor i in range(n):\n    turtle.forward(50)\n    turtle.left(360 / n)\n",
	starter: "import turtle\n\nn = int(input(\"Скільки сторін? \"))\n",
	trials: [
		drawing("Трикутник", "3", [lines(50, 3)], "Для `n = 3` потрібно 3 сторони по 50."),
		drawing("П'ятикутник", "5", [lines(50, 5)], "Для `n = 5` потрібно 5 сторін по 50: кількість повторів залежить від `n`."),
		drawing("Восьмикутник", "8", [lines(50, 8)], "Для `n = 8` потрібно 8 сторін по 50, а поворот — `360 / 8`.")
	],
	mustUse: ["for", "input"],
	hints: ["Повторів стільки, скільки сторін: `for i in range(n):`.", "Поворот після кожної сторони — `turtle.left(360 / n)`."],
	clue: "Вікна будь-якої форми тепер креслить програма."
});
var squares = program({
	id: "squares",
	title: "Ряд ілюмінаторів",
	story: [{
		speaker: "robot",
		text: "Уздовж коридору — п'ять квадратних ілюмінаторів зі стороною 40, а між ними проміжки."
	}, {
		speaker: "robot",
		text: "Один цикл малює квадрат, а другий, зовнішній, повторює квадрати. Це вкладені цикли."
	}],
	task: "Намалюй 5 квадратів зі стороною 40 в один ряд. Між квадратами переходь з піднятим пером на 60 кроків.",
	solution: "import turtle\n\nturtle.speed(0)\nfor k in range(5):\n    for i in range(4):\n        turtle.forward(40)\n        turtle.left(90)\n    turtle.penup()\n    turtle.forward(60)\n    turtle.pendown()\n",
	starter: "import turtle\n\nfor k in range(5):\n    # тут намалюй квадрат і перейди далі\n    turtle.forward(40)\n",
	trials: [drawing("П'ять квадратів", "", [lines(40, 20)], "5 квадратів по 4 сторони — це 20 сторін по 40. Між квадратами перо підняте: `penup()`, а потім `pendown()`.")],
	mustUse: [
		"for",
		"penup",
		"pendown"
	],
	hints: ["Внутрішній цикл `for i in range(4):` малює один квадрат.", "Після квадрата, у зовнішньому циклі: `turtle.penup()`, `turtle.forward(60)`, `turtle.pendown()`."],
	clue: "Ілюмінатори в коридорі на місці."
});
var turtleArtist = {
	id: "turtle-artist",
	title: "Черепашка-художник",
	summary: "Робот Біт і черепашка розмальовують стіни станції: рамка, сузір'я, сонце, прапор, соти й зірка. Тут ти навчишся черепашачої графіки, кольорів і заливки, а цикли малюватимуть за тебе.",
	file: "малюнок.py",
	chapters: [
		{
			id: "first-lines",
			fits: ["5-24"],
			title: "Перші лінії",
			topics: "forward, left, goto, dot",
			steps: [
				{
					kind: "lesson",
					id: "turtle-lesson",
					title: "Черепашача графіка",
					story: [{
						speaker: "robot",
						text: "Знайомся: черепашка. Вона ходить полем і лишає слід пером."
					}],
					explain: [
						"`import turtle` підключає модуль черепашки. Після цього всі її команди пишемо з `turtle.` на початку.",
						"Черепашка стартує в центрі поля (0, 0) і дивиться праворуч. `forward(100)` — 100 кроків уперед, `back(50)` — назад.",
						"`left(90)` і `right(90)` повертають на 90 градусів ліворуч і праворуч.",
						"`up()` піднімає перо, тоді черепашка ходить без сліду, а `down()` опускає його знову.",
						"`goto(x, y)` веде черепашку в точку, `home()` — у центр. `circle(50)` малює коло радіусом 50, `dot(10)` — крапку, а `width(3)` робить лінію товщою."
					],
					syntax: "import turtle\nturtle.forward(кроки)\nturtle.left(градуси)",
					notes: [
						{
							code: "turtle.forward(100)",
							text: "100 кроків уперед"
						},
						{
							code: "turtle.right(90)",
							text: "Поворот праворуч на 90°"
						},
						{
							code: "turtle.up()",
							text: "Підняти перо"
						},
						{
							code: "turtle.goto(0, 100)",
							text: "Перейти в точку (0, 100)"
						},
						{
							code: "turtle.circle(50)",
							text: "Коло радіусом 50"
						}
					],
					teaches: [
						"import",
						"turtle",
						"forward",
						"back",
						"left",
						"right",
						"up",
						"down",
						"goto",
						"home",
						"circle",
						"dot",
						"width"
					],
					example: "import turtle\n\nturtle.width(3)\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(50)\nturtle.up()\nturtle.goto(-100, -50)\nturtle.down()\nturtle.circle(40)\nturtle.dot(10)\n"
				},
				square,
				stars
			]
		},
		{
			id: "colours",
			fits: ["5-25"],
			title: "Кольори",
			topics: "color, begin_fill, end_fill",
			steps: [
				{
					kind: "lesson",
					id: "colour-lesson",
					title: "Колір і заливка",
					story: [{
						speaker: "robot",
						text: "Чорно-білий малюнок — нудно. Додамо кольорів!"
					}],
					explain: [
						"`color(\"red\")` задає колір пера. Кольори пишемо англійською: `\"red\"`, `\"blue\"`, `\"yellow\"`, `\"green\"`.",
						"`fillcolor(\"yellow\")` задає колір заливки.",
						"Фігура, яку черепашка намалює між `begin_fill()` і `end_fill()`, буде зафарбована.",
						"`bgcolor(\"lightblue\")` фарбує тло всього поля."
					],
					syntax: "turtle.fillcolor(колір)\nturtle.begin_fill()\n...\nturtle.end_fill()",
					notes: [
						{
							code: "turtle.color(\"red\")",
							text: "Червоне перо"
						},
						{
							code: "turtle.fillcolor(\"green\")",
							text: "Зелена заливка"
						},
						{
							code: "turtle.begin_fill()",
							text: "Почати фігуру для заливки"
						},
						{
							code: "turtle.end_fill()",
							text: "Закінчити й зафарбувати"
						}
					],
					teaches: [
						"color",
						"fillcolor",
						"begin_fill",
						"end_fill",
						"bgcolor"
					],
					example: "import turtle\n\nturtle.bgcolor(\"lightblue\")\nturtle.color(\"darkgreen\")\nturtle.fillcolor(\"green\")\nturtle.begin_fill()\nturtle.circle(60)\nturtle.end_fill()\n"
				},
				sun,
				flag
			]
		},
		{
			id: "loop-drawings",
			fits: ["5-30"],
			title: "Цикли малюють",
			topics: "for, speed, hideturtle",
			steps: [
				{
					kind: "lesson",
					id: "draw-loop-lesson",
					title: "Цикл замість повторів",
					story: [{
						speaker: "robot",
						text: "Квадрат ти малював, повторюючи ті самі рядки. Цикл `for` зробить це коротше."
					}],
					explain: [
						"Якщо фігура має однакові сторони, «сторона і поворот» повторюються. Їх пишемо в тілі `for i in range(n):`.",
						"Щоб фігура замкнулася, усі повороти разом мають дати 360 градусів: поворот — `360 / n`.",
						"`speed(0)` — найшвидша черепашка, `speed(1)` — найповільніша. `hideturtle()` ховає черепашку, коли малюнок готовий."
					],
					syntax: "for i in range(n):\n    turtle.forward(сторона)\n    turtle.left(360 / n)",
					notes: [{
						code: "turtle.speed(0)",
						text: "Малювати якнайшвидше"
					}, {
						code: "turtle.hideturtle()",
						text: "Сховати черепашку"
					}],
					teaches: ["speed", "hideturtle"],
					example: "import turtle\n\nturtle.speed(0)\nfor i in range(36):\n    turtle.forward(100)\n    turtle.left(170)\nturtle.hideturtle()\n"
				},
				hexagon,
				star,
				polygon
			]
		},
		{
			id: "nested-drawings",
			fits: ["6-19"],
			title: "Вкладені цикли",
			topics: "penup, pendown, цикл у циклі",
			steps: [{
				kind: "lesson",
				id: "nested-lesson",
				title: "Цикл у циклі",
				story: [{
					speaker: "robot",
					text: "Один квадрат — один цикл. А ряд квадратів — цикл, у якому ще один цикл."
				}],
				explain: ["Внутрішній цикл пишемо з подвійним відступом. За кожен повтор зовнішнього циклу внутрішній виконується повністю.", "`penup()` і `pendown()` — те саме, що `up()` і `down()`: підняти й опустити перо."],
				syntax: "for k in range(5):\n    for i in range(4):\n        ...",
				notes: [{
					code: "turtle.penup()",
					text: "Підняти перо"
				}, {
					code: "turtle.pendown()",
					text: "Опустити перо"
				}],
				teaches: ["penup", "pendown"],
				example: "import turtle\n\nturtle.speed(0)\nfor k in range(3):\n    for i in range(3):\n        turtle.forward(60)\n        turtle.left(120)\n    turtle.penup()\n    turtle.forward(80)\n    turtle.pendown()\n"
			}, squares]
		}
	],
	ending: [{
		speaker: "captain",
		text: "Стіни станції ще ніколи не були такими гарними!"
	}, {
		speaker: "robot",
		text: "Ти навчився черепашачої графіки, кольорів і вкладених циклів. Далі — «Таємниці станції»."
	}]
};
// src/quests/missions/index.ts
/**
* The course: all missions in the order that is best to learn Python. A mission uses only what the lessons of the
* missions before it explained. The teacher picks chapters for a school topic by `Chapter.fits`.
*/
var missions = [
	spaceStation,
	turtleArtist,
	stationSecrets,
	gameStudio,
	calculator,
	calculatorPro,
	cafe,
	dataLibrary
];
export { Speakers, TurnEnds, allSteps, answerIsRight, cafe, calculator, calculatorPro, checkMission, checkProgram, currentStep, dataLibrary, emptyProgress, featuresOf, gameStudio, isStepDone, linesOf, makeReport, markSolved, missingWords, missionScore, missions, normalizeAnswer, normalizeOutput, notTaught, runTrial, showsValue, spaceStation, stationSecrets, taskSteps, topicById, topicLabel, topics, trackedWords, turtleArtist, unknownWords, verdictMessage, wordsOf, workerDriver };
