import { A as verdictMessage, C as normalizeAnswer, D as runTrial, E as requirementsOf, M as TurnEnds, N as workerDriver, O as showsValue, S as missingWords, T as passedMarks, _ as missionScore, a as topics, b as checkProgram, c as Speakers, d as checkMission, f as currentStep, g as markSolved, h as makeReport, i as topicLabel, j as wordsOf, k as verdictLine, l as courseTitle, m as isStepDone, n as notTaught, o as trackedWords, p as emptyProgress, r as topicById, s as unknownWords, t as featuresOf, u as allSteps, v as taskSteps, w as normalizeOutput, x as linesOf, y as answerIsRight } from "./curriculum-I5AHJ9Ev.js";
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
var trial$5 = (label, actions, expect, why) => ({
	_tag: "Window",
	label,
	actions,
	expect,
	why
});
var program$5 = (s) => ({
	kind: "program",
	...s
});
/** Clicks on the buttons of the keys, one by one: "12+3=" is 1, 2, +, 3, =. */
var keys = (text) => [...text].map(click);
// src/quests/missions/cafe.ts
/**
* Mission «Кафе «Орбіта»», after the calculators: the student makes the order window of a pizzeria.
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
var size = program$5({
	id: "pizza-size",
	title: "Розмір піци",
	story: [{
		speaker: "client",
		text: "Піцерія «Орбіта» замовила програму, у якій клієнти самі оформлюють замовлення у вікні на екрані."
	}, {
		speaker: "note",
		text: "Розмір піци буває лише один: мала, середня або велика. Для такого вибору є перемикачі `Radiobutton`."
	}],
	task: "Створи вікно замовлення піци з трьома перемикачами `Radiobutton`: `Мала` — 100 грн, `Середня` — 150 грн, `Велика` — 200 грн. Використай спільну змінну `IntVar`, щоб можна було вибрати лише один розмір. Спочатку вибрано `Мала`. Додай кнопку `Замовити` і напис, який показує ціну вибраного розміру.\nПриклад: вибери `Середня`, натисни `Замовити`. Очікуваний результат: 150 грн.",
	solution: SIZE,
	starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Кафе Орбіта\")\nsize = IntVar()\n\nroot.mainloop()\n",
	trials: [
		trial$5("Нічого не вибрали", [click("Замовити")], [shows("100")], "Спочатку має бути вибрано `Мала`: задай `size.set(100)`."),
		trial$5("Середня", [pick("Середня"), click("Замовити")], [shows("150")], "Після вибору `Середня` ціна — 150. Задай перемикачу `value=150` і спільну змінну `variable=size`."),
		trial$5("Велика", [pick("Велика"), click("Замовити")], [shows("200")], "Після вибору `Велика` ціна — 200. Ціну бери з `size.get()`.")
	],
	mustUse: ["Radiobutton", "IntVar"],
	hints: [
		"Усі три розміри є варіантами одного вибору. Подумай, як спільна змінна може зберігати ціну вибраного розміру.",
		"Для кожного Radiobutton задай ту саму змінну size та відповідне value. Початкове значення задай через `size.set(100)`.",
		"У функції кнопки: `price[\"text\"] = f\"Ціна: {size.get()} грн\"`."
	],
	clue: "Кафе приймає замовлення на піцу."
});
var toppings = program$5({
	id: "toppings",
	title: "Начинки",
	story: [{
		speaker: "note",
		text: "До піци можна додати сир і гриби. Можна одне, обидва або нічого. Такий вибір роблять прапорці `Checkbutton`."
	}],
	task: "Створи вікно вибору начинок. Базова ціна піци — 100 грн. Додай два незалежні прапорці `Checkbutton` зі змінними `IntVar`: `Сир` додає 20 грн, `Гриби` додають 30 грн. Спочатку обидва не вибрані. Кнопка `Порахувати` показує загальну ціну в написі.\nПриклад: вибери обидві начинки та натисни `Порахувати`. Очікуваний результат: 150 грн.",
	solution: TOPPINGS,
	starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Кафе Орбіта\")\ncheese = IntVar()\n\nroot.mainloop()\n",
	trials: [
		trial$5("Без начинок", [click("Порахувати")], [shows("100")], "Без начинок піца коштує 100 грн."),
		trial$5("Сир", [pick("Сир"), click("Порахувати")], [shows("120")], "З сиром: 100 + 20 = 120. Коли прапорець вибрано, його змінна дорівнює 1."),
		trial$5("Сир і гриби", [
			pick("Сир"),
			pick("Гриби"),
			click("Порахувати")
		], [shows("150")], "З сиром і грибами: 100 + 20 + 30 = 150. Кожен прапорець перевір окремим `if`.")
	],
	mustUse: ["Checkbutton", "IntVar"],
	hints: [
		"Начинки можна вибирати незалежно. Для кожного прапорця потрібна окрема змінна стану.",
		"У функції почни з `price = 100`, а тоді: `if cheese.get() == 1: price = price + 20`.",
		"Так само для грибів, і в кінці — `total[\"text\"] = f\"Разом: {price} грн\"`."
	],
	clue: "До піци тепер можна додати начинки."
});
var delivery = program$5({
	id: "delivery",
	title: "Доставка",
	story: [{
		speaker: "note",
		text: "Піцу можна замовити з доставкою додому. Доставка коштує 50 грн, але для замовлень від 300 грн вона безкоштовна."
	}, {
		speaker: "note",
		text: "Коли прапорець означає «так» або «ні», зручно взяти `BooleanVar`: його `get()` дає `True` або `False`."
	}],
	task: "Створи поле для цілої суми замовлення в гривнях, прапорець `Checkbutton` із написом `Доставка` та змінною `BooleanVar`, кнопку `Разом` і напис для результату. Якщо доставку вибрано й сума менша за 300 грн, додай 50 грн. Якщо доставку не вибрано або сума становить 300 грн чи більше, ціна не змінюється.\nПриклад: введи `200`, вибери доставку, натисни `Разом`. Очікуваний результат: 250 грн.",
	solution: DELIVERY,
	starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Кафе Орбіта\")\namount = Entry(root)\namount.pack()\n\nroot.mainloop()\n",
	trials: [
		trial$5("200 грн без доставки", [type(1, "200"), click("Разом")], [shows("200")], "Без доставки сума не змінюється."),
		trial$5("200 грн з доставкою", [
			type(1, "200"),
			pick("Доставка"),
			click("Разом")
		], [shows("250")], "З доставкою: 200 + 50 = 250."),
		trial$5("300 грн з доставкою", [
			type(1, "300"),
			pick("Доставка"),
			click("Разом")
		], [shows("300")], "Від 300 грн доставка безкоштовна: умова — `price < 300`.")
	],
	mustUse: ["Checkbutton", "BooleanVar"],
	hints: [
		"Доставка платна лише за одночасного виконання двох умов. Визнач ці умови.",
		"У функції: `price = int(amount.get())`.",
		"Умова: `if delivery.get() and price < 300:` — тоді додай 50."
	],
	clue: "Програма рахує ціну доставки."
});
var piggy = program$5({
	id: "piggy-bank",
	title: "Скарбничка",
	story: [{
		speaker: "note",
		text: "Кухар збирає на нову піч: першого дня кладе 5 грн, другого 10, третього 15, і так щодня на 5 більше."
	}],
	task: "Кухар відкладає першого дня 5 грн, другого — 10 грн, третього — 15 грн. Щодня він відкладає на 5 грн більше, ніж попереднього дня. Створи поле для цілої кількості днів, кнопку `Порахувати` і напис для результату. Після натискання кнопки за допомогою циклу `for` обчисли загальну суму за введену кількість днів.\nПриклад: введи `4`, натисни `Порахувати`. Очікуваний результат: 50 грн (5 + 10 + 15 + 20).",
	solution: PIGGY,
	starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Скарбничка\")\ndays = Entry(root)\ndays.pack()\n\nroot.mainloop()\n",
	trials: [
		trial$5("1 день", [type(1, "1"), click("Порахувати")], [shows("5")], "За один день — 5 грн."),
		trial$5("4 дні", [type(1, "4"), click("Порахувати")], [shows("50")], "За 4 дні: 5 + 10 + 15 + 20 = 50. Додавай гроші кожного дня в циклі `for`."),
		trial$5("10 днів", [type(1, "10"), click("Порахувати")], [shows("275")], "За 10 днів: 5 + 10 + … + 50 = 275.")
	],
	mustUse: ["for"],
	hints: [
		"Подумай, як номер дня пов’язаний із сумою, яку кухар відкладає цього дня. Початкова загальна сума дорівнює нулю.",
		"`for day in range(1, n + 1):` — дні від 1 до `n`. Кожного дня: `money = money + 5 * day`.",
		"Після циклу покажи `money` у написі."
	],
	clue: "Кухар знає, коли купить нову піч."
});
var rocket = program$5({
	id: "rocket-climb",
	title: "Злет ракети",
	story: [{
		speaker: "client",
		text: "Гурток ракетомоделювання замовив програму для запуску моделі ракети. Першої секунди модель піднімається на 10 м, другої на 20, третьої на 30 — щосекунди на 10 м більше."
	}, {
		speaker: "note",
		text: "Скільки секунд треба, щоб піднятися на задану висоту? Наперед невідомо, тож потрібен `while`."
	}],
	task: "Ракета стартує з висоти 0 м. За першу секунду вона піднімається на 10 м, за другу — ще на 20 м, за третю — ще на 30 м. Щосекунди приріст висоти на 10 м більший за попередній. Створи поле для заданої висоти в метрах (ціле число), кнопку `Старт` і напис для результату. Використай `while`, щоб визначити найменшу кількість повних секунд, за яку ракета досягне заданої висоти або перевищить її.\nПриклад: введи `101`, натисни `Старт`. Очікуваний результат: `5`.",
	solution: ROCKET,
	starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Ракета\")\ngoal = Entry(root)\ngoal.pack()\n\nroot.mainloop()\n",
	trials: [
		trial$5("Висота 5", [type(1, "5"), click("Старт")], [shows("1")], "За першу секунду ракета вже на 10 м, а це більше за 5."),
		trial$5("Висота 100", [type(1, "100"), click("Старт")], [shows("4")], "10 + 20 + 30 + 40 = 100: рівно 4 секунди. Умова циклу — `height < target`."),
		trial$5("Висота 101", [type(1, "101"), click("Старт")], [shows("5")], "Після 4 секунд ракета на 100 м, а треба 101, тож потрібна ще одна секунда.")
	],
	mustUse: ["while"],
	hints: [
		"Які два значення потрібно оновлювати щосекунди? Визнач, коли потрібно завершити повторення.",
		"`while height < target:` — у тілі збільш `second` на 1 і додай до висоти `10 * second`.",
		"Після циклу покажи `second` у написі."
	],
	clue: "Програма рахує час підйому ракети."
});
var cafe = {
	id: "cafe",
	title: "Піцерія «Орбіта»",
	summary: "Замовлення піцерії «Орбіта» і гуртка ракетомоделювання: розмір піци, начинки, доставка, скарбничка кухаря й підйом моделі ракети. Теми: перемикачі, прапорці й цикли у віконних програмах.",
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
					speaker: "note",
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
					speaker: "note",
					text: "Прапорець — квадратик із галочкою. Кожен прапорець вмикають і вимикають окремо."
				}],
				explain: [
					"`Checkbutton(root, text=\"Сир\", variable=cheese)` — прапорець. Коли галочку ставлять, `cheese` стає 1, коли знімають — 0.",
					"У кожного прапорця своя змінна: так програма знає, що саме вибрано.",
					"`BooleanVar()` — змінна вікна для логічних значень. З нею `delivery.get()` дає `True` чи `False`, і її можна одразу писати в `if`."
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
					speaker: "note",
					text: "Цикли `for` і `while` працюють і у віконних програмах: їх пишемо у функції кнопки."
				}],
				explain: [
					"Функція кнопки бере дані з поля, рахує в циклі й показує результат у написі.",
					"`range(1, n + 1)` дає числа від 1 до `n`: другий аргумент у `range` не входить.",
					"Якщо кількість повторень залежить від поточного стану, використовуй while: цикл триває, поки умова істинна."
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
		speaker: "client",
		text: "Піцерія «Орбіта» приймає замовлення через програму: розмір, начинки й доставка рахуються самі."
	}, {
		speaker: "note",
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
var window = program$5({
	id: "window",
	title: "Перше вікно",
	story: [{
		speaker: "note",
		text: "Магазин канцтоварів замовив калькулятор для каси. Перший крок — вікно з написом."
	}],
	task: "Створи вікно `Tk()` із заголовком `Калькулятор`. Додай видимий напис `Мій калькулятор` за допомогою `Label`. Виклич `mainloop()`, щоб вікно залишалося відкритим.",
	solution: WINDOW,
	starter: "from tkinter import *\n\nroot = Tk()\n",
	trials: [trial$5("Вікно відкривається", [], [{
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
var double = program$5({
	id: "double",
	title: "Кнопка «x2»",
	story: [{
		speaker: "note",
		text: "Тепер вікно має рахувати. Перша дія — подвоїти число."
	}],
	task: "Створи вікно з одним полем введення `Entry`, кнопкою `Button` із написом `x2` і написом `Label` для результату. Напиши функцію (`def`), яка після натискання кнопки читає ціле число з поля, множить його на 2 та показує результат у написі.\nПриклад: введи `21`, натисни `x2`. Очікуваний результат: `42`.",
	solution: DOUBLE,
	starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Калькулятор\")\n\nroot.mainloop()\n",
	trials: [
		trial$5("21 × 2", [type(1, "21"), click("x2")], [shows("42")], "Після натискання `x2` напис має показати подвоєне число."),
		trial$5("−5 × 2", [type(1, "-5"), click("x2")], [shows("-10")], "Від'ємні числа теж подвоюються: −5 × 2 = −10."),
		trial$5("7 × 2", [type(1, "7"), click("x2")], [shows("14")], "Перетвори текст поля на число: `int(entry.get())`, інакше «7» × 2 дасть «77».")
	],
	mustUse: [
		"Entry",
		"Button",
		"def"
	],
	hints: [
		"Визнач три елементи вікна: поле введення, кнопку й напис для результату. Кожен потрібно розмістити у вікні.",
		"Напиши функцію `def double():`, яка бере число `int(entry.get())` і змінює напис: `result[\"text\"] = n * 2`.",
		"У параметрі `command` передай назву функції без дужок: `Button(root, text=\"x2\", command=double).pack()`."
	],
	clue: "Калькулятор уміє подвоювати."
});
var sum = program$5({
	id: "sum",
	title: "Додавання",
	story: [{
		speaker: "note",
		text: "Калькулятор працює з двома числами, тому потрібне друге поле."
	}],
	task: "Створи вікно з двома полями `Entry` для цілих чисел, кнопкою `Button` із написом `+` і написом для результату. Після натискання кнопки прочитай обидва числа, додай їх та покажи суму в написі.\nПриклад: введи `2` і `3`, натисни `+`. Очікуваний результат: `5`.",
	solution: SUM,
	starter: "",
	trials: [
		trial$5("2 + 3", [
			type(1, "2"),
			type(2, "3"),
			click("+")
		], [shows("5")], "Після `+` напис має показати суму двох чисел."),
		trial$5("10 + (−4)", [
			type(1, "10"),
			type(2, "-4"),
			click("+")
		], [shows("6")], "Сума неправильна. Перетвори обидва поля на числа: `int(a.get()) + int(b.get())`."),
		trial$5("40 + 2", [
			type(1, "40"),
			type(2, "2"),
			click("+")
		], [shows("42")], "Якщо видно «402», то числа склеїлися як текст. Перетвори їх через `int()`.")
	],
	mustUse: ["Entry", "Button"],
	hints: ["Згадай, як отримати текст із кожного поля та перетворити його на ціле число перед додаванням.", "У функції кнопки: `result[\"text\"] = int(a.get()) + int(b.get())`."],
	clue: "Калькулятор додає два числа."
});
var four = program$5({
	id: "four",
	title: "Чотири дії",
	story: [{
		speaker: "note",
		text: "Додай кнопки `-`, `*` і `/`. Для кожної кнопки — своя функція."
	}],
	task: "Створи калькулятор із двома полями для цілих чисел, кнопками `+`, `-`, `*`, `/` і написом для результату. Напиши функцію або функції (`def`) для обробки натискань: додавання, віднімання другого числа від першого, множення та ділення першого числа на друге. Покажи результат вибраної дії в написі. Для ділення використовуй ненульовий дільник.\nПриклади: `6`, `3`, кнопка `+` → `9`; `7`, `2`, кнопка `/` → `3.5`.",
	solution: FOUR,
	starter: "",
	trials: [
		trial$5("6 + 3", [
			type(1, "6"),
			type(2, "3"),
			click("+")
		], [shows("9")], "Кнопка `+` має показати суму."),
		trial$5("6 − 8", [
			type(1, "6"),
			type(2, "8"),
			click("-")
		], [shows("-2")], "Кнопка `-` має показати різницю: перше число мінус друге."),
		trial$5("6 × 7", [
			type(1, "6"),
			type(2, "7"),
			click("*")
		], [shows("42")], "Кнопка `*` має показати добуток."),
		trial$5("7 ÷ 2", [
			type(1, "7"),
			type(2, "2"),
			click("/")
		], [shows("3.5")], "Кнопка `/` має показати частку: 7 / 2 = 3.5. Ділення націло `//` тут не підходить.")
	],
	mustUse: ["def"],
	hints: ["Напиши чотири функції: `add`, `sub`, `mul`, `div`. Вони відрізняються лише знаком дії.", "Для кожної кнопки: `Button(root, text=\"-\", command=sub).pack()`."],
	clue: "Калькулятор знає всі чотири дії."
});
var safe = program$5({
	id: "safe",
	title: "Захист від помилок",
	story: [{
		speaker: "note",
		text: "Спробуй поділити на 0 або натиснути кнопку з порожнім полем: програма зламається з помилкою. Програма для каси має працювати без збоїв."
	}],
	task: "Створи калькулятор із двома полями, кнопками `+`, `-`, `*`, `/` і написом для результату. Використай `float()` для чисел із десятковою крапкою та `if` для перевірок. Якщо хоча б одне поле порожнє, покажи `Введи число`. Якщо вибрано ділення й друге число 0, покажи `На нуль ділити не можна`. В інших випадках виконай вибрану дію.\nПриклад: введи `2.5` і `1.25`, натисни `+`. Очікуваний результат: `3.75`.",
	solution: SAFE$1,
	starter: FOUR,
	trials: [
		trial$5("2.5 + 1.25", [
			type(1, "2.5"),
			type(2, "1.25"),
			click("+")
		], [shows("3.75")], "Калькулятор має працювати з дробами. Замість `int()` використай `float()`."),
		trial$5("Ділення на 0", [
			type(1, "5"),
			type(2, "0"),
			click("/")
		], [shows("На нуль ділити не можна")], "Перед діленням перевір, чи друге число не 0."),
		trial$5("Порожнє поле", [type(2, "3"), click("+")], [shows("Введи число")], "Перше поле порожнє. Перевір поля до обчислення: `if a.get() == \"\" or b.get() == \"\":`."),
		trial$5("9 × 0.5", [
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
	summary: "Замовлення магазину канцтоварів: калькулятор для каси у вікні — поля, кнопки, чотири дії й захист від помилок. Теми: Label, Button, Entry, функції.",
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
					speaker: "note",
					text: "Вікно з написом — основа будь-якої віконної програми."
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
					speaker: "note",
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
					speaker: "note",
					text: "Люди натискають кнопки як завгодно. Хороша програма спершу перевіряє дані."
				}],
				explain: [
					"`float(\"2.5\")` перетворює рядок на число типу float. `int()` перетворює рядок, що містить ціле число.",
					"Порожнє поле дає порожній рядок: умова `a.get() == \"\"` істинна, коли в полі нічого немає.",
					"`or` поєднує умови: `a.get() == \"\" or b.get() == \"\"` істинна, якщо порожнє хоча б одне поле.",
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
		speaker: "client",
		text: "Калькулятор для каси готовий: поля, чотири дії й захист від помилок."
	}, {
		speaker: "note",
		text: "Наступна місія — «Калькулятор Pro»: кнопки з цифрами, як на телефоні."
	}]
};
// src/quests/missions/calculator-pro.ts
/**
* Mission «Калькулятор Pro», after «Свій калькулятор»: a calculator that is not afraid of letters, and a keypad
* with digits. It teaches what the school topics do not have: `try`/`except`, `.grid()`, `lambda` and arithmetic-only parsing.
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

# Read only decimal numbers and the four arithmetic operators.
def calculate(expression):
    if len(expression) > 200:
        raise ValueError()
    numbers = []
    operators = []
    number = ""
    for ch in expression:
        if ch in "0123456789.":
            number = number + ch
        elif ch in "+-*/":
            if number == "" and ch in "+-":
                number = ch
            else:
                numbers = numbers + [float(number)]
                operators = operators + [ch]
                number = ""
        else:
            raise ValueError()
    numbers = numbers + [float(number)]

    # First multiply and divide, from left to right.
    terms = [numbers[0]]
    signs = []
    for i in range(len(operators)):
        op = operators[i]
        value = numbers[i + 1]
        if op == "*":
            terms[-1] = terms[-1] * value
        elif op == "/":
            terms[-1] = terms[-1] / value
        else:
            signs = signs + [op]
            terms = terms + [value]

    # Then add and subtract, from left to right.
    result = terms[0]
    for i in range(len(signs)):
        if signs[i] == "+":
            result = result + terms[i + 1]
        else:
            result = result - terms[i + 1]
    if result == int(result):
        return int(result)
    return result

def equals():
    expression = display.get()
    display.delete(0, END)
    try:
        display.insert(END, calculate(expression))
    except (ValueError, ZeroDivisionError, OverflowError):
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
var letters = program$5({
	id: "letters",
	title: "Літери замість чисел",
	story: [{
		speaker: "note",
		text: "Спробуй ввести в поле літери: `float(\"abc\")` зупинить програму з помилкою. Перевірити це умовою важко, а `try` ловить таку помилку."
	}],
	task: "Створи калькулятор із двома полями для чисел, кнопками `+`, `-`, `*`, `/` і написом для результату. Він має працювати з цілими й дробовими числами (десятковий роздільник — крапка). За допомогою `try` і `except` оброби випадок, коли в одному з полів не число: покажи `Введи число`. При діленні на нуль покажи `На нуль ділити не можна`. В інших випадках покажи результат вибраної дії.\nПриклад: введи `abc` і `3`, натисни `+`. Очікуваний результат: `Введи число`.",
	solution: SAFE,
	starter: "",
	trials: [
		trial$5("2.5 + 1.25", [
			type(1, "2.5"),
			type(2, "1.25"),
			click("+")
		], [shows("3.75")], "Калькулятор має працювати з дробами. Замість `int()` використай `float()`."),
		trial$5("Ділення на 0", [
			type(1, "5"),
			type(2, "0"),
			click("/")
		], [shows("На нуль ділити не можна")], "Перед діленням перевір, чи друге число не 0."),
		trial$5("Літери в полі", [
			type(1, "abc"),
			type(2, "3"),
			click("+")
		], [shows("Введи число")], "Коли в полі не число, `float()` дає помилку `ValueError`. Злови її в `try`/`except`."),
		trial$5("9 × 0.5", [
			type(1, "9"),
			type(2, "0.5"),
			click("*")
		], [shows("4.5")], "Множення має працювати і з дробами.")
	],
	mustUse: ["try", "except"],
	hints: [
		"`float(\"2.5\")` дає число 2.5, а `float(\"abc\")` — помилку `ValueError`.",
		"Помісти читання та перетворення даних у блок `try:`. Оброби `ValueError` у блоці `except ValueError:` і там напиши `result[\"text\"] = \"Введи число\"`.",
		"Перед діленням: `if y == 0:` показати повідомлення, `else:` поділити."
	],
	clue: "Калькулятор не боїться навіть літер."
});
var keypad = program$5({
	id: "keypad",
	title: "Кнопки з цифрами",
	story: [{
		speaker: "note",
		text: "Останній крок — табло й кнопки з цифрами, як на телефоні."
	}],
	task: "Створи калькулятор із табло `Entry` та кнопками `0`–`9`, `+`, `-`, `*`, `/`, `=` і `C`. Розташуй кнопки за допомогою `grid()`. Кожна кнопка цифри або дії додає свій символ у кінець виразу на табло. Кнопка `=` обчислює вираз і показує результат, `C` очищає табло. Підтримай цілі та дробові числа з крапкою, знаки + і - перед числом та звичайний пріоритет дій: спочатку множення й ділення, потім додавання й віднімання. Не використовуй `eval()` або `exec()`. Якщо вираз порожній, неправильний, містить сторонні символи або ділить на нуль, покажи `Помилка`.\nПриклад: натисни послідовно `1`, `2`, `+`, `3`, `=`. Очікуваний результат: `15`.",
	solution: KEYPAD,
	starter: "",
	trials: [
		trial$5("12 + 3 =", keys("12+3="), [shows("15")], "Натисни 1, 2, +, 3, =: табло має показати 15."),
		trial$5("9 × 8 =", keys("9*8="), [shows("72")], "Натисни 9, *, 8, =: табло має показати 72."),
		trial$5("Очищення", keys("7C4="), [shows("4")], "Після `C` табло має очиститися: 7, C, 4, = дає 4."),
		trial$5("Ділення на 0", keys("8/0="), [shows("Помилка")], "Ділення на 0 має показати `Помилка`, а не зупинити програму."),
		trial$5("Вираз 2+3*4", [type(1, "2+3*4"), click("=")], [{
			_tag: "Widget",
			kind: "Entry",
			text: "14"
		}], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
		trial$5("Вираз 20/5*2", [type(1, "20/5*2"), click("=")], [{
			_tag: "Widget",
			kind: "Entry",
			text: "8"
		}], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
		trial$5("Вираз -2+5", [type(1, "-2+5"), click("=")], [{
			_tag: "Widget",
			kind: "Entry",
			text: "3"
		}], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
		trial$5("Вираз 1.5+2.25", [type(1, "1.5+2.25"), click("=")], [{
			_tag: "Widget",
			kind: "Entry",
			text: "3.75"
		}], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
		trial$5("Вираз 1+", [type(1, "1+"), click("=")], [{
			_tag: "Widget",
			kind: "Entry",
			text: "Помилка"
		}], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
		trial$5("Вираз порожній", [type(1, ""), click("=")], [{
			_tag: "Widget",
			kind: "Entry",
			text: "Помилка"
		}], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
		trial$5("Вираз len('abc')", [type(1, "len('abc')"), click("=")], [{
			_tag: "Widget",
			kind: "Entry",
			text: "Помилка"
		}], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
		trial$5("Вираз 2**3", [type(1, "2**3"), click("=")], [{
			_tag: "Widget",
			kind: "Entry",
			text: "Помилка"
		}], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
		trial$5("Вираз 2//1", [type(1, "2//1"), click("=")], [{
			_tag: "Widget",
			kind: "Entry",
			text: "Помилка"
		}], "Перевір арифметичний вираз і покажи правильний результат або «Помилка».")
	],
	mustUse: ["grid"],
	hints: [
		"Кнопки зручно розставити сіткою: `Button(...).grid(row=1, column=0)`.",
		"Кнопка дописує символ: `display.insert(END, \"7\")`. Щоб не писати 16 функцій, використай `lambda k=key: press(k)` у циклі.",
		"Прочитай вираз по символах: числа збережи в одному списку, знаки дій — в іншому. Спочатку обчисли множення й ділення, потім додавання й віднімання. Некоректні числа оброби через `try` і `except`."
	],
	clue: "Калькулятор з клавіатурою готовий."
});
var calculatorPro = {
	id: "calculator-pro",
	title: "Калькулятор Pro",
	summary: "Продовження замовлення магазину: калькулятор, який не ламається від літер, і клавіатура з цифрами, як на телефоні. Теми: try, lambda, безпечне обчислення виразів, сітка grid.",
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
				speaker: "note",
				text: "Люди вводять що завгодно. Хороша програма не ламається, а пояснює, що не так."
			}],
			explain: [
				"`float(\"2.5\")` перетворює текст на дробове число. Якщо в тексті не число, Python видає помилку `ValueError`.",
				"Python виконує блок `try`. Якщо в ньому виникає `ValueError`, керування переходить до відповідного блоку `except ValueError`. Інші типи помилок цей обробник не перехоплює.",
				"`try` і `except` допомагають обробляти винятки, наприклад некоректне введення числа.",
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
		topics: "grid, lambda, arithmetic expressions",
		steps: [{
			kind: "lesson",
			id: "keypad-lesson",
			title: "Сітка кнопок",
			story: [{
				speaker: "note",
				text: "Шістнадцять кнопок не пишуть по одній. Їх створює цикл, а розставляє сітка."
			}],
			explain: [
				"`.grid(row=1, column=2)` ставить елемент у рядок 1 і стовпець 2 сітки. `columnspan=4` розтягує його на 4 стовпці.",
				"`display.insert(END, \"7\")` дописує текст у кінець поля, а `display.delete(0, END)` очищає поле.",
				"`lambda k=key: press(k)` — коротка функція без назви. Так кожна кнопка циклу викликає `press` зі своєю цифрою.",
				"Щоб додати число до списку, можна використати `numbers = numbers + [число]`: це створює список із новим елементом у кінці.",
				"`raise ValueError()` повідомляє про неправильний вираз; `except` обробляє цю помилку.",
				"Текст із поля введення не можна виконувати як Python-код. Розділи арифметичний вираз на числа та знаки дій, перевір символи, а потім обчисли множення й ділення перед додаванням і відніманням.",
				"`[\"789/\", \"456*\"]` — список: кілька значень в одних квадратних дужках. `rows[0]` — перше значення, а `rows[0][1]` — другий символ першого рядка. `str(5)` перетворює число на текст `\"5\"`."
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
					code: "2 + 3 * 4",
					text: "`14`: множення має пріоритет."
				}
			],
			example: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Сітка\")\ndisplay = Entry(root)\ndisplay.grid(row=0, column=0, columnspan=3)\n\ndef press(key):\n    display.insert(END, key)\n\nfor i in range(9):\n    key = str(i + 1)\n    Button(root, text=key, width=4, command=lambda k=key: press(k)).grid(row=i // 3 + 1, column=i % 3)\nroot.mainloop()\n",
			teaches: [
				".grid",
				"lambda",
				"raise",
				".insert",
				".delete",
				"END",
				"str",
				"<list>"
			]
		}, keypad]
	}],
	ending: [{
		speaker: "client",
		text: "Калькулятор Pro готовий: табло, клавіатура, чотири дії й захист від помилок."
	}, {
		speaker: "note",
		text: "Додаткове завдання: додай свої кнопки — квадрат числа, корінь чи відсотки."
	}]
};
// src/quests/missions/data-library.ts
/**
* Mission «Бібліотека даних», before «Метеостанція»: a school and its clients keep lists of numbers and
* records. Lists and their methods, slices, sorting, methods of strings and the module `math`. It fits the topics
* of grade 9 (paragraphs 9–13).
*/
var trial$4 = (label, input, output, why, mistakes) => ({
	_tag: "Console",
	label,
	input,
	web: [],
	output,
	why,
	mistakes
});
var program$4 = (s) => ({
	kind: "program",
	...s
});
var READ_NUMBERS = "nums = list(map(int, input().split()))\n";
var cargo$1 = program$4({
	id: "cargo-mass",
	title: "Вантаж",
	story: [{
		speaker: "client",
		text: "На склад шкільної їдальні привезли ящики. Їхні маси записано в один рядок через пробіл."
	}, {
		speaker: "note",
		text: "Метод `input().split()` розділяє введений рядок на частини, `map(int, …)` зробить з них числа, а `list(…)` складе їх у список."
	}],
	task: "Напиши програму, яка отримує в одному рядку цілі числа — маси ящиків, розділені пробілами. Використай `split()` для поділу рядка та `sum()` для обчислення загальної маси. Виведи лише суму.\nВхідні дані: `10 20 30`.\nОчікуваний результат: `60`.",
	solution: READ_NUMBERS + "print(sum(nums))\n",
	starter: "nums = input().split()\n",
	trials: [
		trial$4("Три ящики", "10 20 30", "60", "10 + 20 + 30 = 60.", [{
			output: "102030",
			why: "Маси склеїлися як текст. Перетвори їх на числа: `list(map(int, input().split()))`."
		}]),
		trial$4("Один ящик", "7", "7", "Коли ящик один, загальна маса дорівнює його масі.", []),
		trial$4("П'ять ящиків", "5 15 25 35 45", "125", "5 + 15 + 25 + 35 + 45 = 125.", [])
	],
	mustUse: ["split", "sum"],
	hints: ["Спочатку розділи введений рядок на окремі значення. Чому їх потрібно перетворити на числа перед додаванням?", "Створи список через `list(map(int, input().split()))`, потім знайди суму через `sum(nums)`."],
	clue: "Масу поставки записано."
});
var signals = program$4({
	id: "signals",
	title: "Сильні сигнали",
	story: [{
		speaker: "note",
		text: "Антена радіоклубу ловить сигнали різної сили. Слабкі (менші за 50) — це шум. Збери в окремий список лише сильні сигнали."
	}],
	task: "Напиши програму, яка отримує в одному рядку цілі числа — значення сили сигналів, розділені пробілами. За допомогою `for` і `append()` створи список сигналів, сила яких дорівнює 50 або більша. Збережи початковий порядок. Виведи список за допомогою `print()`; якщо таких сигналів немає, виведи `[]`.\nВхідні дані: `20 70 50 49 90`.\nОчікуваний результат: `[70, 50, 90]`.",
	solution: READ_NUMBERS + "strong = []\nfor x in nums:\n    if x >= 50:\n        strong.append(x)\nprint(strong)\n",
	starter: READ_NUMBERS + "strong = []\n",
	trials: [
		trial$4("Змішані", "20 70 50 49 90", "[70, 50, 90]", "Сильні сигнали — 70, 50 і 90. Сигнал 50 теж сильний: умова `x >= 50`.", [{
			output: "[70, 90]",
			why: "Сигнал 50 не менший за 50, тож він сильний. Умова — `x >= 50`."
		}]),
		trial$4("Лише шум", "10 20 30", "[]", "Коли сильних сигналів немає, список порожній: `[]`.", []),
		trial$4("Усі сильні", "55 60", "[55, 60]", "Усі сигнали сильні, тож у списку обидва.", [])
	],
	mustUse: ["append", "for"],
	hints: [
		"Почни з порожнього списку `strong = []`.",
		"У циклі `for x in nums:` перевір `if x >= 50:` і додай `strong.append(x)`.",
		"Після циклу — `print(strong)`."
	],
	clue: "Шум відсіяно, сильні сигнали записано."
});
var squares$1 = program$4({
	id: "squares-list",
	title: "Квадрати",
	story: [{
		speaker: "note",
		text: "Для кресленика сцени потрібні площі квадратних панелей. Список квадратів можна зібрати одним рядком."
	}],
	task: "Напиши програму, яка отримує в одному рядку цілі числа — довжини сторін квадратних панелей, розділені пробілами. Обчисли площу кожної панелі (сторона, помножена сама на себе). Створи список площ у початковому порядку за допомогою спискового включення з `for` у квадратних дужках. Виведи список.\nВхідні дані: `1 2 3`.\nОчікуваний результат: `[1, 4, 9]`.",
	solution: READ_NUMBERS + "print([x * x for x in nums])\n",
	starter: READ_NUMBERS,
	trials: [trial$4("1 2 3", "1 2 3", "[1, 4, 9]", "Квадрати 1, 2, 3 — це 1, 4, 9.", []), trial$4("10 5", "10 5", "[100, 25]", "Квадрати 10 і 5 — це 100 і 25.", [])],
	mustUse: ["for"],
	hints: ["Подумай, як перетворити кожну довжину сторони на площу, не змінюючи порядок елементів.", "Запиши спискове включення `[x * x for x in nums]` і виведи отриманий список."],
	clue: "Площі панелей пораховано."
});
var record = program$4({
	id: "record",
	title: "Рекорд",
	story: [{
		speaker: "client",
		text: "Учитель фізкультури записує, скільки разів учні підтягнулися. Хто рекордсмен?"
	}],
	task: "Напиши програму, яка отримує непорожній рядок цілих чисел — результати учнів, розділені пробілами. Використай `max()`, `min()` та `index()`. Виведи три рядки: найбільший результат, найменший результат і позицію найбільшого результату (відлік від 1). Якщо найбільших результатів кілька, виведи позицію першого.\nВхідні дані: `5 12 8`.\nОчікуваний результат:\n`12`\n`5`\n`2`",
	solution: READ_NUMBERS + "print(max(nums))\nprint(min(nums))\nprint(nums.index(max(nums)) + 1)\n",
	starter: READ_NUMBERS,
	trials: [
		trial$4("Один рекорд", "5 12 8", "12\n5\n2", "Найбільше 12, найменше 5, а 12 стоїть другим.", [{
			output: "12\n5\n1",
			why: "`index` рахує з 0, а номери людей — з 1. Додай 1: `nums.index(max(nums)) + 1`."
		}]),
		trial$4("Два рекорди", "9 3 9", "9\n3\n1", "Коли рекордів кілька, `index` дає номер першого.", []),
		trial$4("Один результат", "4", "4\n4\n1", "Коли результат один, він і найбільший, і найменший.", [])
	],
	mustUse: [
		"max",
		"min",
		"index"
	],
	hints: ["`max(nums)` і `min(nums)` дають найбільший і найменший елементи.", "`nums.index(x)` — місце `x` у списку, рахуючи з 0. Додай 1."],
	clue: "Рекордсмена знайдено."
});
var queue = program$4({
	id: "queue",
	title: "Черга в їдальні",
	story: [{
		speaker: "note",
		text: "До роздачі в їдальні стоїть черга з номерів учнів. Перші троє вже отримують обід, а останні двоє ще миють руки."
	}, {
		speaker: "note",
		text: "Зріз `nums[:3]` — перші три елементи, а `nums[-2:]` — останні два."
	}],
	task: "Напиши програму, яка отримує щонайменше 5 цілих чисел — номери учнів у черзі, в одному рядку через пробіл. Виведи два списки в окремих рядках: перші три номери та останні два номери. Збережи їхній початковий порядок.\nВхідні дані: `1 2 3 4 5`.\nОчікуваний результат:\n`[1, 2, 3]`\n`[4, 5]`",
	solution: READ_NUMBERS + "print(nums[:3])\nprint(nums[-2:])\n",
	starter: READ_NUMBERS,
	trials: [trial$4("П'ятеро", "1 2 3 4 5", "[1, 2, 3]\n[4, 5]", "Перші троє — `[1, 2, 3]`, останні двоє — `[4, 5]`.", []), trial$4("Семеро", "7 14 21 28 35 42 49", "[7, 14, 21]\n[42, 49]", "Перші троє — `[7, 14, 21]`, останні двоє — `[42, 49]`.", [{
		output: "[7, 14, 21]\n[28, 35]",
		why: "Останні двоє стоять у кінці списку: зріз `nums[-2:]` рахує з кінця."
	}])],
	mustUse: [],
	hints: ["Пригадай зрізи списку. Які межі потрібні, щоб отримати перші три елементи?", "Використай `nums[:3]` для перших трьох та `nums[-2:]` для останніх двох."],
	clue: "Чергу розписано."
});
var leaderboard = program$4({
	id: "leaderboard",
	title: "Таблиця рекордів",
	story: [{
		speaker: "client",
		text: "На екрані в холі школи — таблиця рекордів гри. Там лише три найкращі результати, від найбільшого."
	}],
	task: "Напиши програму, яка отримує щонайменше 3 цілі числа — очки гравців, в одному рядку через пробіл. Виведи список трьох найбільших результатів у порядку від найбільшого до найменшого. Однакові результати теж враховуй.\nВхідні дані: `40 90 15 70 85`.\nОчікуваний результат: `[90, 85, 70]`.",
	solution: READ_NUMBERS + "print(sorted(nums, reverse=True)[:3])\n",
	starter: READ_NUMBERS,
	trials: [trial$4("П'ять гравців", "40 90 15 70 85", "[90, 85, 70]", "Три найбільші — 90, 85, 70, від найбільшого.", [{
		output: "[15, 40, 70]",
		why: "Це три найменші. Сортуй від більшого до меншого: `sorted(nums, reverse=True)`."
	}, {
		output: "[90, 85, 70, 40, 15]",
		why: "Таблиця має лише три місця. Візьми зріз `[:3]`."
	}]), trial$4("Рівні очки", "5 5 3", "[5, 5, 3]", "Однакові очки теж займають місця.", [])],
	mustUse: [],
	hints: ["Спочатку впорядкуй результати так, щоб найбільші були на початку.", "Використай `sorted(nums, reverse=True)`, а потім зріз `[:3]`."],
	clue: "Таблиця рекордів оновлена."
});
var accessCode = program$4({
	id: "access-code",
	title: "Код доступу",
	story: [{
		speaker: "note",
		text: "Код доступу до шкільного архіву — рівно 4 цифри. Учні часом випадково ставлять пробіли на початку чи в кінці."
	}],
	task: "Напиши програму, яка отримує код доступу як рядок. За допомогою `strip()` прибери пробіли на початку та в кінці. Перевір за допомогою `isdigit()`, чи складається код рівно з 4 цифр. Якщо так, виведи `Доступ дозволено`, інакше — `Неправильний код`.\nВхідні дані: `12a4`.\nОчікуваний результат: `Неправильний код`.",
	solution: "code = input().strip()\nif code.isdigit() and len(code) == 4:\n    print(\"Доступ дозволено\")\nelse:\n    print(\"Неправильний код\")\n",
	starter: "code = input()\n",
	trials: [
		trial$4("1234", "1234", "Доступ дозволено", "`1234` — рівно 4 цифри.", []),
		trial$4("З пробілами", "  2580 ", "Доступ дозволено", "Пробіли на краях не рахуються: прибери їх через `strip()`.", []),
		trial$4("З літерою", "12a4", "Неправильний код", "У коді літера, тож він неправильний: перевір `isdigit()`.", []),
		trial$4("Задовгий", "12345", "Неправильний код", "У коді 5 цифр, а треба рівно 4: перевір `len(code) == 4`.", [])
	],
	mustUse: ["strip", "isdigit"],
	hints: ["`input().strip()` прибирає пробіли на краях.", "Умова: `code.isdigit() and len(code) == 4`."],
	clue: "Архів захищено кодом."
});
var cipher = program$4({
	id: "vowel-cipher",
	title: "Шифр архіваріуса",
	story: [{
		speaker: "note",
		text: "Архіваріус ховає записи: замінює кожну літеру `о` на зірочку `*`. А ще рахує, скільки замін зробив."
	}],
	task: "Напиши програму, яка отримує текстовий рядок. За допомогою `count()` порахуй малі українські літери `о`, а за допомогою `replace()` заміни кожну з них на `*`. Виведи кількість таких літер у першому рядку, змінений текст — у другому. Інші символи залиш без змін.\nВхідні дані: `космос`.\nОчікуваний результат:\n`2`\n`к*см*с`",
	solution: "s = input()\nprint(s.count(\"о\"))\nprint(s.replace(\"о\", \"*\"))\n",
	starter: "s = input()\n",
	trials: [
		trial$4("Космос", "космос", "2\nк*см*с", "У слові «космос» дві літери `о`.", []),
		trial$4("Речення", "орбіта довкола землі", "3\n*рбіта д*вк*ла землі", "Тут три літери `о`.", []),
		trial$4("Без о", "марс", "0\nмарс", "Коли літер `о` немає, рядок не змінюється.", [])
	],
	mustUse: ["count", "replace"],
	hints: ["`s.count(\"о\")` рахує літери `о`.", "`s.replace(\"о\", \"*\")` дає новий рядок із замінами."],
	clue: "Шифр архіваріуса розгадано."
});
var callsigns = program$4({
	id: "radio-callsign",
	title: "Міжнародний позивний",
	story: [{
		speaker: "client",
		text: "Для зв'язку з радіоаматорами інших країн позивний пишуть латиницею, великими літерами, а слова з'єднують дефісом."
	}],
	task: "Напиши програму, яка отримує позивний латиницею зі слів, розділених пробілами. За допомогою `upper()` перетвори літери на великі, а за допомогою `join()` з'єднай слова дефісом `-`. Виведи отриманий рядок.\nВхідні дані: `ad astra`.\nОчікуваний результат: `AD-ASTRA`.",
	solution: "words = input().upper().split()\nprint(\"-\".join(words))\n",
	starter: "s = input()\n",
	trials: [
		trial$4("ad astra", "ad astra", "AD-ASTRA", "`ad astra` має стати `AD-ASTRA`.", [{
			output: "AD ASTRA",
			why: "Слова з'єднай дефісом: `\"-\".join(words)`."
		}]),
		trial$4("mriya one seven", "mriya one seven", "MRIYA-ONE-SEVEN", "Три слова — два дефіси.", []),
		trial$4("Одне слово", "orbit", "ORBIT", "Коли слово одне, дефісів немає.", [])
	],
	mustUse: ["upper", "join"],
	hints: ["`s.upper()` робить усі латинські літери великими.", "`split()` ділить на слова, а `\"-\".join(words)` з'єднує їх дефісом."],
	clue: "Позивний готовий для міжнародного зв'язку."
});
var distance = program$4({
	id: "distance",
	title: "Маршрут дрона",
	story: [{
		speaker: "note",
		text: "Дрон доставки має пролетіти `a` метрів уперед і `b` метрів угору. Пряма відстань — гіпотенуза: корінь з `a * a + b * b`."
	}, {
		speaker: "note",
		text: "Корінь дає `math.sqrt`, а `math.hypot(a, b)` рахує гіпотенузу одразу. Виведи відстань, округлену до цілого."
	}],
	task: "Щоб дістатися точки доставки, дрон має пролетіти `a` метрів уперед і `b` метрів угору під прямим кутом. Напиши програму, яка отримує два цілих числа `a` і `b` в окремих рядках. Обчисли найкоротшу відстань до точки доставки за допомогою модуля `math`: квадратний корінь із суми квадратів `a` і `b`. Округли результат до цілого через `round()` і виведи його.\nВхідні дані:\n`3`\n`4`\nОчікуваний результат: `5`.",
	solution: "import math\n\na = int(input())\nb = int(input())\nprint(round(math.sqrt(a * a + b * b)))\n",
	starter: "import math\n\na = int(input())\nb = int(input())\n",
	trials: [
		trial$4("3 і 4", "3\n4", "5", "Корінь з 9 + 16 = 25 — це 5.", [{
			output: "5.0",
			why: "Округли відстань до цілого: `round(...)`."
		}, {
			output: "7",
			why: "Це сума `a + b`. Пряма відстань — корінь з `a * a + b * b`."
		}]),
		trial$4("6 і 8", "6\n8", "10", "Корінь з 36 + 64 = 100 — це 10.", []),
		trial$4("1 і 1", "1\n1", "1", "Корінь з 2 — це приблизно 1.41, після округлення 1.", [])
	],
	mustUse: ["math"],
	hints: ["Підключи модуль: `import math`.", "Відстань: `math.sqrt(a * a + b * b)` або `math.hypot(a, b)`, а тоді `round(...)`."],
	clue: "Маршрут дрона прокладено."
});
var containers = program$4({
	id: "containers",
	title: "Контейнери",
	story: [{
		speaker: "client",
		text: "Лікарня замовила доставку кисневих балонів. У контейнер вміщається 6 балонів. Скільки контейнерів треба на `n` балонів? Неповний контейнер теж треба брати."
	}],
	task: "Один контейнер вміщує до 6 балонів кисню. Напиши програму, яка отримує ціле невід'ємне число `n` — кількість балонів. Обчисли мінімальну кількість контейнерів, потрібних для всіх балонів. Неповний контейнер теж враховуй. Використай `math.ceil()` для округлення вгору. Виведи лише кількість контейнерів.\nВхідні дані: `13`.\nОчікуваний результат: `3`.",
	solution: "import math\n\nn = int(input())\nprint(math.ceil(n / 6))\n",
	starter: "import math\n\nn = int(input())\n",
	trials: [
		trial$4("12 балонів", "12", "2", "12 балонів — рівно 2 контейнери.", []),
		trial$4("13 балонів", "13", "3", "13 балонів не вмістяться у 2 контейнери: потрібен третій.", [{
			output: "2",
			why: "Тринадцятий балон теж треба везти. Округли вгору: `math.ceil(n / 6)`."
		}]),
		trial$4("1 балон", "1", "1", "Навіть один балон їде в контейнері.", [])
	],
	mustUse: ["ceil"],
	hints: ["`math.ceil(x)` округлює вгору: `math.ceil(2.1)` — це 3."],
	clue: "Балони спаковано в контейнери."
});
var dome = program$4({
	id: "dome",
	title: "Підлога альтанки",
	story: [{
		speaker: "note",
		text: "Підлога альтанки в шкільному дворі — коло радіусом `r`. Скільки цілих квадратних метрів плитки поміститься? Площа круга — `math.pi * r * r`."
	}],
	task: "Напиши програму, яка отримує ціле невід'ємне число `r` — радіус круглої підлоги в метрах. Обчисли площу круга в квадратних метрах за формулою `math.pi * r * r`. Округли її вниз до цілого за допомогою `math.floor()` та виведи результат.\nВхідні дані: `5`.\nОчікуваний результат: `78`.",
	solution: "import math\n\nr = int(input())\nprint(math.floor(math.pi * r * r))\n",
	starter: "import math\n\nr = int(input())\n",
	trials: [
		trial$4("Радіус 10", "10", "314", "π · 10 · 10 ≈ 314.16, вниз — 314.", []),
		trial$4("Радіус 1", "1", "3", "π · 1 · 1 ≈ 3.14, вниз — 3.", []),
		trial$4("Радіус 5", "5", "78", "π · 5 · 5 ≈ 78.54, вниз — 78, а не 79.", [{
			output: "79",
			why: "Тут треба округлити вниз: `math.floor`, а не `round`."
		}])
	],
	mustUse: ["floor", "pi"],
	hints: ["`math.pi` — число π.", "`math.floor(x)` округлює вниз."],
	clue: "Плитку для альтанки замовлено."
});
var averageMass = program$4({
	id: "average-mass",
	title: "Середня маса",
	story: [{
		speaker: "client",
		text: "Для звіту потрібна середня маса ящика в поставці."
	}],
	task: "Напиши програму, яка отримує в одному рядку щонайменше одну цілу масу ящика; числа розділені пробілами. За допомогою `sum()` і `len()` обчисли середню масу. Використай `round()` з точністю до однієї цифри після десяткової крапки та виведи результат.\nВхідні дані: `10 20 30`.\nОчікуваний результат: `20.0`.",
	solution: READ_NUMBERS + "print(round(sum(nums) / len(nums), 1))\n",
	starter: READ_NUMBERS,
	trials: [
		trial$4("Три ящики", "10 20 30", "20.0", "Сума 60, ящиків 3: 60 / 3 = 20.0.", [{
			output: "60",
			why: "Це сума мас. Середнє — сума, поділена на кількість: `sum(nums) / len(nums)`."
		}]),
		trial$4("Два ящики", "1 2", "1.5", "(1 + 2) / 2 = 1.5.", []),
		trial$4("Сім ящиків", "4 8 15 16 23 42 5", "16.1", "Сума 113, ящиків 7: 113 / 7 ≈ 16.14, тобто 16.1.", [])
	],
	mustUse: [
		"sum",
		"len",
		"round"
	],
	hints: ["Середнє — це `sum(nums) / len(nums)`.", "Одна цифра після крапки: `round(x, 1)`."],
	clue: "Середню масу записано у звіт."
});
var evenSlots = program$4({
	id: "even-slots",
	title: "Парні кабінети",
	story: [{
		speaker: "note",
		text: "Ремонт сьогодні лише в кабінетах з парними номерами. Збери їхні номери одним рядком у квадратних дужках."
	}],
	task: "Напиши програму, яка отримує цілі номери кабінетів в одному рядку через пробіл. За допомогою `for` створи список лише парних номерів, зберігаючи початковий порядок. Виведи список; якщо парних номерів немає, виведи `[]`.\nВхідні дані: `3 8 5 12 7 2`.\nОчікуваний результат: `[8, 12, 2]`.",
	solution: READ_NUMBERS + "print([x for x in nums if x % 2 == 0])\n",
	starter: READ_NUMBERS,
	trials: [
		trial$4("Змішані", "3 8 5 12 7 2", "[8, 12, 2]", "Парні номери — 8, 12 і 2: остача від ділення на 2 дорівнює 0.", [{
			output: "[3, 5, 7]",
			why: "Це непарні номери. Парне число ділиться на 2 без остачі: `x % 2 == 0`."
		}]),
		trial$4("Без парних", "1 3 5", "[]", "Парних немає, тож список порожній.", []),
		trial$4("Усі парні", "10 20", "[10, 20]", "Обидва номери парні.", [])
	],
	mustUse: ["for"],
	hints: ["Парне число: `x % 2 == 0`.", "Список з умовою: `[x for x in nums if x % 2 == 0]`."],
	clue: "Ремонтна бригада знає свої кабінети."
});
var unload = program$4({
	id: "unload",
	title: "Розвантаження",
	story: [{
		speaker: "note",
		text: "Ящики стоять стосом. Кран знімає лише верхній — останній у списку. `nums.pop()` прибирає останній елемент і дає його."
	}],
	task: "Напиши програму, яка отримує непорожній рядок цілих чисел — маси ящиків у стосі, розділені пробілами. За допомогою `pop()` вилучи останній елемент списку. Виведи його в першому рядку, а в другому — список мас ящиків, що залишилися.\nВхідні дані: `5 8 3`.\nОчікуваний результат:\n`3`\n`[5, 8]`",
	solution: READ_NUMBERS + "print(nums.pop())\nprint(nums)\n",
	starter: READ_NUMBERS,
	trials: [trial$4("Три ящики", "5 8 3", "3\n[5, 8]", "Останній ящик — 3. Лишилися `[5, 8]`.", [{
		output: "3\n[5, 8, 3]",
		why: "Ящик треба прибрати зі списку. `nums.pop()` і прибирає його, і повертає."
	}]), trial$4("Один ящик", "7", "7\n[]", "Після єдиного ящика список порожній.", [])],
	mustUse: ["pop"],
	hints: ["`x = nums.pop()` прибирає останній елемент і записує його в `x`.", "Спершу виведи `nums.pop()`, потім `nums`."],
	clue: "Вантаж розвантажено."
});
var broken = program$4({
	id: "broken-sensor",
	title: "Зламаний датчик",
	story: [{
		speaker: "client",
		text: "Один датчик зламався й показує неправду. Прибери його показ зі списку."
	}],
	task: "Напиши програму, яка отримує два рядки: у першому — цілі показання датчиків через пробіл, у другому — ціле показання несправного датчика. Це число гарантовано є в списку. За допомогою `remove()` вилучи лише першу появу цього числа та виведи оновлений список.\nВхідні дані:\n`5 0 7 0`\n`0`\nОчікуваний результат: `[5, 7, 0]`.",
	solution: READ_NUMBERS + "bad = int(input())\nnums.remove(bad)\nprint(nums)\n",
	starter: READ_NUMBERS + "bad = int(input())\n",
	trials: [trial$4("Посередині", "12 99 14\n99", "[12, 14]", "Показ 99 прибрано.", []), trial$4("Двічі", "5 0 7 0\n0", "[5, 7, 0]", "`remove` прибирає лише перший нуль, другий лишається.", [{
		output: "[5, 7]",
		why: "Треба прибрати лише перший такий показ. `nums.remove(bad)` так і робить."
	}])],
	mustUse: ["remove"],
	hints: ["`nums.remove(x)` прибирає перший елемент, що дорівнює `x`.", "Не забудь перетворити показ на число: `int(input())`."],
	clue: "Зламаний датчик більше не плутає дані."
});
var spread = program$4({
	id: "temp-spread",
	title: "Розмах температур",
	story: [{
		speaker: "note",
		text: "Розмах — різниця між найвищою і найнижчою температурою за добу. Великий розмах шкодить рослинам у шкільній теплиці."
	}],
	task: "Напиши програму, яка отримує в одному рядку щонайменше одну цілу температуру за добу; числа розділені пробілами. Обчисли розмах температур: від найбільшої відніми найменшу. Використай `max()` і `min()` та виведи різницю.\nВхідні дані: `-5 -12 0 3`.\nОчікуваний результат: `15`.",
	solution: READ_NUMBERS + "print(max(nums) - min(nums))\n",
	starter: READ_NUMBERS,
	trials: [
		trial$4("Тепла доба", "18 25 21 19", "7", "25 − 18 = 7.", [{
			output: "-7",
			why: "Від найбільшої віднімай найменшу: `max(nums) - min(nums)`."
		}]),
		trial$4("Мороз", "-5 -12 0 3", "15", "3 − (−12) = 15.", []),
		trial$4("Без змін", "20 20", "0", "Температура не змінювалася: розмах 0.", [])
	],
	mustUse: ["max", "min"],
	hints: ["`max(nums)` і `min(nums)` дають найбільше й найменше.", "Розмах — їхня різниця."],
	clue: "Розмах температур під контролем."
});
var sortArchive = program$4({
	id: "sort-archive",
	title: "Впорядкуй архів",
	story: [{
		speaker: "note",
		text: "Архіваріус просить упорядкувати сам список, а не робити новий: `nums.sort()` упорядковує, а `nums.reverse()` перевертає."
	}],
	task: "Напиши програму, яка отримує цілі номери архівних справ в одному рядку через пробіл. Упорядкуй список від найбільшого номера до найменшого за допомогою методів `sort()` та `reverse()`. Виведи оновлений список.\nВхідні дані: `40 10 30 20`.\nОчікуваний результат: `[40, 30, 20, 10]`.",
	solution: READ_NUMBERS + "nums.sort()\nnums.reverse()\nprint(nums)\n",
	starter: READ_NUMBERS,
	trials: [trial$4("Чотири справи", "40 10 30 20", "[40, 30, 20, 10]", "Від більшого до меншого: 40, 30, 20, 10.", [{
		output: "[10, 20, 30, 40]",
		why: "Це від меншого до більшого. Після `sort()` переверни список: `nums.reverse()`."
	}, {
		output: "[20, 30, 10, 40]",
		why: "`reverse()` лише перевертає. Спочатку впорядкуй: `nums.sort()`."
	}]), trial$4("Одна справа", "5", "[5]", "Одна справа вже впорядкована.", [])],
	mustUse: ["sort", "reverse"],
	hints: ["`nums.sort()` упорядковує від меншого до більшого.", "Потім `nums.reverse()`, а тоді `print(nums)`."],
	clue: "Справи архіву впорядковано."
});
var pyFiles = program$4({
	id: "py-files",
	title: "Програми в архіві",
	story: [{
		speaker: "note",
		text: "В архіві багато файлів. Програми Python закінчуються на `.py`, але хтось писав і `.PY` великими."
	}],
	task: "Напиши програму, яка отримує назви файлів в одному рядку через пробіл. За допомогою `lower()` і `endswith()` знайди назви, що закінчуються на `.py`, незалежно від регістру літер. Виведи знайдені назви в початковому порядку, кожну в окремому рядку, зберігаючи оригінальний регістр. Якщо таких файлів немає, нічого не виводь.\nВхідні дані: `гра.py фото.png ЗВІТ.PY нотатки.txt`.\nОчікуваний результат:\n`гра.py`\n`ЗВІТ.PY`",
	solution: "for name in input().split():\n    if name.lower().endswith(\".py\"):\n        print(name)\n",
	starter: "names = input().split()\n",
	trials: [
		trial$4("Змішані", "гра.py фото.png ЗВІТ.PY нотатки.txt", "гра.py\nЗВІТ.PY", "`гра.py` і `ЗВІТ.PY` — програми. Назву виводь такою, як вона є.", [{
			output: "гра.py",
			why: "`ЗВІТ.PY` теж програма. Перевіряй назву малими літерами: `name.lower().endswith(\".py\")`."
		}, {
			output: "гра.py\nзвіт.py",
			why: "Назву треба вивести такою, як вона є. `lower()` потрібен лише для перевірки."
		}]),
		trial$4("Без програм", "a.txt b.png", "", "Програм немає, тож програма нічого не виводить.", []),
		trial$4("Схожа назва", "py.txt main.py", "main.py", "`py.txt` не закінчується на `.py`.", [])
	],
	mustUse: ["lower", "endswith"],
	hints: ["`s.endswith(\".py\")` — `True`, якщо рядок закінчується на `.py`.", "Щоб `.PY` теж підійшло, перевіряй `name.lower().endswith(\".py\")`."],
	clue: "Програми архіву знайдено."
});
var findWord = program$4({
	id: "find-word",
	title: "Пошук у записі",
	story: [{
		speaker: "client",
		text: "Знайди, з якого місця в записі журналу починається потрібне слово."
	}],
	task: "Напиши програму, яка отримує два рядки: текст запису журналу та шукане слово. За допомогою `find()` визнач індекс першої появи цього слова в тексті (відлік символів від 0, пробіли теж рахуються). Якщо слова немає, виведи `-1`.\nВхідні дані:\n`сигнал з орбіти`\n`орбіти`\nОчікуваний результат: `9`.",
	solution: "s = input()\nword = input()\nprint(s.find(word))\n",
	starter: "s = input()\nword = input()\n",
	trials: [
		trial$4("Є слово", "сигнал з орбіти\nорбіти", "9", "`орбіти` починається з символу номер 9 (пробіли теж рахуються).", []),
		trial$4("На початку", "мрія на зв'язку\nмрія", "0", "Слово стоїть на самому початку: номер 0.", []),
		trial$4("Немає", "усе спокійно\nтривога", "-1", "Слова немає, тож `find` дає `-1`.", [])
	],
	mustUse: ["find"],
	hints: ["`s.find(word)` дає номер першого входження або `-1`."],
	clue: "Потрібний запис журналу знайдено."
});
var commands = program$4({
	id: "chat-commands",
	title: "Команди в чаті",
	story: [{
		speaker: "note",
		text: "У чаті класу команди починаються зі скісної риски: `/старт`. Усе інше — звичайні повідомлення."
	}],
	task: "Напиши програму, яка отримує рядок повідомлення. За допомогою `startswith()` перевір, чи починається він зі скісної риски `/`. Якщо так, виведи `Команда: ` і весь текст після першої риски. Інакше виведи `Повідомлення`.\nВхідні дані: `/старт`.\nОчікуваний результат: `Команда: старт`.",
	solution: "s = input()\nif s.startswith(\"/\"):\n    print(\"Команда:\", s[1:])\nelse:\n    print(\"Повідомлення\")\n",
	starter: "s = input()\n",
	trials: [
		trial$4("Команда", "/старт", "Команда: старт", "Рядок починається з `/`, а назва без риски — `s[1:]`.", [{
			output: "Команда: /старт",
			why: "Назву виводь без риски: зріз `s[1:]` починається з другого символу."
		}]),
		trial$4("Повідомлення", "привіт, Земле", "Повідомлення", "Риски на початку немає.", []),
		trial$4("Риска всередині", "так/ні", "Повідомлення", "Риска не на початку, тож це повідомлення.", [{
			output: "Команда: ак/ні",
			why: "Команда — лише коли `/` стоїть першим: `s.startswith(\"/\")`."
		}])
	],
	mustUse: ["startswith"],
	hints: ["`s.startswith(\"/\")` перевіряє початок рядка.", "Рядок без першого символу — зріз `s[1:]`."],
	clue: "Бот розрізняє команди й повідомлення."
});
var dataLibrary = {
	id: "data-library",
	title: "Бібліотека даних",
	summary: "Замовлення школи, радіоклубу й служби доставки: маси вантажів, сигнали антени, рекорди, коди й позивні. Теми: списки, зрізи, сортування, методи рядків, модуль math.",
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
						speaker: "note",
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
				averageMass,
				{
					kind: "lesson",
					id: "comprehension-lesson",
					title: "Список одним рядком",
					story: [{
						speaker: "note",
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
				squares$1,
				evenSlots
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
						speaker: "note",
						text: "Python уміє швидко знайти в списку найбільше, найменше та потрібну частину."
					}],
					explain: [
						"`max(nums)` і `min(nums)` — найбільший і найменший елементи. `nums.index(x)` повертає індекс першого елемента зі значенням x. Індекси починаються з 0.",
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
				spread,
				queue,
				unload,
				broken,
				{
					kind: "lesson",
					id: "sort-lesson",
					title: "Сортування",
					story: [{
						speaker: "note",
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
				leaderboard,
				sortArchive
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
						speaker: "note",
						text: "Рядки теж мають свої команди-методи. Рядки незмінні: методи можуть повертати новий рядок або інший результат, не змінюючи початкового."
					}],
					explain: [
						"`s.strip()` прибирає пробіли на краях. `s.isdigit()` повертає True, якщо рядок непорожній і всі його символи є цифрами.",
						"`s.count(\"о\")` рахує, скільки разів трапляється `о`. `s.find(\"ра\")` — номер, з якого `ра` починається (або -1).",
						"`s.replace(\"а\", \"*\")` замінює всі `а` на `*`. `s.startswith(\"ко\")` і `s.endswith(\"ос\")` перевіряють початок і кінець.",
						"`s.upper()` повертає рядок із літерами у верхньому регістрі, а `s.lower()` — у нижньому. `\"-\".join(words)` з'єднує список рядків дефісом."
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
				callsigns,
				pyFiles,
				findWord,
				commands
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
						speaker: "note",
						text: "Модуль — набір готових команд. У модулі `math` — математика: корені, округлення, число π."
					}],
					explain: [
						"`import math` підключає модуль. Його команди пишемо з `math.` на початку.",
						"`math.sqrt(x)` — квадратний корінь. `math.hypot(a, b)` — гіпотенуза, тобто `math.sqrt(a * a + b * b)`. `math.pi` — число π ≈ 3.14159.",
						"`math.ceil(x)` повертає найменше ціле число, не менше за x, а `math.floor(x)` — найбільше ціле число, не більше за x: `math.ceil(2.1)` — 3, `math.floor(2.9)` — 2."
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
		speaker: "client",
		text: "Усі дані впорядковано: списки, рядки й модуль math працюють у твоїх програмах."
	}, {
		speaker: "note",
		text: "Наступна місія — «Метеостанція»: словники й справжні дані з інтернету."
	}]
};
// src/quests/missions/game-studio.ts
/**
* Mission «Ігрова студія»: the student joins a small game studio and makes parts of a game. Numbers with `round`
* and `abs`, `elif`, functions, a window with `tkinter`, events and message windows, and drawing on a `Canvas`.
* It fits the Python topics of grade 7 (paragraphs 8–13) and their practical works.
*/
var trial$3 = (label, input, output, why, mistakes) => ({
	_tag: "Console",
	label,
	input,
	web: [],
	output,
	why,
	mistakes
});
var average$1 = program$5({
	id: "average",
	title: "Середня оцінка гри",
	story: [{
		speaker: "client",
		text: "Ігрова студія «Піксель» робить навчальні ігри для школярів. Троє тестувальників оцінили нову гру від 1 до 12. Студії потрібна середня оцінка, округлена до цілого."
	}],
	task: "Напиши програму, яка отримує три цілі оцінки гри від 1 до 12, кожну в окремому рядку. Обчисли середнє арифметичне та округли його до цілого за допомогою `round()`. Виведи лише результат.\nВхідні дані:\n`9`\n`10`\n`10`\nОчікуваний результат: `10`.",
	solution: "a = int(input())\nb = int(input())\nc = int(input())\nprint(round((a + b + c) / 3))\n",
	starter: "a = int(input(\"Оцінка 1: \"))\n",
	trials: [
		trial$3("Оцінки 10, 11, 12", "10\n11\n12", "11", "Середнє 10, 11 і 12 — це 11.", [{
			output: "11.0",
			why: "Середнє правильне, але треба округлити до цілого: `round(число)`."
		}]),
		trial$3("Оцінки 9, 10, 10", "9\n10\n10", "10", "29 / 3 = 9.666…, а округлено до цілого — 10.", [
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
		trial$3("Оцінки 7, 8, 10", "7\n8\n10", "8", "25 / 3 = 8.333…, а округлено до цілого — 8.", [])
	],
	mustUse: ["round"],
	hints: ["Щоб знайти середнє арифметичне, додай усі оцінки й поділи суму на їх кількість.", "Запиши середнє як `(a + b + c) / 3` і передай його в `round()`."],
	clue: "Гра отримала середню оцінку."
});
var difference = program$5({
	id: "difference",
	title: "Різниця рахунку",
	story: [{
		speaker: "note",
		text: "У грі двоє гравців. Табло має показувати, на скільки очок один випереджає іншого, і ця різниця не може бути від'ємною."
	}],
	task: "Напиши програму, яка отримує два цілі числа в окремих рядках — очки двох гравців. Обчисли абсолютну різницю за допомогою `abs()` і виведи її. Якщо очки рівні, результат 0.\nВхідні дані:\n`3`\n`15`\nОчікуваний результат: `12`.",
	solution: "a = int(input())\nb = int(input())\nprint(abs(a - b))\n",
	starter: "",
	trials: [
		trial$3("5 і 3", "5\n3", "2", "Різниця між 5 і 3 — це 2.", []),
		trial$3("3 і 15", "3\n15", "12", "Різниця між 3 і 15 — це 12, без мінуса.", [{
			output: "-12",
			why: "Різниця вийшла з мінусом. `abs()` прибирає знак: `abs(a - b)`."
		}]),
		trial$3("Нічия 7 і 7", "7\n7", "0", "Коли очок порівну, різниця 0.", [])
	],
	mustUse: ["abs"],
	hints: ["Відніми одне число від іншого.", "`abs(a - b)` дає різницю без знака мінус."],
	clue: "Табло показує, хто попереду і на скільки."
});
var rank = program$5({
	id: "rank",
	title: "Звання гравця",
	story: [{
		speaker: "client",
		text: "Гравці отримують звання за очки: до 10 — «Новачок», від 10 до 49 — «Гравець», від 50 — «Майстер»."
	}],
	task: "Напиши програму, яка отримує ціле число — кількість очок гравця. Використай `elif` і виведи одне звання: менше 10 — `Новачок`; від 10 до 49 включно — `Гравець`; 50 або більше — `Майстер`.\nВхідні дані: `50`.\nОчікуваний результат: `Майстер`.",
	solution: "score = int(input())\nif score < 10:\n    print(\"Новачок\")\nelif score < 50:\n    print(\"Гравець\")\nelse:\n    print(\"Майстер\")\n",
	starter: "score = int(input(\"Очки: \"))\n",
	trials: [
		trial$3("3 очки", "3", "Новачок", "З 3 очками гравець — `Новачок`.", []),
		trial$3("Рівно 10", "10", "Гравець", "10 очок — це вже `Гравець`: новачок лише тоді, коли менше за 10.", []),
		trial$3("49 очок", "49", "Гравець", "49 очок — ще `Гравець`.", [{
			output: "Гравець\nМайстер",
			why: "Програма вивела два звання. Пиши `elif` і `else`, тоді спрацює лише одна гілка."
		}]),
		trial$3("Рівно 50", "50", "Майстер", "50 очок — це вже `Майстер`.", []),
		trial$3("120 очок", "120", "Майстер", "120 очок — `Майстер`.", [{
			output: "Гравець\nМайстер",
			why: "Програма вивела два звання. Пиши `elif` і `else`, тоді спрацює лише одна гілка."
		}])
	],
	mustUse: ["elif"],
	hints: [
		"Визнач межі трьох звань. Почни перевірку з найменших значень.",
		"Друга: `elif score < 50:` — сюди потраплять лише ті, у кого 10 і більше.",
		"Усе інше — `else:`."
	],
	clue: "Гравці отримують звання."
});
var areas = program$5({
	id: "areas",
	title: "Коло чи квадрат",
	story: [{
		speaker: "note",
		text: "У грі є щити: круглий і квадратний. Гравець вибирає той, що має більшу площу. Площі рахують дві функції."
	}],
	task: "Напиши дві функції: `circle_area(r)` для площі круга радіусом `r` (3.14 · r · r) і `square_area(a)` для площі квадрата зі стороною `a` (a · a). Використай `def` і `return`. Програма отримує два невід'ємні цілі числа в окремих рядках: спочатку радіус, потім сторону квадрата. Порівняй площі та виведи `Коло`, якщо більша площа круга; `Квадрат`, якщо більша площа квадрата; `Однаково`, якщо площі рівні.\nВхідні дані:\n`1`\n`2`\nОчікуваний результат: `Квадрат`.",
	solution: "def circle_area(r):\n    return 3.14 * r * r\n\ndef square_area(a):\n    return a * a\n\nr = int(input())\na = int(input())\nif circle_area(r) > square_area(a):\n    print(\"Коло\")\nelif circle_area(r) < square_area(a):\n    print(\"Квадрат\")\nelse:\n    print(\"Однаково\")\n",
	starter: "def circle_area(r):\n    return 3.14 * r * r\n",
	trials: [
		trial$3("r = 1, a = 1", "1\n1", "Коло", "Площа кола 3.14, площа квадрата 1: більше в кола.", []),
		trial$3("r = 1, a = 2", "1\n2", "Квадрат", "Площа кола 3.14, площа квадрата 4: більше в квадрата.", []),
		trial$3("r = 10, a = 10", "10\n10", "Коло", "Площа кола 314, площа квадрата 100.", []),
		trial$3("r = 0, a = 0", "0\n0", "Однаково", "Обидві площі 0, тож вони однакові.", [])
	],
	mustUse: ["def", "return"],
	hints: [
		"Пригадай формулу площі квадрата. Друга функція має повернути цю площу.",
		"Функцію викликають із числом у дужках: `circle_area(r)` дає площу кола.",
		"Порівняй `circle_area(r)` і `square_area(a)` через `if`, `elif` і `else`."
	],
	clue: "Щити гри мають правильні площі."
});
var discount = program$5({
	id: "discount",
	title: "Знижка в ігровій крамниці",
	story: [{
		speaker: "client",
		text: "У крамниці гри діє акція: покупка від 1000 монет дешевшає на 10 %. Потрібна функція, яка рахує ціну зі знижкою."
	}],
	task: "Напиши функцію `final(price)` за допомогою `def` і `return`. Якщо ціна покупки становить щонайменше 1000 монет, функція повертає ціну зі знижкою 10 %. Інакше повертає початкову ціну. Програма отримує ціле число — ціну в монетах, викликає функцію та виводить результат без додаткового тексту.\nВхідні дані: `1200`.\nОчікуваний результат: `1080.0`.",
	solution: "def final(price):\n    if price >= 1000:\n        return price * 0.9\n    else:\n        return price\n\nprice = int(input())\nprint(final(price))\n",
	starter: "def final(price):\n",
	trials: [
		trial$3("1200 монет", "1200", "1080.0", "1200 − 10 % = 1080.0.", [{
			output: "120.0",
			why: "Функція повернула саму знижку. Ціна зі знижкою — це `price * 0.9` (або `price - price * 0.1`)."
		}]),
		trial$3("500 монет", "500", "500", "Покупка до 1000 монет без знижки: 500.", [{
			output: "450.0",
			why: "Знижка діє лише від 1000 монет. Перевір умову `if price >= 1000:`."
		}]),
		trial$3("Рівно 1000", "1000", "900.0", "Від 1000 монет знижка вже діє: 900.0. Використай `>=`, а не `>`.", [])
	],
	mustUse: ["def", "return"],
	hints: [
		"Якщо знижка становить 10 %, покупець сплачує 90 % початкової ціни. Визнач, коли застосувати знижку.",
		"Перевір `price >= 1000`: тоді поверни `price * 0.9`, інакше поверни початкову ціну.",
		"Виклик: `print(final(price))`."
	],
	clue: "Крамниця рахує знижки сама."
});
var quizWindow = program$5({
	id: "quiz-window",
	title: "Вікно гри",
	story: [{
		speaker: "note",
		text: "Справжня гра має своє вікно. Студія робить вікно для шкільної вікторини."
	}],
	task: "Створи програму з `tkinter`, яка відкриває вікно `Tk()` із заголовком `Вікторина 7-Б`, шириною 400 і висотою 300 пікселів. Задай жовтий фон (`yellow`). Запусти `mainloop()`, щоб вікно залишалося відкритим.",
	solution: `from tkinter import *

root = Tk()
root.title("Вікторина 7-Б")
root.geometry("400x300")
root["bg"] = "yellow"
root.mainloop()
`,
	starter: "from tkinter import *\n\nroot = Tk()\n",
	trials: [trial$5("Вікно вікторини", [], [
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
var chameleon = program$5({
	id: "chameleon",
	title: "Гра «Хамелеон»",
	story: [{
		speaker: "client",
		text: "Нова гра студії — «Хамелеон». Вікно змінює колір від клацання і вітає гравця, коли той натискає клавішу."
	}],
	task: "Створи вікно «Хамелеон» за допомогою `tkinter`. Використай `bind()` для обробки двох подій: клацання лівою кнопкою миші у вікні змінює фон на зелений (`green`); натискання будь-якої клавіші відкриває повідомлення `Рівень пройдено!` за допомогою `showinfo()`.",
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
	trials: [trial$5("Клацання у вікні", [{
		_tag: "Tap",
		x: 150,
		y: 100
	}], [{
		_tag: "Background",
		color: "green"
	}], "Після клацання фон має стати зеленим. Прив'яжи функцію до клацання: `root.bind(\"<1>\", click)`."), trial$5("Натискання клавіші", [{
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
var grow = program$5({
	id: "grow",
	title: "Великий екран",
	story: [{
		speaker: "note",
		text: "Гравці просять кнопку для великого екрана. Нехай це буде клавіша Enter."
	}],
	task: "Створи вікно із заголовком `Гра`, шириною 300 і висотою 200 пікселів. За допомогою `bind()` оброби натискання Enter (`<Return>`): після нього розмір вікна має стати 500 × 400, а заголовок — `Великий екран`. Натискання інших клавіш не повинно змінювати вікно.",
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
	trials: [trial$5("Натиснули Enter", [{
		_tag: "Key",
		key: "Enter"
	}], [{
		_tag: "Size",
		width: 500,
		height: 400
	}, {
		_tag: "Title",
		text: "Великий екран"
	}], "Після Enter вікно має стати 500x400 із заголовком «Великий екран». Прив'яжи функцію до `<Return>`."), trial$5("Натиснули іншу клавішу", [{
		_tag: "Key",
		key: "a"
	}], [{
		_tag: "Size",
		width: 300,
		height: 200
	}, {
		_tag: "Title",
		text: "Гра"
	}], "Інші клавіші не мають змінювати вікно. Прив'яжи функцію саме до `<Return>`, а не до `<KeyPress>`.")],
	mustUse: ["bind"],
	hints: [
		"На початку: `root.geometry(\"300x200\")`.",
		"У функції `def grow(event):` зміни розмір і заголовок.",
		"`root.bind(\"<Return>\", grow)` — функція спрацює лише від Enter."
	],
	clue: "Гра вміє розгортатися на великий екран."
});
var medal = program$5({
	id: "medal",
	title: "Медалі турніру",
	story: [{
		speaker: "client",
		text: "На турнірі гри медалі дають за перші три місця. Усі інші отримують грамоту учасника."
	}],
	task: "Напиши програму, яка отримує ціле число — місце гравця в турнірі. Використай `elif` і виведи одне повідомлення: 1 — `Золото`; 2 — `Срібло`; 3 — `Бронза`; будь-яке інше місце — `Грамота`.\nВхідні дані: `3`.\nОчікуваний результат: `Бронза`.",
	solution: "place = int(input())\nif place == 1:\n    print(\"Золото\")\nelif place == 2:\n    print(\"Срібло\")\nelif place == 3:\n    print(\"Бронза\")\nelse:\n    print(\"Грамота\")\n",
	starter: "place = int(input(\"Місце: \"))\n",
	trials: [
		trial$3("Перше місце", "1", "Золото", "За 1 місце — `Золото`.", []),
		trial$3("Друге місце", "2", "Срібло", "За 2 місце — `Срібло`.", []),
		trial$3("Третє місце", "3", "Бронза", "За 3 місце — `Бронза`.", []),
		trial$3("Сьоме місце", "7", "Грамота", "Місце 7 без медалі: `Грамота`.", [{
			output: "Бронза\nГрамота",
			why: "Програма вивела два рядки. Пиши умови через `elif`, а останню гілку — `else`."
		}])
	],
	mustUse: ["elif"],
	hints: [
		"Перевірка рівності — `==`: `if place == 1:`.",
		"Далі `elif place == 2:` і `elif place == 3:`.",
		"Усі інші місця — `else:`."
	],
	clue: "Медалі турніру роздано."
});
var health = program$5({
	id: "health",
	title: "Смужка здоров'я",
	story: [{
		speaker: "note",
		text: "Над героєм гри видно стан здоров'я. Від 80 очок — `Повне`, від 30 — `Поранений`, від 1 — `Критичний`, а 0 — `Гра закінчена`."
	}],
	task: "Напиши програму, яка отримує ціле число від 0 до 100 — очки здоров'я персонажа. Використай `elif` і виведи один стан: 80–100 — `Повне`; 30–79 — `Поранений`; 1–29 — `Критичний`; 0 — `Гра закінчена`.\nВхідні дані: `30`.\nОчікуваний результат: `Поранений`.",
	solution: "hp = int(input())\nif hp >= 80:\n    print(\"Повне\")\nelif hp >= 30:\n    print(\"Поранений\")\nelif hp >= 1:\n    print(\"Критичний\")\nelse:\n    print(\"Гра закінчена\")\n",
	starter: "hp = int(input(\"Здоров'я: \"))\n",
	trials: [
		trial$3("100 очок", "100", "Повне", "100 — це більше за 80.", []),
		trial$3("Рівно 80", "80", "Повне", "80 уже `Повне`: умова `hp >= 80`.", [{
			output: "Поранений",
			why: "80 очок — це вже `Повне`. Використай `>=`, а не `>`."
		}]),
		trial$3("Рівно 79", "79", "Поранений", "79 ще належить до діапазону 30–79.", []),
		trial$3("Рівно 30", "30", "Поранений", "30 — нижня межа стану Поранений.", []),
		trial$3("Рівно 29", "29", "Критичний", "29 — верхня межа критичного стану.", []),
		trial$3("Рівно 1", "1", "Критичний", "За одного очка гра ще не закінчена.", []),
		trial$3("45 очок", "45", "Поранений", "45 менше за 80, але не менше за 30.", []),
		trial$3("5 очок", "5", "Критичний", "5 менше за 30, але більше за 0.", []),
		trial$3("0 очок", "0", "Гра закінчена", "Коли здоров'я 0, гра закінчена.", [])
	],
	mustUse: ["elif"],
	hints: ["Перевіряй від найбільшого: спершу `if hp >= 80:`.", "Далі `elif hp >= 30:` і `elif hp >= 1:`, а решта — `else:`."],
	clue: "Герой бачить своє здоров'я."
});
var points = program$5({
	id: "level-points",
	title: "Очки за рівень",
	story: [{
		speaker: "client",
		text: "За кожного переможеного монстра гра дає 10 очок, а за кожну зірку — 50. Потрібна функція, яка рахує очки за рівень."
	}],
	task: "Напиши функцію `points(monsters, stars)` за допомогою `def` і `return`. Вона повертає загальну кількість очок: 10 за кожного переможеного монстра та 50 за кожну зібрану зірку. Програма отримує два цілі числа в окремих рядках: кількість монстрів і кількість зірок. Виведи результат виклику функції.\nВхідні дані:\n`3`\n`2`\nОчікуваний результат: `130`.",
	solution: "def points(monsters, stars):\n    return monsters * 10 + stars * 50\n\nm = int(input())\ns = int(input())\nprint(points(m, s))\n",
	starter: "def points(monsters, stars):\n",
	trials: [
		trial$3("3 монстри, 2 зірки", "3\n2", "130", "3 · 10 + 2 · 50 = 130.", [{
			output: "None",
			why: "Функція нічого не повернула. Допиши `return monsters * 10 + stars * 50`."
		}]),
		trial$3("Без зірок", "7\n0", "70", "7 · 10 = 70.", []),
		trial$3("Лише зірки", "0\n3", "150", "3 · 50 = 150.", [])
	],
	mustUse: ["def", "return"],
	hints: ["Усередині функції: `return monsters * 10 + stars * 50`.", "Виклик: `print(points(m, s))`."],
	clue: "Гра рахує очки за рівень."
});
var best = program$5({
	id: "best-score",
	title: "Кращий результат",
	story: [{
		speaker: "note",
		text: "Гра зберігає лише кращий результат. Напиши функцію, яка з двох чисел повертає більше. Функцію `max` не використовуй: порівняй числа через `if`."
	}],
	task: "Напиши функцію `best(a, b)` за допомогою `def` і `return`, яка повертає більше з двох чисел (якщо вони рівні, повертає це число). Програма отримує три цілі числа — результати трьох спроб, кожне в окремому рядку. Виклич `best` двічі, щоб визначити найбільший результат, і виведи його.\nВхідні дані:\n`40`\n`95`\n`60`\nОчікуваний результат: `95`.",
	solution: "def best(a, b):\n    if a > b:\n        return a\n    return b\n\nx = int(input())\ny = int(input())\nz = int(input())\nprint(best(best(x, y), z))\n",
	starter: "def best(a, b):\n",
	trials: [
		trial$3("Кращий посередині", "40\n95\n60", "95", "З 40, 95 і 60 кращий — 95.", []),
		trial$3("Кращий в кінці", "10\n20\n30", "30", "Кращий — останній, 30.", [{
			output: "20",
			why: "Програма порівняла лише дві перші спроби. Результат `best(x, y)` порівняй ще з `z`."
		}]),
		trial$3("Рівні", "50\n50\n50", "50", "Усі однакові — кращий 50.", [])
	],
	mustUse: ["def", "return"],
	hints: ["Спочатку порівняй два результати, а потім переможця цього порівняння з третім результатом.", "У функції порівняй `a` і `b` через `if` та поверни більше. Використай результат першого виклику як аргумент другого: `best(best(x, y), z)`."],
	clue: "Кращий результат збережено."
});
var cover = program$5({
	id: "cover",
	title: "Обкладинка гри",
	story: [{
		speaker: "client",
		text: "Грі потрібна обкладинка: будиночок під сонцем. Її малюють на полотні `Canvas`."
	}],
	task: "Створи полотно `Canvas` шириною 400 і висотою 300 пікселів. Намалюй будиночок: помаранчевий (`orange`) прямокутник, над ним коричневий (`brown`) трикутний дах за допомогою `create_polygon()`, поруч жовте (`yellow`) кругле сонце за допомогою `create_oval()`.",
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
	trials: [trial$5("Обкладинка", [], [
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
		},
		{ _tag: "CanvasHouse" }
	], "Перевір фігури й кольори: `fill=\"orange\"`, `fill=\"brown\"`, `fill=\"yellow\"`. І не забудь `c.pack()`.")],
	mustUse: ["Canvas"],
	hints: [
		"Полотно: `c = Canvas(root, width=400, height=300, bg=\"white\")` і `c.pack()`.",
		"Прямокутник задають двома кутами: `c.create_rectangle(100, 200, 220, 300, fill=\"orange\")`.",
		"Трикутник — три точки: `c.create_polygon(100, 200, 220, 200, 160, 130, fill=\"brown\")`."
	],
	clue: "Обкладинка гри готова."
});
var forest = program$5({
	id: "forest",
	title: "Ліс для рівня",
	story: [{
		speaker: "note",
		text: "Для рівня гри потрібен ліс. Малювати кожну ялинку окремо довго, тому потрібна функція `tree`."
	}],
	task: "Напиши функцію `tree(x, y, a)` за допомогою `def`, яка малює зелений (`green`) трикутник. Його основа простягається від точки `(x, y)` до `(x + a, y)`, де `a` — ширина основи. Верхівка розташована на 100 пікселів вище середини основи (на полотні координата y зменшується вгору). Виклич функцію, щоб намалювати щонайменше три ялинки.",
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
	trials: [trial$5("Три ялинки", [], [{
		_tag: "CanvasTrees",
		count: 3
	}], "На полотні мають бути щонайменше три зелені трикутники. Виклич функцію `tree` тричі.")],
	mustUse: ["def"],
	hints: [
		"Знайди середину основи. Пригадай, у якому напрямку зменшується координата y.",
		"`def tree(x, y, a):` і в ній `c.create_polygon(x, y, x + a, y, x + a // 2, y - 100, fill=\"green\")`.",
		"Виклич функцію тричі з різними числами: `tree(10, 290, 80)`."
	],
	clue: "Рівень гри має свій ліс."
});
var board = program$5({
	id: "game-board",
	title: "Поле для хрестиків-нуликів",
	story: [{
		speaker: "client",
		text: "Для нової гри треба поле 3 на 3: дві вертикальні й дві горизонтальні лінії на полотні 300 на 300."
	}],
	task: "Створи полотно шириною і висотою 300 пікселів. За допомогою `for` і `create_line()` проведи дві вертикальні лінії на x = 100 і x = 200 та дві горизонтальні на y = 100 і y = 200, від одного краю полотна до іншого. Має утворитися поле 3 × 3.",
	solution: `from tkinter import *

root = Tk()
root.title("Ігрове поле")
c = Canvas(root, width=300, height=300, bg="white")
c.pack()
for i in range(1, 3):
    c.create_line(i * 100, 0, i * 100, 300)
    c.create_line(0, i * 100, 300, i * 100)
root.mainloop()
`,
	starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Ігрове поле\")\nc = Canvas(root, width=300, height=300, bg=\"white\")\nc.pack()\n\nroot.mainloop()\n",
	trials: [trial$5("Поле", [], [{ _tag: "CanvasBoard" }], "На полотні мають бути щонайменше чотири лінії. Лінію задають двома точками: `c.create_line(x1, y1, x2, y2)`.")],
	mustUse: ["for", "create_line"],
	hints: [
		"Вертикальна лінія: `c.create_line(100, 0, 100, 300)`.",
		"У циклі `for i in range(1, 3):` число `i * 100` дає 100 і 200.",
		"У тому самому циклі намалюй і горизонтальну: `c.create_line(0, i * 100, 300, i * 100)`."
	],
	clue: "Поле для гри накреслено."
});
var gameStudio = {
	id: "game-studio",
	title: "Ігрова студія",
	summary: "Замовлення ігрової студії «Піксель»: оцінки гри, звання гравців, функції для щитів і знижок, вікно гри, гра «Хамелеон» з подіями й обкладинка на полотні. Теми: round, elif, функції, tkinter, Canvas.",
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
						speaker: "note",
						text: "Ділення в Python часто дає дробове число. Його зручно округлювати."
					}],
					explain: [
						"При діленні цілих або дробових чисел оператор `/` повертає число типу `float`: `7 / 2` — це `3.5`, а `6 / 2` — це `3.0`.",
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
				average$1,
				difference
			]
		},
		{
			id: "ranks",
			title: "Звання",
			fits: ["6-20", "7-9"],
			topics: "if, elif, else",
			steps: [
				{
					kind: "lesson",
					id: "elif-lesson",
					title: "Кілька гілок",
					story: [{
						speaker: "note",
						text: "Коли варіантів більше двох, між `if` і `else` ставлять `elif`."
					}],
					explain: [
						"`elif` — це скорочення від «else if»: «а інакше, якщо…». Таких гілок може бути скільки завгодно.",
						"Python перевіряє умови згори вниз і виконує лише першу гілку з істинною умовою. Решту він пропускає.",
						"`else` в кінці спрацює, коли жодна умова не істинна."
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
				},
				rank,
				medal,
				health
			]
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
						speaker: "note",
						text: "Функція — це іменований блок коду, який виконує певну дію. Її пишуть один раз, а викликають скільки треба."
					}],
					explain: [
						"`def назва(параметри):` створює функцію. Рядки з відступом — її тіло: вони виконуються, коли функцію викликають.",
						"`return значення` повертає результат. Тоді виклик функції можна вивести, присвоїти змінній чи порівняти: `print(area(3, 4))`.",
						"Визначення функції має виконатися до її першого виклику."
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
				discount,
				points,
				best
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
					speaker: "note",
					text: "Модуль `tkinter` малює вікна. Спочатку — порожнє вікно із заголовком."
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
						speaker: "note",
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
						speaker: "note",
						text: "На полотні `Canvas` малюють фігури за координатами. Відлік іде від лівого верхнього кута, а вісь y дивиться вниз."
					}],
					explain: [
						"`c = Canvas(root, width=400, height=300, bg=\"white\")` створює полотно, а `c.pack()` ставить його у вікно.",
						"`c.create_rectangle(x1, y1, x2, y2)` малює прямокутник за двома протилежними кутами, `c.create_oval(…)` — овал у такому прямокутнику.",
						"`c.create_polygon(x1, y1, x2, y2, x3, y3)` з'єднує точки у багатокутник, `c.create_line(…)` малює лінію.",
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
				board,
				forest
			]
		}
	],
	ending: [{
		speaker: "client",
		text: "Замовлення студії виконано: оцінки, звання, крамниця, вікно гри, «Хамелеон» і обкладинка працюють."
	}, {
		speaker: "note",
		text: "Наступна місія — «Свій калькулятор»: кнопки, написи й поля для введення."
	}]
};
// src/quests/missions/space-station.ts
/**
* Mission 1 of the course «EduPython Lab», «Перші замовлення»: the student writes small programs for clients (a
* cinema, a school, a sports club) with `print`, `input`, arithmetic, `if`, `else` and `for`. Every program is
* checked by its output on several inputs, so any correct program is accepted. The id `space-station` and the ids of
* the steps stay from the first version of the course, so saved progress keeps working.
*/
var trial$2 = (label, input, output, why, mistakes) => ({
	_tag: "Console",
	label,
	input,
	web: [],
	output,
	why,
	mistakes
});
var program$3 = (s) => ({
	kind: "program",
	mustUse: [],
	...s
});
/** Numbers typed with `input()` stay text: "7" + "3" is "73". */
var glued = (a, b) => ({
	output: a + b,
	why: `Програма склеїла ${a} і ${b} як текст. Те, що повертає \`input()\`, — це рядок. Перетвори його на число: \`int(input())\`.`
});
var greeting = program$3({
	id: "greeting",
	title: "Афіша кінотеатру",
	story: [{
		speaker: "client",
		text: "Кінотеатр «Промінь»: на екрані біля входу потрібна афіша на сьогодні — назва кінотеатру й час сеансів."
	}],
	task: "Напиши програму, яка виводить рівно два рядки за зразком. Вхідних даних немає.\nОчікуваний результат:\n`Кінотеатр «Промінь»`\n`Сеанси: 12:00, 15:30, 19:00`",
	solution: "print(\"Кінотеатр «Промінь»\")\nprint(\"Сеанси: 12:00, 15:30, 19:00\")\n",
	starter: "",
	trials: [trial$2("Афіша на сьогодні", "", "Кінотеатр «Промінь»\nСеанси: 12:00, 15:30, 19:00", "Афіша не збігається зі зразком. Порівняй кожен рядок: літери, лапки «», двокрапки, коми й пробіли.", [])],
	hints: [
		"Кожен рядок афіші — окремий виклик `print()`.",
		"Текст пиши в лапках `\"...\"`. Лапки «» всередині тексту — це звичайні символи, їх просто скопіюй.",
		"`print(\"Кінотеатр «Промінь»\")` і ще один `print` для рядка із сеансами."
	],
	clue: "Афіша кінотеатру готова."
});
var water = program$3({
	id: "water",
	title: "Місця в залі",
	story: [{
		speaker: "client",
		text: "Кінотеатру треба знати, скільки квитків можна продати на один сеанс. У великому залі 12 рядів по 18 місць."
	}, {
		speaker: "note",
		text: "Python рахує, як калькулятор: `*` — множення. Число не треба рахувати самому, його обчислює програма."
	}],
	task: "Напиши програму, яка обчислює кількість місць у залі: 12 рядів, у кожному 18 місць. Вхідних даних немає. Виведи лише число.\nОчікуваний результат: `216`.",
	solution: "print(12 * 18)\n",
	starter: "",
	trials: [trial$2("Великий зал", "", "216", "Число неправильне. Перемнож кількість рядів на кількість місць у ряду.", [{
		output: "12 * 18",
		why: "Програма вивела вираз як текст. Прибери лапки: `print(12 * 18)`."
	}, {
		output: "30",
		why: "Програма додала числа. Кількість місць — це добуток: `12 * 18`."
	}])],
	hints: ["Множення в Python пишеться зірочкою: `*`.", "`print(12 * 18)` — без лапок, щоб Python обчислив результат."],
	clue: "У великому залі 216 місць."
});
var hello = program$3({
	id: "hello",
	title: "Чек для покупця",
	story: [{
		speaker: "client",
		text: "Каса кінотеатру питає ім'я покупця і друкує на чеку подяку з цим ім'ям."
	}],
	task: "Напиши програму, яка за допомогою `input()` отримує ім'я покупця та виводить `Дякуємо за покупку, ІМ'Я!`, підставивши введене ім'я замість ІМ'Я.\nВхідні дані: `Олена`.\nОчікуваний результат: `Дякуємо за покупку, Олена!`.",
	solution: "name = input(\"Ім'я покупця: \")\nprint(\"Дякуємо за покупку, \" + name + \"!\")\n",
	starter: "name = input(\"Ім'я покупця: \")\n",
	trials: [trial$2("Покупець Олена", "Олена", "Дякуємо за покупку, Олена!", "Рядок має бути точно за зразком: `Дякуємо за покупку, ` + ім'я + `!`.", [{
		output: "Дякуємо за покупку, name!",
		why: "Програма вивела слово «name», а не ім'я покупця. Змінну пиши без лапок: `\"Дякуємо за покупку, \" + name + \"!\"`."
	}, {
		output: "Дякуємо за покупку, Олена !",
		why: "Перед знаком оклику з'явився зайвий пробіл: `print` з комами ставить пробіли між значеннями. Склей рядки через `+`."
	}]), trial$2("Покупець Тарас", "Тарас", "Дякуємо за покупку, Тарас!", "Програма має підставляти те ім'я, яке ввели, а не одне й те саме.", [{
		output: "Дякуємо за покупку, Тарас !",
		why: "Перед знаком оклику з'явився зайвий пробіл. Склей рядки через `+`."
	}])],
	mustUse: ["input"],
	hints: ["Ім'я вже зберігається у змінній `name`. Тепер виведи його разом із подякою.", "Рядки можна склеїти знаком `+`: `\"Дякуємо за покупку, \" + name + \"!\"`."],
	clue: "Каса друкує чек з ім'ям покупця."
});
var fuel = program$3({
	id: "fuel",
	title: "Кількість квитків",
	story: [{
		speaker: "client",
		text: "Касир вводить, скільки продано дорослих квитків і скільки дитячих. Програма має показати, скільки квитків разом."
	}, {
		speaker: "note",
		text: "`input()` завжди повертає текст. Текст «7» плюс текст «3» — це «73», а не 10."
	}],
	task: "Виправ початкову програму. Вона отримує два цілі числа: кількість дорослих і кількість дитячих квитків, кожне в окремому рядку. Перетвори введені значення на числа за допомогою `int()` і виведи лише їхню суму.\nВхідні дані (два рядки):\n`7`\n`3`\nОчікуваний результат: `10`.",
	solution: "a = int(input())\nb = int(input())\nprint(a + b)\n",
	starter: "a = input(\"Дорослих: \")\nb = input(\"Дитячих: \")\nprint(a + b)\n",
	trials: [
		trial$2("7 дорослих і 3 дитячих", "7\n3", "10", "Сума неправильна. Програма має додати два числа, які ввели.", [glued("7", "3")]),
		trial$2("25 дорослих і 17 дитячих", "25\n17", "42", "Сума неправильна. Програма має додати два числа, які ввели.", [glued("25", "17")]),
		trial$2("Лише дитячі квитки", "0\n12", "12", "Сума неправильна. Програма має додати два числа, які ввели.", [glued("0", "12")])
	],
	mustUse: ["int"],
	hints: ["Запусти початкову програму з числами 7 і 3. Результат «73» — це склеєний текст.", "Перетвори текст на число функцією `int()`: `a = int(input(\"Дорослих: \"))`."],
	clue: "Каса правильно рахує кількість квитків."
});
var session = program$3({
	id: "session",
	title: "Тривалість фільму",
	story: [{
		speaker: "client",
		text: "У базі кінотеатру тривалість фільму записана в хвилинах. На афіші її треба показувати в годинах і хвилинах."
	}, {
		speaker: "note",
		text: "`//` ділить націло (`135 // 60` дає `2`), а `%` дає остачу від ділення (`135 % 60` дає `15`)."
	}],
	task: "Допиши програму, яка отримує цілу невід'ємну кількість хвилин. Обчисли кількість повних годин і решту хвилин. Виведи один рядок у форматі `2 год 15 хв`. Навіть якщо годин або хвилин 0, виведи це число.\nВхідні дані: `135`.\nОчікуваний результат: `2 год 15 хв`.",
	solution: "m = int(input())\nprint(m // 60, \"год\", m % 60, \"хв\")\n",
	starter: "m = int(input(\"Хвилин: \"))\n",
	trials: [
		trial$2("Фільм на 135 хв", "135", "2 год 15 хв", "Перевір години (`m // 60`) і хвилини (`m % 60`) та формат: `2 год 15 хв`.", [{
			output: "2.25 год 15 хв",
			why: "Звичайне ділення `/` дає дріб. Для цілих годин потрібне ділення націло: `//`."
		}]),
		trial$2("Рівно 60 хв", "60", "1 год 0 хв", "Перевір години (`m // 60`) і хвилини (`m % 60`) та формат.", [{
			output: "1.0 год 0 хв",
			why: "Звичайне ділення `/` дає дріб. Для цілих годин потрібне ділення націло: `//`."
		}]),
		trial$2("Мультфільм на 59 хв", "59", "0 год 59 хв", "Навіть якщо годин 0, програма все одно має їх показати: `0 год 59 хв`.", [])
	],
	hints: ["Години: `m // 60`. Хвилини, що лишилися: `m % 60`.", "`print(m // 60, \"год\", m % 60, \"хв\")` — кома ставить пробіл між значеннями."],
	clue: "Афіша показує тривалість у годинах і хвилинах."
});
var temperature = program$3({
	id: "temperature",
	title: "Температура в класі",
	story: [{
		speaker: "client",
		text: "Школа ставить у класах датчики температури. Табло біля дверей має показувати, чи комфортно в класі. Норма — від 18 до 24 градусів."
	}, {
		speaker: "note",
		text: "Програма має сама вирішити, яке повідомлення вивести. Для цього є команда `if`."
	}],
	task: "Напиши програму, яка отримує цілу температуру в градусах. Використай `if` і виведи одне повідомлення: менше 18 — `Холодно`; від 18 до 24 включно — `Норма`; більше 24 — `Жарко`.\nВхідні дані: `24`.\nОчікуваний результат: `Норма`.",
	solution: "t = int(input())\nif t > 24:\n    print(\"Жарко\")\nif t < 18:\n    print(\"Холодно\")\nif t >= 18 and t <= 24:\n    print(\"Норма\")\n",
	starter: "t = int(input(\"Температура: \"))\n",
	trials: [
		trial$2("28°", "28", "Жарко", "При 28 градусах потрібно вивести `Жарко`.", []),
		trial$2("15°", "15", "Холодно", "При 15 градусах потрібно вивести `Холодно`.", []),
		trial$2("21°", "21", "Норма", "При 21 градусі потрібно вивести `Норма`.", [{
			output: "Жарко\nНорма",
			why: "Програма вивела два слова. `Норма` має виводитися лише тоді, коли температура від 18 до 24: `if t >= 18 and t <= 24:`."
		}]),
		trial$2("Рівно 24°", "24", "Норма", "24 градуси — це ще норма: жарко лише тоді, коли більше за 24. Використай `>`, а не `>=`.", []),
		trial$2("Рівно 18°", "18", "Норма", "18 градусів — це ще норма: холодно лише тоді, коли менше за 18. Використай `<`, а не `<=`.", [])
	],
	mustUse: ["if"],
	hints: [
		"Розділи всі температури на три групи. Які значення належать до кожної групи?",
		"Друга перевірка — `if t < 18:`. Третя має бути істинною, коли температура від 18 до 24: `if t >= 18 and t <= 24:`.",
		"Не забувай двокрапку в кінці рядка з `if` і відступ у 4 пробіли."
	],
	clue: "Табло показує, чи комфортно в класі."
});
var password = program$3({
	id: "password",
	title: "Код доступу до панелі",
	story: [{
		speaker: "client",
		text: "Налаштування датчиків має змінювати лише завгосп. Панель відкривається за кодом `клас7`."
	}, {
		speaker: "note",
		text: "Щоб порівняти два значення, пиши `==` (два знаки рівності). Один знак `=` присвоює значення змінній."
	}],
	task: "Напиши програму, яка отримує код (рядок). Якщо він точно збігається з `клас7`, виведи `Доступ дозволено`, інакше — `Доступ заборонено`. Великі й малі літери розрізняються. Використай `if` і `else`.\nВхідні дані: `Клас7`.\nОчікуваний результат: `Доступ заборонено`.",
	solution: "p = input()\nif p == \"клас7\":\n    print(\"Доступ дозволено\")\nelse:\n    print(\"Доступ заборонено\")\n",
	starter: "p = input(\"Код: \")\n",
	trials: [
		trial$2("Правильний код", "клас7", "Доступ дозволено", "З правильним кодом `клас7` панель має відкритися.", []),
		trial$2("Код 1234", "1234", "Доступ заборонено", "З іншим кодом панель має лишитися закритою.", []),
		trial$2("Код «Клас7» з великої літери", "Клас7", "Доступ заборонено", "Для Python «Клас7» і «клас7» — різні рядки. Код має збігатися точно.", [])
	],
	mustUse: ["if", "else"],
	hints: ["Порівняй змінну з кодом: `if p == \"клас7\":`.", "Код — це текст, тому він у лапках. Функція `int()` тут не потрібна."],
	clue: "Панель датчиків відкривається лише за кодом."
});
var countdown = program$3({
	id: "countdown",
	title: "Відлік перед стартом",
	story: [{
		speaker: "client",
		text: "Спортклуб «Темп» замовив таймер для забігів. Перед стартом таймер показує зворотний відлік."
	}, {
		speaker: "note",
		text: "`range` уміє рахувати й назад: `range(5, 0, -1)` дає 5, 4, 3, 2, 1."
	}],
	task: "Напиши програму, яка отримує додатне ціле число `n` — початок зворотного відліку. За допомогою циклу `for` виведи числа від `n` до 1 включно, кожне в окремому рядку. Після відліку один раз виведи `Старт!`.\nВхідні дані: `3`.\nОчікуваний результат:\n`3`\n`2`\n`1`\n`Старт!`",
	solution: "n = int(input())\nfor i in range(n, 0, -1):\n    print(i)\nprint(\"Старт!\")\n",
	starter: "n = int(input(\"Відлік від: \"))\n",
	trials: [
		trial$2("Відлік від 3", "3", "3\n2\n1\nСтарт!", "Потрібні числа 3, 2, 1, а тоді `Старт!` один раз.", [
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
		trial$2("Відлік від 5", "5", "5\n4\n3\n2\n1\nСтарт!", "Потрібні числа від 5 до 1, а тоді `Старт!`.", []),
		trial$2("Відлік від 1", "1", "1\nСтарт!", "Від 1 відлік короткий: `1`, а тоді `Старт!`.", [])
	],
	mustUse: ["for"],
	hints: ["Цикл `for i in range(n, 0, -1):` дає числа від n до 1.", "`print(\"Старт!\")` пиши без відступу, після циклу, щоб він спрацював один раз."],
	clue: "Таймер показує відлік перед стартом."
});
var cargo = program$3({
	id: "cargo",
	title: "Час забігу",
	story: [{
		speaker: "client",
		text: "Тренер вводить, скільки кіл пробіг спортсмен, а потім час кожного кола в секундах. Програма має показати загальний час."
	}],
	task: "Напиши програму, яка спочатку отримує ціле число `n` — кількість кіл, а потім `n` цілих чисел — час кожного кола в секундах. Кожне число вводиться в окремому рядку. За допомогою `for` обчисли та виведи лише загальний час.\nВхідні дані (чотири рядки):\n`3`\n`70`\n`65`\n`80`\nОчікуваний результат: `215`.",
	solution: "n = int(input())\ntotal = 0\nfor i in range(n):\n    total = total + int(input())\nprint(total)\n",
	starter: "n = int(input(\"Кіл: \"))\ntotal = 0\n",
	trials: [
		trial$2("3 кола", "3\n70\n65\n80", "215", "Час неправильний. Додай час кожного кола до `total`.", [{
			output: "80",
			why: "Програма показала лише останнє коло. Додавай до суми: `total = total + int(input())`."
		}, {
			output: "0",
			why: "Сума лишилася 0. Усередині циклу читай час кола й додавай його до `total`."
		}]),
		trial$2("Одне коло", "1\n90", "90", "Для одного кола загальний час дорівнює часу цього кола.", []),
		trial$2("4 однакові кола", "4\n60\n60\n60\n60", "240", "Час неправильний. Додай час кожного кола до `total`.", [{
			output: "60",
			why: "Програма показала лише останнє коло. Додавай до суми: `total = total + int(input())`."
		}])
	],
	mustUse: ["for"],
	hints: [
		"Цикл `for i in range(n):` повториться n разів — стільки, скільки кіл.",
		"У тілі циклу читай час кола й додавай його: `total = total + int(input())`.",
		"`print(total)` пиши після циклу, без відступу."
	],
	clue: "Таймер рахує загальний час забігу."
});
var orbit = {
	kind: "answer",
	id: "orbit",
	title: "План тренувань",
	story: [{
		speaker: "client",
		text: "Тренер складає план: у перший день 20 присідань, і кожного наступного дня на 2 більше. Програма рахує кількість через 10 днів."
	}],
	question: "Зміни початкову програму так, щоб вона обчислила кількість присідань через 30 днів. Запусти її та введи отримане число.",
	starter: "count = 20\nfor day in range(10):\n    count = count + 2\nprint(count)\n",
	accepted: ["80"],
	hints: ["Запусти програму: вона показує кількість через 10 днів.", "Зміни `range(10)` на `range(30)` і запусти ще раз."],
	clue: "Через 30 днів план — 80 присідань."
};
var mirror$1 = program$3({
	id: "mirror",
	title: "Дзеркальний шифр",
	story: [{
		speaker: "client",
		text: "Шкільний гурток програмування пересилає повідомлення, записані задом наперед. Потрібна програма, яка їх розшифровує."
	}, {
		speaker: "note",
		text: "Цикл `for` уміє йти по символах рядка: `for ch in s:`. Якщо кожен новий символ ставити на початок, рядок перевернеться."
	}],
	task: "Напиши програму, яка отримує рядок і за допомогою циклу `for` виводить усі його символи у зворотному порядку, включно з пробілами.\nВхідні дані: `код`.\nОчікуваний результат: `док`.",
	solution: "s = input()\nr = \"\"\nfor ch in s:\n    r = ch + r\nprint(r)\n",
	starter: "s = input(\"Повідомлення: \")\nr = \"\"\n",
	trials: [
		trial$2("Слово код", "код", "док", "Символи мають іти у зворотному порядку.", [{
			output: "код",
			why: "Рядок не перевернувся. Став кожен символ на початок: `r = ch + r`, а не `r = r + ch`."
		}]),
		trial$2("Слово кит", "кит", "тик", "Символи мають іти у зворотному порядку.", []),
		trial$2("Два слова", "ой ні", "ін йо", "Пробіл — теж символ, він також має опинитися на своєму місці.", [])
	],
	mustUse: ["for"],
	hints: ["Почни з порожнього рядка `r = \"\"` і пройди по символах: `for ch in s:`.", "У тілі циклу: `r = ch + r`. А `print(r)` — після циклу."],
	clue: "Розшифровувач готовий."
});
var spaceStation = {
	id: "space-station",
	title: "Перші замовлення",
	summary: "Ти пишеш програми для замовників: афішу й касу кінотеатру, табло температури для школи, таймер для спортклубу і розшифровувач повідомлень. Теми: print, змінні, input, if, for.",
	file: "main.py",
	chapters: [
		{
			id: "contact",
			fits: [
				"5-20",
				"5-21",
				"7-8"
			],
			title: "Афіша кінотеатру",
			topics: "print, арифметика",
			steps: [
				{
					kind: "lesson",
					id: "print-lesson",
					title: "Перша програма: print()",
					story: [{
						speaker: "note",
						text: "Програма — це послідовність команд, які комп'ютер виконує по черзі. Перша команда курсу виводить дані на екран."
					}],
					explain: [
						"`print()` виводить на екран те, що в дужках. Текст пишуть у лапках, а числа й обчислення — без лапок.",
						"Python рахує, як калькулятор: `+` додає, `-` віднімає, `*` множить, `/` ділить. `print(2 + 3)` виведе `5`, а `print(\"2 + 3\")` — сам текст `2 + 3`.",
						"Кожен `print()` закінчує рядок, тому наступний `print()` пише з нового рядка. Через кому можна вивести кілька значень: Python поставить між ними пробіл."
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
					example: "print(\"Сеанс о 19:00\")\nprint(\"Ціна квитка:\", 150, \"грн\")\nprint(\"Два квитки:\", 2 * 150, \"грн\")\n",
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
			title: "Каса кінотеатру",
			topics: "змінні, input, int, //, %",
			steps: [
				{
					kind: "lesson",
					id: "input-lesson",
					title: "Змінні та введення: input()",
					story: [{
						speaker: "note",
						text: "Каса працює з різними покупцями, тому програма має отримувати дані від людини під час роботи."
					}],
					explain: [
						"Змінна має назву й поточне значення. Команда `price = 150` присвоює змінній price значення 150. Далі назву змінної можна використовувати у виразах.",
						"`input()` чекає, доки людина щось введе й натисне Enter, і повертає введене як текст (рядок). Текст у дужках — підказка для людини: `input(\"Ім'я: \")`.",
						"Щоб рахувати з введеним числом, перетвори текст на ціле число: `int(input())`. Інакше `\"7\" + \"3\"` дасть `\"73\"`.",
						"`//` ділить націло, а `%` дає остачу: `17 // 5` — це `3`, а `17 % 5` — це `2`."
					],
					syntax: "змінна = input(\"Підказка: \")\nчисло = int(input())",
					notes: [
						{
							code: "name = input()",
							text: "Присвоює змінній `name` те, що ввела людина (текст)."
						},
						{
							code: "n = int(input())",
							text: "Присвоює змінній `n` введене ціле число."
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
					example: "name = input(\"Ім'я покупця: \")\ncount = int(input(\"Скільки квитків? \"))\nprint(\"Покупець:\", name)\nprint(\"До сплати:\", count * 150, \"грн\")\n",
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
			title: "Датчики в класі",
			topics: "if, else, порівняння, and",
			steps: [
				{
					kind: "lesson",
					id: "if-lesson",
					title: "Умови: if і else",
					story: [{
						speaker: "note",
						text: "Програма для датчика має діяти по-різному залежно від показу: коли все гаразд і коли треба втрутитися."
					}],
					explain: [
						"`if` виконує рядки з відступом лише тоді, коли умова істинна. `else` виконується, коли умова хибна.",
						"Якщо умови не перетинаються, можна використати кілька окремих команд `if`. Кожна перевіряється незалежно. Оператор `and` вимагає істинності обох умов, `or` — хоча б однієї.",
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
					example: "co2 = int(input(\"CO2, ppm: \"))\nif co2 > 1000:\n    print(\"Провітрити клас\")\nelse:\n    print(\"Повітря в нормі\")\nif co2 > 800 and co2 <= 1000:\n    print(\"Скоро треба провітрити\")\n",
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
			title: "Таймер тренування",
			topics: "for, range",
			steps: [
				{
					kind: "lesson",
					id: "for-lesson",
					title: "Цикл for",
					story: [{
						speaker: "note",
						text: "Якщо дію треба повторити багато разів, її не пишуть багато разів, а використовують цикл."
					}],
					explain: [
						"`for i in range(5):` повторює рядки з відступом 5 разів. Змінна `i` по черзі дорівнює 0, 1, 2, 3, 4.",
						"`range(1, 6)` дає числа від 1 до 5: останнє число в `range` не входить.",
						"`range(10, 0, -2)` рахує назад із кроком 2: 10, 8, 6, 4, 2.",
						"Щоб накопичити суму, створи змінну до циклу (`total = 0`) і додавай до неї в циклі: `total = total + x`."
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
					example: "for i in range(1, 6):\n    print(\"Підхід\", i, \"виконано\")\nprint(\"Тренування завершено\")\n",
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
			title: "Шифрування повідомлень",
			fits: ["5-29", "9-12"],
			topics: "for по символах рядка",
			steps: [
				{
					kind: "lesson",
					id: "word-loop-lesson",
					title: "Цикл по символах рядка",
					story: [{
						speaker: "note",
						text: "Цикл `for` перебирає не лише числа, а й символи рядка. На цьому побудовано найпростіші шифри."
					}],
					explain: [
						"`for ch in s:` перебирає символи рядка `s`, включно з пробілами: змінна `ch` по черзі отримує кожен символ.",
						"`+` склеює рядки: `\"ab\" + \"c\"` дає `\"abc\"`, а `\"c\" + \"ab\"` дає `\"cab\"`.",
						"`\"\"` — порожній рядок. З нього зручно починати, щоб потім додавати символи в циклі."
					],
					syntax: "for ch in s:\n    дії",
					notes: [
						{
							code: "for ch in \"Код\":",
							text: "`ch` по черзі: `К`, `о`, `д`."
						},
						{
							code: "r = r + ch",
							text: "Дописати символ у кінець."
						},
						{
							code: "r = ch + r",
							text: "Дописати символ на початок."
						}
					],
					example: "s = \"Python\"\nfor ch in s:\n    print(ch, \"*\")\n",
					teaches: []
				},
				mirror$1,
				{
					kind: "answer",
					id: "message",
					title: "Повідомлення гуртка",
					story: [{
						speaker: "client",
						text: "Керівник гуртка надіслав зашифроване повідомлення. Розшифруй його своєю програмою."
					}],
					question: "У початковій програмі є повідомлення, записане у зворотному порядку. Допиши програму, щоб вона відновила порядок символів. Запусти її та введи розшифрований текст.",
					starter: "s = \".юцинтя'п ан илсенереп яннавунерТ\"\nprint(s)\n",
					accepted: ["Тренування перенесли на п'ятницю.", "Тренування перенесли на п'ятницю"],
					hints: ["Додай у програму цикл, що перевертає рядок, як у минулому завданні.", "`r = \"\"`, далі `for ch in s: r = ch + r` і `print(r)`."],
					clue: "Повідомлення: «Тренування перенесли на п'ятницю.»"
				}
			]
		}
	],
	ending: [{
		speaker: "client",
		text: "Усі п'ять замовлень виконано: афіша, каса, табло температури, таймер і розшифровувач працюють."
	}, {
		speaker: "note",
		text: "Ти вже знаєш `print`, змінні, `input`, умови й цикл `for`. Наступна місія — «Черепашка-художник»."
	}]
};
// src/quests/missions/station-secrets.ts
/**
* Mission «Паролі й коди», after «Черепашка-художник»: the loop `while` and the letters of a string by number,
* `len`. Each new word has a lesson before the first task that uses it.
*/
var trial$1 = (label, input, output, why, mistakes) => ({
	_tag: "Console",
	label,
	input,
	web: [],
	output,
	why,
	mistakes
});
var program$2 = (s) => ({
	kind: "program",
	...s
});
var airlock = program$2({
	id: "airlock",
	title: "Вхід на сайт",
	story: [{
		speaker: "client",
		text: "Сайт шкільного гуртка питає пароль лише один раз. Замовник хоче, щоб сайт питав пароль знову, доки не введуть правильний — `зоря`."
	}, {
		speaker: "note",
		text: "Коли невідомо, скільки буде спроб, допоможе `while`: він повторює, поки умова істинна."
	}],
	task: "Напиши програму, яка за допомогою `while` отримує паролі по одному в рядку, доки не введуть точний пароль `зоря`. Після кожного неправильного пароля виведи `Спроба не вдалася`. Після правильного виведи `Вхід виконано` і заверши цикл.\nВхідні дані:\n`1111`\n`зоря`\nОчікуваний результат:\n`Спроба не вдалася`\n`Вхід виконано`",
	solution: "p = input()\nwhile p != \"зоря\":\n    print(\"Спроба не вдалася\")\n    p = input()\nprint(\"Вхід виконано\")\n",
	starter: "p = input(\"Пароль: \")\n",
	trials: [
		trial$1("Одразу правильний", "зоря", "Вхід виконано", "З правильним паролем вхід виконується одразу, без повідомлень про невдалі спроби.", []),
		trial$1("Приклад: одна помилка", "1111\nзоря", "Спроба не вдалася\nВхід виконано", "Один неправильний пароль, потім правильний.", []),
		trial$1("Дві помилки", "1111\nмрія\nзоря", "Спроба не вдалася\nСпроба не вдалася\nВхід виконано", "Після кожного неправильного пароля — `Спроба не вдалася`, а після `зоря` — `Вхід виконано`.", [{
			output: "Спроба не вдалася\nВхід виконано",
			why: "Програма перевірила лише один неправильний пароль. Читай новий пароль усередині циклу `while`."
		}]),
		trial$1("П'ять помилок", "a\nb\nc\nd\ne\nзоря", "Спроба не вдалася\nСпроба не вдалася\nСпроба не вдалася\nСпроба не вдалася\nСпроба не вдалася\nВхід виконано", "Сайт має питати стільки разів, скільки потрібно, а не певну кількість разів.", [])
	],
	mustUse: ["while"],
	hints: [
		"Визнач, за якого пароля потрібно продовжувати цикл, а за якого — зупинитися.",
		"У тілі циклу виведи `Спроба не вдалася` і прочитай новий пароль: `p = input()`.",
		"`print(\"Вхід виконано\")` пиши після циклу."
	],
	clue: "Сайт питає пароль, доки його не введуть правильно."
});
var algae = program$2({
	id: "algae",
	title: "Водорості в лабораторії",
	story: [{
		speaker: "note",
		text: "Шкільна біолабораторія вирощує водорості. Їхня маса подвоюється щогодини. Лаборант хоче знати, скільки годин чекати, доки маса досягне потрібної."
	}],
	task: "Щогодини маса водоростей подвоюється. Напиши програму, яка отримує два додатні цілі числа в окремих рядках: початкову та потрібну масу. За допомогою `while` обчисли, через скільки повних годин маса досягне потрібної або перевищить її. Якщо маси вже достатньо, виведи 0.\nВхідні дані:\n`3`\n`48`\nОчікуваний результат: `4`.",
	solution: "mass = int(input())\ngoal = int(input())\nhours = 0\nwhile mass < goal:\n    mass = mass * 2\n    hours = hours + 1\nprint(hours)\n",
	starter: "mass = int(input(\"Маса зараз: \"))\ngoal = int(input(\"Потрібна маса: \"))\nhours = 0\n",
	trials: [
		trial$1("Від 1 до 100", "1\n100", "7", "1, 2, 4, 8, 16, 32, 64, 128: потрібно 7 годин.", [{
			output: "6",
			why: "Через 6 годин маса лише 64, а треба 100. Цикл має тривати, доки маса менша за потрібну: `while mass < goal:`."
		}, {
			output: "128",
			why: "Програма вивела масу, а треба кількість годин. Рахуй години в окремій змінній."
		}]),
		trial$1("Від 3 до 48", "3\n48", "4", "3, 6, 12, 24, 48: маса 48 уже не менша за потрібну, тож 4 години.", [{
			output: "5",
			why: "Коли маса дорівнює потрібній, чекати вже не треба. Умова — `mass < goal`, а не `mass <= goal`."
		}]),
		trial$1("Уже досить", "50\n20", "0", "Маси вже досить, тож чекати 0 годин: цикл не має виконатися жодного разу.", [])
	],
	mustUse: ["while"],
	hints: ["Порівняй поточну масу з потрібною. Що має змінитися за кожну годину?", "У тілі циклу два рядки: `mass = mass * 2` і `hours = hours + 1`."],
	clue: "Програма рахує час росту водоростей."
});
var callsign = program$2({
	id: "callsign",
	title: "Позивний",
	story: [{
		speaker: "note",
		text: "Шкільний радіоклуб веде журнал позивних: записує першу літеру позивного, останню й кількість літер."
	}, {
		speaker: "note",
		text: "Літери рядка мають номери від 0: `s[0]` — перша, `s[-1]` — остання. А `len(s)` — довжина."
	}],
	task: "Напиши програму, яка отримує непорожній позивний із літер. Виведи три рядки: першу літеру, останню літеру та кількість літер. Для підрахунку використай `len()`.\nВхідні дані: `Сокіл`.\nОчікуваний результат:\n`С`\n`л`\n`5`",
	solution: "s = input()\nprint(s[0])\nprint(s[-1])\nprint(len(s))\n",
	starter: "s = input(\"Позивний: \")\n",
	trials: [
		trial$1("Позивний Сокіл", "Сокіл", "С\nл\n5", "Для «Сокіл» потрібно: `С`, `л` і `5`.", [{
			output: "о\nл\n5",
			why: "Номери літер починаються з 0. Перша літера — `s[0]`, а не `s[1]`."
		}]),
		trial$1("Позивний Орбіта", "Орбіта", "О\nа\n6", "Для «Орбіта» потрібно: `О`, `а` і `6`.", []),
		trial$1("Позивний Я", "Я", "Я\nЯ\n1", "Коли в позивному одна літера, вона й перша, і остання.", [])
	],
	mustUse: ["len"],
	hints: ["Перша літера — `s[0]`, остання — `s[-1]`.", "Кількість літер дає `len(s)`."],
	clue: "Позивні записано в журнал радіоклубу."
});
var fuelLog = program$2({
	id: "fuel-log",
	title: "Журнал заправок",
	story: [{
		speaker: "client",
		text: "Шкільний автобус за місяць заправляли кілька разів. Наприкінці водій вводить 0."
	}, {
		speaker: "note",
		text: "Наперед невідомо, скільки буде заправок. Читай числа в циклі `while`, доки не прийде 0."
	}],
	task: "Напиши програму, яка отримує цілі числа — обсяги заправок, по одному в рядку. Число 0 позначає кінець введення. За допомогою `while` обчисли суму чисел, введених до першого нуля, та виведи її. Якщо перше число 0, виведи 0.\nВхідні дані:\n`5`\n`3`\n`2`\n`0`\nОчікуваний результат: `10`.",
	solution: "total = 0\nx = int(input())\nwhile x != 0:\n    total = total + x\n    x = int(input())\nprint(total)\n",
	starter: "total = 0\nx = int(input())\n",
	trials: [
		trial$1("Три заправки", "5\n3\n2\n0", "10", "5 + 3 + 2 = 10. Число 0 означає кінець журналу.", [{
			output: "5",
			why: "Програма додала лише перше число. Читай нове число всередині циклу: `x = int(input())`."
		}]),
		trial$1("Без заправок", "0", "0", "Коли перше число 0, заправок не було: сума 0, а цикл не виконується жодного разу.", []),
		trial$1("Одна велика", "120\n0", "120", "Одна заправка на 120: сума 120.", [])
	],
	mustUse: ["while"],
	hints: [
		"Подумай, яке число означає завершення введення та не має потрапити до суми.",
		"У циклі додай число до суми (`total = total + x`) і прочитай наступне (`x = int(input())`).",
		"`print(total)` пиши після циклу, без відступу."
	],
	clue: "Журнал заправок підраховано."
});
var digitSum = program$2({
	id: "digit-sum",
	title: "Контрольна сума",
	story: [{
		speaker: "note",
		text: "Кожен код доступу має контрольну суму — суму його цифр. Так система помічає помилку в коді."
	}, {
		speaker: "note",
		text: "Остання цифра числа — `n % 10`, а `n // 10` відкидає її. Повторюй, доки число не стане 0."
	}],
	task: "Напиши програму, яка отримує додатне ціле число та за допомогою циклу `while` обчислює суму його цифр. Виведи лише суму.\nВхідні дані: `2580`.\nОчікуваний результат: `15`.",
	solution: "n = int(input())\ntotal = 0\nwhile n > 0:\n    total = total + n % 10\n    n = n // 10\nprint(total)\n",
	starter: "n = int(input())\ntotal = 0\n",
	trials: [
		trial$1("Код 2580", "2580", "15", "2 + 5 + 8 + 0 = 15.", [{
			output: "0",
			why: "Остання цифра 2580 — це 0. Цикл має повторюватися, доки число більше за 0: `while n > 0:`."
		}, {
			output: "2580",
			why: "Програма вивела саме число. Додавай до суми останню цифру `n % 10`."
		}]),
		trial$1("Одна цифра", "7", "7", "У числі одна цифра, тож сума — 7.", []),
		trial$1("Код 99999", "99999", "45", "П'ять дев'яток: 9 × 5 = 45.", [])
	],
	mustUse: ["while"],
	hints: [
		"Як отримати останню цифру числа за допомогою остачі від ділення на 10?",
		"Додай останню цифру до суми через `n % 10`, а потім відкинь її через `n // 10`.",
		"Повторюй ці два рядки в циклі `while n > 0:`, а після циклу виведи `total`."
	],
	clue: "Контрольні суми кодів перевірено."
});
var middle = program$2({
	id: "middle-letter",
	title: "Середня літера",
	story: [{
		speaker: "note",
		text: "Радіоклуб друкує позивні на значках і виділяє кольором середню літеру. Яку саме?"
	}],
	task: "Напиши програму, яка отримує позивний із непарною кількістю літер (щонайменше одна). За допомогою `len()` визнач позицію середньої літери та виведи її.\nВхідні дані: `Сокіл`.\nОчікуваний результат: `к`.",
	solution: "s = input()\nprint(s[len(s) // 2])\n",
	starter: "s = input()\n",
	trials: [
		trial$1("Сокіл", "Сокіл", "к", "5 літер, середня має номер 5 // 2 = 2: `к`.", [{
			output: "о",
			why: "Номери починаються з 0, тож середня літера з п'яти — `s[2]`. Порахуй номер так: `len(s) // 2`."
		}]),
		trial$1("Антарес", "Антарес", "а", "7 літер, номер середньої 7 // 2 = 3: `а`.", []),
		trial$1("Я", "Я", "Я", "Одна літера — вона й середня: номер 1 // 2 = 0.", [])
	],
	mustUse: ["len"],
	hints: ["Номер середньої літери — довжина, поділена націло на 2: `len(s) // 2`.", "Виведи літеру з цим номером: `print(s[len(s) // 2])`."],
	clue: "Середні літери позивних виділено."
});
var mirror = program$2({
	id: "mirror-callsign",
	title: "Дзеркальний позивний",
	story: [{
		speaker: "client",
		text: "Позивні, які однаково читаються з обох боків, як «зараз», вважають щасливими."
	}, {
		speaker: "note",
		text: "Порівняй першу літеру з останньою, другу з передостанньою і так далі. Літера з номером `i` з кінця — це `s[len(s) - 1 - i]`."
	}],
	task: "Напиши програму, яка отримує непорожній позивний малими літерами. Використай `for` і `len()`, щоб перевірити, чи однаково він читається зліва направо та справа наліво. Якщо так, виведи `Дзеркальний`, інакше — `Звичайний`.\nВхідні дані: `зараз`.\nОчікуваний результат: `Дзеркальний`.",
	solution: "s = input()\ndiff = 0\nfor i in range(len(s)):\n    if s[i] != s[len(s) - 1 - i]:\n        diff = diff + 1\nif diff == 0:\n    print(\"Дзеркальний\")\nelse:\n    print(\"Звичайний\")\n",
	starter: "s = input()\ndiff = 0\n",
	trials: [
		trial$1("зараз", "зараз", "Дзеркальний", "«зараз» справа наліво — теж «зараз».", []),
		trial$1("сокіл", "сокіл", "Звичайний", "Справа наліво вийде «лікос»: перша літера `с` не дорівнює останній `л`.", [{
			output: "Дзеркальний",
			why: "Програма не знайшла різниці. Порівнюй `s[i]` з літерою `s[len(s) - 1 - i]` для кожного `i`."
		}]),
		trial$1("радіо", "радіо", "Звичайний", "Перша й остання літери різні: `р` і `о`.", []),
		trial$1("я", "я", "Дзеркальний", "Одна літера читається однаково з обох боків.", [])
	],
	mustUse: ["for", "len"],
	hints: [
		"Перебирай номери літер: `for i in range(len(s)):`.",
		"Пара для літери `s[i]` — це `s[len(s) - 1 - i]`. Якщо вони різні, додай 1 до `diff`.",
		"Після циклу: якщо `diff == 0`, позивний дзеркальний."
	],
	clue: "Щасливі позивні знайдено."
});
var strongPassword = program$2({
	id: "long-password",
	title: "Надійний пароль",
	story: [{
		speaker: "client",
		text: "Сайт гуртка приймає лише довгі паролі: щонайменше 8 символів."
	}, {
		speaker: "note",
		text: "Тут знадобиться все разом: `while` повторює, а `len` міряє пароль."
	}],
	task: "Напиши програму, яка отримує паролі по одному в рядку. Використай `while` і `len()`: якщо пароль має менше 8 символів, виведи `Закороткий` і прочитай наступний. Якщо символів 8 або більше, виведи `Пароль прийнято` та заверши цикл.\nВхідні дані:\n`мрія`\n`12345678`\nОчікуваний результат:\n`Закороткий`\n`Пароль прийнято`",
	solution: "p = input()\nwhile len(p) < 8:\n    print(\"Закороткий\")\n    p = input()\nprint(\"Пароль прийнято\")\n",
	starter: "p = input()\n",
	trials: [
		trial$1("Одразу довгий", "космонавт", "Пароль прийнято", "У слові «космонавт» 9 літер, тож пароль приймається одразу.", []),
		trial$1("Приклад: короткий і рівно 8", "мрія\n12345678", "Закороткий\nПароль прийнято", "Після короткого пароля прийми пароль із 8 символів.", []),
		trial$1("Два короткі", "мрія\nзоря12\nстанція2026", "Закороткий\nЗакороткий\nПароль прийнято", "`мрія` (4) і `зоря12` (6) короткі, `станція2026` (11) — довгий.", [{
			output: "Закороткий\nПароль прийнято",
			why: "Програма перевірила лише один пароль. Читай новий пароль усередині циклу."
		}]),
		trial$1("Рівно 8", "12345678", "Пароль прийнято", "8 символів уже досить: умова циклу — `len(p) < 8`.", [{
			output: "Закороткий",
			why: "8 символів — це вже досить. Умова — `len(p) < 8`, а не `len(p) <= 8`."
		}])
	],
	mustUse: ["while", "len"],
	hints: [
		"Визнач, які довжини пароля потребують повторного введення. Як дізнатися довжину рядка?",
		"Використай умову `len(p) < 8`. У циклі виведи `Закороткий` і прочитай новий пароль.",
		"Після циклу — `print(\"Пароль прийнято\")`."
	],
	clue: "Сайт приймає лише надійні паролі."
});
var stationSecrets = {
	id: "station-secrets",
	title: "Паролі й коди",
	summary: "Замовлення шкільного сайту, радіоклубу й біолабораторії: вхід за паролем, надійні паролі, контрольні суми, ріст водоростей і журнал позивних. Теми: цикл while, len, символи рядка за номером.",
	file: "паролі.py",
	chapters: [{
		id: "airlock",
		fits: [
			"6-21",
			"6-22",
			"8-19"
		],
		title: "Паролі",
		topics: "while",
		steps: [
			{
				kind: "lesson",
				id: "while-lesson",
				title: "Цикл while",
				story: [{
					speaker: "note",
					text: "Буває, що наперед невідомо, скільки разів повторювати. Тоді потрібен `while`."
				}],
				explain: [
					"`while умова:` повторює рядки з відступом, поки умова істинна. Щойно вона стане хибною, програма йде далі.",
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
			fuelLog,
			algae,
			digitSum
		]
	}, {
		id: "callsign",
		fits: ["9-12"],
		title: "Позивні",
		topics: "len, номери літер",
		steps: [
			{
				kind: "lesson",
				id: "string-lesson",
				title: "Літери за номерами",
				story: [{
					speaker: "note",
					text: "У рядку кожна літера має свій номер. Це знадобиться для журналу радіоклубу."
				}],
				explain: ["`len(s)` — кількість символів у рядку `s` (пробіли теж рахуються).", "Індекси символів рядка починаються з 0: `s[0]` — перший символ, `s[1]` — другий, а `s[-1]` — останній."],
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
			},
			callsign,
			middle,
			mirror,
			strongPassword
		]
	}],
	ending: [{
		speaker: "client",
		text: "Замовлення виконано: вхід на сайт, надійні паролі, контрольні суми й журнал радіоклубу працюють."
	}, {
		speaker: "note",
		text: "Тепер ти знаєш `while`, `len` і номери літер. Наступна місія — «Ігрова студія»."
	}]
};
// src/quests/missions/turtle-artist.ts
/**
* Mission «Черепашка-художник», after «Перші замовлення»: the turtle draws a poster for a school festival. Lines and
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
	_tag: "DistinctDots",
	count
});
var polygonShape = (length, count, angle = 360 / count) => ({
	_tag: "RegularPolygon",
	length,
	count,
	angle
});
var group = (count, sides, length, spacing, columns = 0) => ({
	_tag: "PolygonGroup",
	count,
	sides,
	length,
	spacing,
	columns
});
var noLines = { _tag: "NoLines" };
var drawing = (label, input, expect, why) => ({
	_tag: "Drawing",
	label,
	input,
	expect,
	why
});
var program$1 = (s) => ({
	kind: "program",
	...s
});
var square = program$1({
	id: "square",
	title: "Рамка для картини",
	story: [{
		speaker: "note",
		text: "Шкільна рада замовила плакат до свята. Перший елемент — рамка: квадрат зі стороною 100 кроків."
	}, {
		speaker: "note",
		text: "Черепашка йде вперед на `forward`, а повертає на `left` або `right`. У квадрата всі кути по 90 градусів."
	}],
	task: "Допиши програму з модулем `turtle`. Намалюй замкнений квадрат: 4 сторони по 100 кроків і 4 прямі кути. Використай `forward()`.",
	solution: "import turtle\n\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)\n",
	starter: "import turtle\n\nturtle.forward(100)\nturtle.left(90)\n",
	trials: [drawing("Квадрат 100", "", [lines(100, 4), polygonShape(100, 4)], "У квадрата 4 сторони по 100 кроків, а після кожної сторони черепашка повертає на 90 градусів.")],
	mustUse: ["forward"],
	hints: ["Пригадай довжину сторін квадрата та кут між сусідніми сторонами.", "Використай `turtle.forward(100)` для сторони та поворот на 90 градусів між сторонами."],
	clue: "Рамка плаката готова."
});
var stars = program$1({
	id: "constellation",
	title: "Сузір'я",
	story: [{
		speaker: "note",
		text: "У рамці — нічне небо: три зорі без ліній між ними."
	}, {
		speaker: "note",
		text: "Підніми перо `up()`, перейди `goto(x, y)`, а тоді постав зірку `dot(10)`."
	}],
	task: "За допомогою `goto()` і `dot()` постав три крапки в різних місцях поля. Між крапками переміщуй черепашку з піднятим пером. На малюнку не повинно бути ліній.",
	solution: "import turtle\n\nturtle.up()\nturtle.goto(-80, 60)\nturtle.dot(10)\nturtle.goto(0, 100)\nturtle.dot(10)\nturtle.goto(70, 40)\nturtle.dot(10)\n",
	starter: "import turtle\n\nturtle.up()\nturtle.goto(-80, 60)\n",
	trials: [drawing("Три зорі", "", [dots(3)], "Потрібно три крапки: `turtle.dot(10)` три рази в різних місцях."), drawing("Без ліній", "", [noLines], "Між зорями не має бути ліній: перед `goto` підніми перо `turtle.up()`.")],
	mustUse: ["dot", "goto"],
	hints: ["Спочатку `turtle.up()`, щоб черепашка не малювала, коли йде.", "Для кожної зорі: `turtle.goto(x, y)` і `turtle.dot(10)`."],
	clue: "На плакаті є три зорі."
});
var sun = program$1({
	id: "sun",
	title: "Сонце",
	story: [{
		speaker: "note",
		text: "Наступний елемент — сонце: жовте коло, зафарбоване всередині."
	}, {
		speaker: "note",
		text: "Те, що черепашка намалює між `begin_fill()` і `end_fill()`, буде зафарбоване кольором `fillcolor`."
	}],
	task: "Намалюй коло радіусом 50 кроків за допомогою `circle()`. Зафарбуй його жовтим кольором (`yellow`), використавши `begin_fill()` і `end_fill()`.",
	solution: "import turtle\n\nturtle.color(\"orange\")\nturtle.fillcolor(\"yellow\")\nturtle.begin_fill()\nturtle.circle(50)\nturtle.end_fill()\n",
	starter: "import turtle\n\nturtle.fillcolor(\"yellow\")\n",
	trials: [drawing("Жовте сонце", "", [fill("yellow"), {
		_tag: "FilledCircle",
		color: "yellow",
		radius: 50
	}], "Задай `turtle.fillcolor(\"yellow\")`, а коло малюй між `turtle.begin_fill()` і `turtle.end_fill()`.")],
	mustUse: [
		"begin_fill",
		"end_fill",
		"circle"
	],
	hints: ["Пригадай, яка команда малює коло та що означає число в її дужках.", "Задай жовту заливку, виклич `begin_fill()`, намалюй коло через `turtle.circle(50)` і виклич `end_fill()`."],
	clue: "Сонце на плакаті готове."
});
var flag = program$1({
	id: "flag",
	title: "Прапор",
	story: [{
		speaker: "client",
		text: "На плакаті має бути прапор України: синя смуга згори, жовта знизу."
	}, {
		speaker: "note",
		text: "Кожна смуга — прямокутник 200 на 60, зафарбований своїм кольором."
	}],
	task: "Намалюй прапор України з двох зафарбованих горизонтальних прямокутників. Ширина кожного — 200 кроків, висота — 60. Верхня смуга синя (`blue`), нижня жовта (`yellow`). Смуги мають прилягати одна до одної без проміжку та зміщення. Використай `begin_fill()` і `end_fill()`.",
	solution: "import turtle\n\nturtle.fillcolor(\"blue\")\nturtle.begin_fill()\nturtle.forward(200)\nturtle.left(90)\nturtle.forward(60)\nturtle.left(90)\nturtle.forward(200)\nturtle.left(90)\nturtle.forward(60)\nturtle.left(90)\nturtle.end_fill()\n\nturtle.fillcolor(\"yellow\")\nturtle.begin_fill()\nturtle.forward(200)\nturtle.right(90)\nturtle.forward(60)\nturtle.right(90)\nturtle.forward(200)\nturtle.right(90)\nturtle.forward(60)\nturtle.right(90)\nturtle.end_fill()\n",
	starter: "import turtle\n\nturtle.fillcolor(\"blue\")\nturtle.begin_fill()\n",
	trials: [drawing("Синя смуга", "", [fill("blue")], "Верхню смугу зафарбуй кольором `\"blue\"`."), drawing("Жовта смуга", "", [fill("yellow"), {
		_tag: "Flag",
		width: 200,
		height: 60
	}], "Нижню смугу зафарбуй кольором `\"yellow\"`.")],
	mustUse: ["begin_fill", "end_fill"],
	hints: [
		"Прямокутник: 200 вперед, поворот на 90, 60 вперед, поворот, і ще раз так само.",
		"Синю смугу малюй, повертаючи ліворуч (`left`), а жовту — праворуч (`right`): тоді вона буде під синьою.",
		"Перед кожною смугою задай свій `fillcolor` і почни заливку через `begin_fill()` і заверши через `end_fill()`."
	],
	clue: "Прапор на плакаті готовий."
});
var hexagon = program$1({
	id: "hexagon",
	title: "Соти",
	story: [{
		speaker: "note",
		text: "Екогурток школи замовив логотип у формі бджолиної соти — шестикутника."
	}, {
		speaker: "note",
		text: "Шість однакових сторін і шість однакових поворотів — це робота для циклу `for`."
	}],
	task: "За допомогою циклу `for` намалюй правильний замкнений шестикутник із 6 сторонами по 80 кроків. Після кожної сторони повертай черепашку на 60 градусів в одному напрямку.",
	solution: "import turtle\n\nturtle.speed(0)\nfor i in range(6):\n    turtle.forward(80)\n    turtle.left(60)\nturtle.hideturtle()\n",
	starter: "import turtle\n\n",
	trials: [drawing("Шестикутник 80", "", [lines(80, 6), polygonShape(80, 6)], "У шестикутника 6 сторін по 80, а повертати після кожної треба на 60 градусів.")],
	mustUse: ["for"],
	hints: ["`for i in range(6):` повторить рядки з відступом 6 разів.", "У тілі циклу: `turtle.forward(80)` і `turtle.left(60)`."],
	clue: "Логотип екогуртка готовий."
});
var star = program$1({
	id: "star",
	title: "Зірка",
	story: [{
		speaker: "note",
		text: "Для плаката потрібна п'ятикутна зірка. Її кут повороту — 144 градуси."
	}],
	task: "За допомогою циклу `for` намалюй п'ятикутну зірку з п'яти відрізків по 150 кроків. Після кожного відрізка повертай черепашку на 144 градуси в одному напрямку.",
	solution: "import turtle\n\nturtle.color(\"gold\")\nfor i in range(5):\n    turtle.forward(150)\n    turtle.right(144)\n",
	starter: "import turtle\n\n",
	trials: [drawing("Зірка 150", "", [lines(150, 5), polygonShape(150, 5, 144)], "У зірки 5 променів-ліній по 150, поворот після кожної — 144 градуси.")],
	mustUse: ["for"],
	hints: ["Цикл на 5 повторів: `for i in range(5):`.", "У тілі: `turtle.forward(150)` і `turtle.right(144)`."],
	clue: "Зірка на плакаті готова."
});
var polygon = program$1({
	id: "polygon",
	title: "Будь-який багатокутник",
	story: [{
		speaker: "client",
		text: "Дизайнерові потрібні значки різної форми: то трикутні, то восьмикутні."
	}, {
		speaker: "note",
		text: "Нехай програма спитає кількість сторін. Повний оберт — 360 градусів, тож поворот — `360 / n`."
	}],
	task: "Напиши програму, яка за допомогою `input()` отримує ціле число `n` (не менше 3) — кількість сторін. Використай `for`, щоб намалювати правильний замкнений багатокутник із `n` сторонами по 50 кроків.\nПриклад введення: `3`.\nОчікуваний результат: рівносторонній трикутник зі стороною 50.",
	solution: "import turtle\n\nn = int(input())\nfor i in range(n):\n    turtle.forward(50)\n    turtle.left(360 / n)\n",
	starter: "import turtle\n\nn = int(input(\"Скільки сторін? \"))\n",
	trials: [
		drawing("Трикутник", "3", [lines(50, 3), polygonShape(50, 3)], "Для `n = 3` потрібно 3 сторони по 50."),
		drawing("П'ятикутник", "5", [lines(50, 5), polygonShape(50, 5)], "Для `n = 5` потрібно 5 сторін по 50: кількість повторів залежить від `n`."),
		drawing("Восьмикутник", "8", [lines(50, 8), polygonShape(50, 8)], "Для `n = 8` потрібно 8 сторін по 50, а поворот — `360 / 8`.")
	],
	mustUse: ["for", "input"],
	hints: ["Повторів стільки, скільки сторін: `for i in range(n):`.", "Поворот після кожної сторони — `turtle.left(360 / n)`."],
	clue: "Програма креслить значки будь-якої форми."
});
var squares = program$1({
	id: "squares",
	title: "Ряд ілюмінаторів",
	story: [{
		speaker: "note",
		text: "Унизу плаката — ряд із п'яти квадратних рамок для фото зі стороною 40, а між ними проміжки."
	}, {
		speaker: "note",
		text: "Один цикл малює квадрат, а другий, зовнішній, повторює квадрати. Це вкладені цикли."
	}],
	task: "Намалюй 5 квадратів зі стороною 40 кроків в одному горизонтальному ряду. Відстань між відповідними лівими краями сусідніх квадратів — 60 кроків (проміжок 20). Використай `for`, `penup()` і `pendown()`, щоб не малювати ліній між квадратами.",
	solution: "import turtle\n\nturtle.speed(0)\nfor k in range(5):\n    for i in range(4):\n        turtle.forward(40)\n        turtle.left(90)\n    turtle.penup()\n    turtle.forward(60)\n    turtle.pendown()\n",
	starter: "import turtle\n\nfor k in range(5):\n    # тут намалюй квадрат і перейди далі\n    turtle.forward(40)\n",
	trials: [drawing("П'ять квадратів", "", [lines(40, 20), group(5, 4, 40, 60)], "5 квадратів по 4 сторони — це 20 сторін по 40. Між квадратами перо підняте: `penup()`, а потім `pendown()`.")],
	mustUse: [
		"for",
		"penup",
		"pendown"
	],
	hints: ["Внутрішній цикл `for i in range(4):` малює один квадрат.", "Після квадрата, у зовнішньому циклі: `turtle.penup()`, `turtle.forward(60)`, `turtle.pendown()`."],
	clue: "Рамки для фото на місці."
});
var flags = program$1({
	id: "pennants",
	title: "Гірлянда прапорців",
	story: [{
		speaker: "note",
		text: "Над сценою вішають гірлянду трикутних прапорців. Кількість прапорців вводить організатор."
	}],
	task: "Напиши програму, яка отримує ціле додатне число `n` — кількість трикутників. Намалюй `n` рівносторонніх трикутників зі стороною 50 кроків в одному горизонтальному ряду. Відстань між лівими краями сусідніх трикутників — 70 кроків. Використай `for`, `penup()` і `pendown()`.\nПриклад введення: `3`.\nОчікуваний результат: три окремі рівносторонні трикутники в ряд.",
	solution: "import turtle\n\nn = int(input())\nturtle.speed(0)\nfor k in range(n):\n    for i in range(3):\n        turtle.forward(50)\n        turtle.left(120)\n    turtle.penup()\n    turtle.forward(70)\n    turtle.pendown()\n",
	starter: "import turtle\n\nn = int(input())\n",
	trials: [drawing("3 прапорці", "3", [lines(50, 9), group(3, 3, 50, 70)], "3 трикутники по 3 сторони — 9 сторін по 50. Зовнішній цикл повторюється `n` разів."), drawing("6 прапорців", "6", [lines(50, 18), group(6, 3, 50, 70)], "6 трикутників — 18 сторін. Кількість прапорців бери з `n`, а не пиши число в програмі.")],
	mustUse: [
		"for",
		"penup",
		"pendown"
	],
	hints: ["Трикутник: `for i in range(3):`, `forward(50)` і `left(120)`.", "Зовнішній цикл — `for k in range(n):`, а після трикутника перейди з піднятим пером на 70 кроків."],
	clue: "Гірлянда для сцени готова."
});
var tiles = program$1({
	id: "tile-grid",
	title: "Плитка на підлозі",
	story: [{
		speaker: "client",
		text: "Для фону плаката потрібен візерунок із квадратної плитки: `n` рядів по `n` плиток."
	}, {
		speaker: "note",
		text: "Тут три цикли: ряди, плитки в ряду і сторони плитки. Перед кожною плиткою перейди на її місце з піднятим пером: `goto(x, y)`."
	}],
	task: "Напиши програму, яка отримує додатне ціле число `n` — кількість рядів і стовпців квадратної сітки. Намалюй `n` × `n` окремих квадратів зі стороною 30 кроків. Нумеруй ряди `r` і стовпці `c` від 0; лівий нижній кут кожного квадрата має координати `(c * 40, r * 40)`. Використай `for`, `goto()` та `penup()`.\nПриклад введення: `2`.\nОчікуваний результат: 4 квадрати у двох рядах і двох стовпцях, із проміжками 10 кроків.",
	solution: "import turtle\n\nn = int(input())\nturtle.speed(0)\nfor r in range(n):\n    for c in range(n):\n        turtle.penup()\n        turtle.goto(c * 40, r * 40)\n        turtle.pendown()\n        for i in range(4):\n            turtle.forward(30)\n            turtle.left(90)\n",
	starter: "import turtle\n\nn = int(input())\nturtle.speed(0)\n",
	trials: [drawing("2 на 2", "2", [lines(30, 16), group(4, 4, 30, 40, 2)], "4 плитки по 4 сторони — 16 сторін по 30."), drawing("3 на 3", "3", [lines(30, 36), group(9, 4, 30, 40, 3)], "9 плиток по 4 сторони — 36 сторін. Між плитками перо підняте, тож лінії не з'єднуються.")],
	mustUse: [
		"for",
		"goto",
		"penup"
	],
	hints: [
		"Зовнішній цикл — ряди `for r in range(n):`, усередині — стовпці `for c in range(n):`.",
		"Перед плиткою: `penup()`, `goto(c * 40, r * 40)`, `pendown()`.",
		"Найглибший цикл малює квадрат: `for i in range(4):`, `forward(30)`, `left(90)`."
	],
	clue: "Візерунок для фону готовий."
});
var turtleArtist = {
	id: "turtle-artist",
	title: "Черепашка-художник",
	summary: "Замовлення шкільної ради: плакат до свята, намальований програмою — рамка, зорі, сонце, прапор, логотип і гірлянда. Теми: графіка turtle, кольори й заливка, цикли й вкладені цикли.",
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
						speaker: "note",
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
						speaker: "note",
						text: "Кольори роблять малюнок виразнішим. У turtle можна задати колір лінії й заливки."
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
						speaker: "note",
						text: "Квадрат ти малював, повторюючи ті самі рядки. Цикл `for` зробить це коротше."
					}],
					explain: [
						"Якщо фігура має однакові сторони, «сторона і поворот» повторюються. Їх пишемо в тілі `for i in range(n):`.",
						"Для правильного опуклого n-кутника сума зовнішніх поворотів дорівнює 360 градусів. Кут кожного повороту — `360 / n`. Для зірки правило інше.",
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
			steps: [
				{
					kind: "lesson",
					id: "nested-lesson",
					title: "Цикл у циклі",
					story: [{
						speaker: "note",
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
				},
				squares,
				flags,
				tiles
			]
		}
	],
	ending: [{
		speaker: "client",
		text: "Плакат до свята готовий: рамка, зорі, сонце, прапор, зірка й гірлянда."
	}, {
		speaker: "note",
		text: "Ти знаєш графіку turtle, кольори, заливку й вкладені цикли. Наступна місія — «Паролі й коди»."
	}]
};
// src/quests/missions/weather-station.ts
/**
* Mission «Метеостанція», after «Бібліотека даних»: dictionaries, then real data from the web with `get_json` of
* the module `mriya` (the weather service Open-Meteo). The trials give saved answers of the service in its form
* (`web`), so the checks need no network; on the page the student can run the same program with live data.
*/
var trial = (label, input, output, why, mistakes) => ({
	_tag: "Console",
	label,
	input,
	web: [],
	output,
	why,
	mistakes
});
/** A trial of a program that reads the web: `web` has the answers for its addresses. */
var webTrial = (label, input, web, output, why) => ({
	_tag: "Console",
	label,
	input,
	web,
	output,
	why,
	mistakes: []
});
var program = (s) => ({
	kind: "program",
	...s
});
/** The answer of Open-Meteo for a daily forecast, in its form (only the fields that the tasks read). */
var forecastBody = (days) => JSON.stringify({
	latitude: 50.4375,
	longitude: 30.5,
	timezone: "Europe/Kyiv",
	daily_units: {
		time: "iso8601",
		temperature_2m_max: "°C",
		temperature_2m_min: "°C"
	},
	daily: {
		time: days.map((d) => d[0]),
		temperature_2m_max: days.map((d) => d[1]),
		temperature_2m_min: days.map((d) => d[2])
	}
});
var body = (url, text) => ({
	_tag: "Body",
	url,
	body: text
});
/** The forecast for Kyiv for 7 days: the address that the tasks of the forecast read. */
var KYIV_WEEK = "https://api.open-meteo.com/v1/forecast?latitude=50.45&longitude=30.52&daily=temperature_2m_max,temperature_2m_min&timezone=Europe/Kyiv&forecast_days=7";
var IMPORT = `from mriya import get_json\n\nURL = "${KYIV_WEEK}"\ndata = get_json(URL)\n`;
var winterWeek = [
	[
		"2026-12-07",
		1.2,
		-3.4
	],
	[
		"2026-12-08",
		3.8,
		-.6
	],
	[
		"2026-12-09",
		5.1,
		1.7
	],
	[
		"2026-12-10",
		2.4,
		.3
	],
	[
		"2026-12-11",
		-1.5,
		-6.2
	],
	[
		"2026-12-12",
		-2.9,
		-8.1
	],
	[
		"2026-12-13",
		.6,
		-2.5
	]
];
var springWeek = [
	[
		"2027-04-05",
		14.2,
		6.3
	],
	[
		"2027-04-06",
		17.9,
		8.4
	],
	[
		"2027-04-07",
		12.6,
		4.1
	],
	[
		"2027-04-08",
		9.8,
		1.2
	],
	[
		"2027-04-09",
		11.3,
		-.8
	],
	[
		"2027-04-10",
		15.4,
		5.6
	],
	[
		"2027-04-11",
		19.7,
		9.9
	]
];
var warmWeek = [
	[
		"2027-07-12",
		29.4,
		18.2
	],
	[
		"2027-07-13",
		31.6,
		20.5
	],
	[
		"2027-07-14",
		31.6,
		19.8
	],
	[
		"2027-07-15",
		27.1,
		17.4
	],
	[
		"2027-07-16",
		24.8,
		15.9
	],
	[
		"2027-07-17",
		26.3,
		16.6
	],
	[
		"2027-07-18",
		28.5,
		17.1
	]
];
var SENSORS = "sensors = {\"температура\": -3, \"вологість\": 81, \"вітер\": 6, \"тиск\": 1012}\n";
var sensor = program({
	id: "sensor",
	title: "Датчики",
	story: [{
		speaker: "client",
		text: "На даху школи поставили метеостанцію. Кожен датчик має назву й показ."
	}, {
		speaker: "note",
		text: "Назви й покази зручно тримати у словнику: за назвою одразу знайдеш показ."
	}],
	task: "Допиши програму зі словником `sensors`, де ключі — назви датчиків, а значення — їхні числові показання. Отримай назву датчика в одному рядку. За допомогою `if` перевір, чи є такий ключ. Якщо є, виведи лише його значення, інакше — `Немає такого датчика`.\nВхідні дані: `вітер`.\nОчікуваний результат для початкового словника: `6`.",
	solution: SENSORS + "name = input()\nif name in sensors:\n    print(sensors[name])\nelse:\n    print(\"Немає такого датчика\")\n",
	starter: SENSORS + "name = input()\n",
	trials: [
		trial("Вітер", "вітер", "6", "Показ датчика `вітер` — 6: `sensors[\"вітер\"]`.", []),
		trial("Тиск", "тиск", "1012", "Показ датчика `тиск` — 1012.", []),
		trial("Сніг", "сніг", "Немає такого датчика", "Датчика `сніг` у словнику немає. Перевір це раніше: `if name in sensors:`.", [])
	],
	mustUse: ["if"],
	hints: [
		"Подумай, що треба перевірити перед зверненням до словника за введеною назвою.",
		"Чи є такий ключ у словнику: `name in sensors` дає `True` або `False`.",
		"`if name in sensors:` — виведи показ, а в `else:` — `Немає такого датчика`."
	],
	clue: "Датчики метеостанції під'єднано."
});
var diary = program({
	id: "weather-diary",
	title: "Щоденник погоди",
	story: [{
		speaker: "note",
		text: "Учні метеогуртка щодня записують погоду одним словом: `сонце`, `дощ`, `сніг`… Порахуй, скільки днів було кожної погоди."
	}, {
		speaker: "note",
		text: "Словник-лічильник: ключ — погода, значення — скільки разів вона трапилася."
	}],
	task: "Напиши програму, яка отримує в одному рядку назви погоди за кілька днів, розділені пробілами. За допомогою `for` підрахуй, скільки разів трапляється кожне слово. Виведи кожне унікальне слово та кількість його появ через пробіл, по одному запису в рядку. Упорядкуй слова за допомогою `sorted()`.\nВхідні дані: `сонце дощ сонце`.\nОчікуваний результат:\n`дощ 1`\n`сонце 2`",
	solution: "counts = {}\nfor w in input().split():\n    counts[w] = counts.get(w, 0) + 1\nfor w in sorted(counts):\n    print(w, counts[w])\n",
	starter: "days = input().split()\ncounts = {}\n",
	trials: [
		trial("Тиждень", "сонце дощ сонце сніг сонце дощ хмари", "дощ 2\nсніг 1\nсонце 3\nхмари 1", "Сонце — 3 дні, дощ — 2, сніг і хмари — по одному. Слова за абеткою: дощ, сніг, сонце, хмари.", [{
			output: "сонце 3\nдощ 2\nсніг 1\nхмари 1",
			why: "Слова мають іти за абеткою. Перебирай ключі так: `for w in sorted(counts):`."
		}]),
		trial("Приклад: три дні", "сонце дощ сонце", "дощ 1\nсонце 2", "Порахуй кожне слово та впорядкуй ключі через sorted().", []),
		trial("Лише дощ", "дощ дощ дощ", "дощ 3", "Одне слово тричі — один рядок: `дощ 3`.", [{
			output: "дощ 1\nдощ 1\nдощ 1",
			why: "Кожне слово має бути один раз. Спочатку порахуй усі слова у словнику, а потім виведи його."
		}]),
		trial("Усе різне", "туман сонце град", "град 1\nсонце 1\nтуман 1", "Кожна погода трапилася один раз.", [])
	],
	mustUse: ["for", "sorted"],
	hints: [
		"Використай словник лічильників: кожному виду погоди відповідає кількість його появ. Як врахувати слово, якого ще немає у словнику?",
		"У циклі `for w in days:` збільш лічильник: `counts[w] = counts.get(w, 0) + 1`.",
		"Після циклу виведи: `for w in sorted(counts):` і `print(w, counts[w])`."
	],
	clue: "Щоденник погоди підраховано."
});
var RAIN = "rain = {\"понеділок\": 4, \"вівторок\": 0, \"середа\": 12, \"четвер\": 3, \"пʼятниця\": 0}\n";
var SHIFTS = "shifts = {\"Тарас\": 3, \"Оксана\": 5, \"Марко\": 2, \"Дана\": 4}\n";
var report = program({
	id: "shift-report",
	title: "Чергування на метеостанції",
	story: [{
		speaker: "client",
		text: "Учні метеогуртка чергують біля метеостанції по черзі. Керівник гуртка хоче бачити, хто скільки разів чергував, за абеткою."
	}],
	task: "Допиши програму зі словником `shifts`, де ключі — імена людей, а значення — кількість чергувань. Додаткових вхідних даних немає. Використай `items()` та `sorted()`, щоб вивести кожне ім'я за абеткою разом із кількістю чергувань, у форматі `ім'я: число`.\nОчікуваний результат для початкового словника:\n`Дана: 4`\n`Марко: 2`\n`Оксана: 5`\n`Тарас: 3`",
	solution: SHIFTS + "for name, count in sorted(shifts.items()):\n    print(f\"{name}: {count}\")\n",
	starter: SHIFTS,
	trials: [trial("Звіт", "", "Дана: 4\nМарко: 2\nОксана: 5\nТарас: 3", "Імена за абеткою: Дана, Марко, Оксана, Тарас.", [{
		output: "Дана\nМарко\nОксана\nТарас",
		why: "Виведи й ім'я, і число: `f\"{name}: {count}\"`."
	}])],
	mustUse: ["items", "sorted"],
	hints: [
		"`shifts.items()` дає пари: ім'я і число. У циклі бери обидва: `for name, count in ...:`.",
		"Щоб за абеткою: `sorted(shifts.items())`.",
		"Рядок звіту: `print(f\"{name}: {count}\")`."
	],
	clue: "Звіт про чергування готовий."
});
var rainWeek = program({
	id: "rain-week",
	title: "Опади за тиждень",
	story: [{
		speaker: "note",
		text: "Дощомір записує міліметри опадів за кожен день у словник `rain`. Ключі — дні, значення — міліметри."
	}],
	task: "Допиши програму зі словником `rain`: ключі — дні тижня, значення — кількість опадів у міліметрах. Додаткових вхідних даних немає. Використай `values()` і `sum()` для підрахунку загальної кількості опадів. Виведи її в першому рядку, а в другому — кількість днів, коли значення дорівнювало 0.\nОчікуваний результат для початкового словника:\n`19`\n`2`",
	solution: RAIN + "print(sum(rain.values()))\ndry = 0\nfor mm in rain.values():\n    if mm == 0:\n        dry = dry + 1\nprint(dry)\n",
	starter: RAIN,
	trials: [trial("Робочий тиждень", "", "19\n2", "4 + 0 + 12 + 3 + 0 = 19 мм, а без дощу були вівторок і п'ятниця.", [{
		output: "19",
		why: "Потрібен ще другий рядок: скільки значень дорівнюють 0."
	}])],
	mustUse: ["values", "sum"],
	hints: ["`rain.values()` — лише значення словника. `sum(rain.values())` їх додає.", "Перебери значення в циклі й порахуй нулі."],
	clue: "Опади тижня підраховано."
});
var hottest = program({
	id: "hottest-day",
	title: "Найтепліший день",
	story: [{
		speaker: "client",
		text: "Справжній прогноз для Києва на тиждень. Який день буде найтеплішим?"
	}, {
		speaker: "note",
		text: "У `data[\"daily\"]` два списки однакової довжини: дати `time` і найвищі температури `temperature_2m_max`. Номер у них спільний."
	}],
	task: "Допиши програму, яка отримує прогноз погоди за адресою `URL` із початкового коду через `get_json()`. У `data[\"daily\"]` є два списки: `time` (дати) і `temperature_2m_max` (найвищі температури у °C). Елементи з однаковим індексом відповідають одному дню. За допомогою `max()` знайди найвищу температуру та виведи дату цього дня і температуру через пробіл. Якщо максимум повторюється, вибери першу дату.\nПриклад для збереженого прогнозу: `2026-12-09 5.1`. При звичайному запуску результат залежить від актуальних даних.",
	solution: IMPORT + "days = data[\"daily\"][\"time\"]\ntemps = data[\"daily\"][\"temperature_2m_max\"]\nbest = temps.index(max(temps))\nprint(days[best], temps[best])\n",
	starter: IMPORT + "print(data[\"daily\"])\n",
	trials: [
		webTrial("Тиждень у грудні", "", [body(KYIV_WEEK, forecastBody(winterWeek))], "2026-12-09 5.1", "Найвища температура тижня — 5.1, це 2026-12-09."),
		webTrial("Тиждень у квітні", "", [body(KYIV_WEEK, forecastBody(springWeek))], "2027-04-11 19.7", "Найтепліше буде в останній день, 2027-04-11: 19.7."),
		webTrial("Спека в липні", "", [body(KYIV_WEEK, forecastBody(warmWeek))], "2027-07-13 31.6", "31.6 буде двічі. `index` дає номер першого: 2027-07-13.")
	],
	mustUse: ["get_json", "max"],
	hints: [
		"Знайди у прогнозі два списки, які містять дати та найвищі температури. Як пов’язати температуру з відповідною датою?",
		"Отримай списки time і temperature_2m_max зі словника daily. Використай `max(temps)` для температури та `temps.index(max(temps))` для її індексу.",
		"За цим номером візьми дату й температуру: `print(days[best], temps[best])`."
	],
	clue: "Найтепліший день тижня знайдено."
});
var average = program({
	id: "average-temp",
	title: "Середня температура",
	story: [{
		speaker: "client",
		text: "Для шкільної стіннівки потрібна середня найвища температура тижня."
	}],
	task: "Допиши програму, яка отримує прогноз за адресою `URL` із початкового коду. У списку `data[\"daily\"][\"temperature_2m_max\"]` містяться найвищі температури кожного дня в °C. Використай `sum()` і `len()` для обчислення середнього арифметичного цих значень. Округли результат через `round()` до однієї цифри після крапки та виведи його.\nПриклад для збереженого прогнозу: `1.2`. При звичайному запуску число може відрізнятися.",
	solution: IMPORT + "temps = data[\"daily\"][\"temperature_2m_max\"]\nprint(round(sum(temps) / len(temps), 1))\n",
	starter: IMPORT + "temps = data[\"daily\"][\"temperature_2m_max\"]\n",
	trials: [
		webTrial("Тиждень у грудні", "", [body(KYIV_WEEK, forecastBody(winterWeek))], "1.2", "Сума семи температур — 8.7, поділити на 7 — це приблизно 1.24, тобто 1.2."),
		webTrial("Тиждень у квітні", "", [body(KYIV_WEEK, forecastBody(springWeek))], "14.4", "Сума — 100.9, поділити на 7 — приблизно 14.41, тобто 14.4."),
		webTrial("Спека в липні", "", [body(KYIV_WEEK, forecastBody(warmWeek))], "28.5", "Сума — 199.3, поділити на 7 — приблизно 28.47, тобто 28.5.")
	],
	mustUse: [
		"sum",
		"len",
		"round"
	],
	hints: ["Середнє — це сума, поділена на кількість: `sum(temps) / len(temps)`.", "Одна цифра після крапки: `round(x, 1)`."],
	clue: "Звіт про середню температуру відправлено."
});
var frost = program({
	id: "frost-days",
	title: "Заморозки",
	story: [{
		speaker: "note",
		text: "Шкільна теплиця боїться морозу. Найнижчі температури кожного дня — у списку `temperature_2m_min`."
	}, {
		speaker: "client",
		text: "Скажи, в які дні буде нижче нуля, щоб ми встигли ввімкнути обігрів."
	}],
	task: "Допиши програму, яка отримує прогноз за адресою `URL` із початкового коду. У `data[\"daily\"]` список `time` містить дати, а `temperature_2m_min` — найнижчі температури в °C за відповідні дні. За допомогою `for` і `if` виведи дати, коли температура менша за 0, у порядку прогнозу, кожну в окремому рядку. Останнім рядком виведи `Усього: ` і кількість таких днів. Якщо заморозків немає, виведи лише `Усього: 0`.\nПриклад для збереженого прогнозу:\n`2027-04-09`\n`Усього: 1`",
	solution: IMPORT + "days = data[\"daily\"][\"time\"]\nlows = data[\"daily\"][\"temperature_2m_min\"]\ncount = 0\nfor i in range(len(days)):\n    if lows[i] < 0:\n        print(days[i])\n        count = count + 1\nprint(\"Усього:\", count)\n",
	starter: IMPORT + "days = data[\"daily\"][\"time\"]\nlows = data[\"daily\"][\"temperature_2m_min\"]\n",
	trials: [
		webTrial("Тиждень у грудні", "", [body(KYIV_WEEK, forecastBody(winterWeek))], "2026-12-07\n2026-12-08\n2026-12-11\n2026-12-12\n2026-12-13\nУсього: 5", "Нижче нуля буде в п'ять днів. 2026-12-09 (1.7) і 2026-12-10 (0.3) — без морозу."),
		webTrial("Тиждень у квітні", "", [body(KYIV_WEEK, forecastBody(springWeek))], "2027-04-09\nУсього: 1", "Мороз лише 2027-04-09: −0.8."),
		webTrial("Спека в липні", "", [body(KYIV_WEEK, forecastBody(warmWeek))], "Усього: 0", "Влітку морозу немає: дат немає, лише `Усього: 0`.")
	],
	mustUse: ["for", "if"],
	hints: [
		"Перебирай номери днів: `for i in range(len(days)):`.",
		"Якщо `lows[i] < 0`, виведи `days[i]` і додай 1 до лічильника.",
		"Після циклу: `print(\"Усього:\", count)`."
	],
	clue: "Обігрів теплиці ввімкнеться вчасно."
});
var GEO = "https://geocoding-api.open-meteo.com/v1/search?count=1&language=uk&name=";
var geoBody = (name, latitude, longitude) => JSON.stringify({
	results: [{
		id: 1,
		name,
		latitude,
		longitude,
		country: "Україна",
		timezone: "Europe/Kyiv"
	}],
	generationtime_ms: .5
});
var nowUrl = (latitude, longitude) => `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`;
var nowBody = (temperature) => JSON.stringify({
	current_units: {
		time: "iso8601",
		temperature_2m: "°C"
	},
	current: {
		time: "2026-12-04T18:00",
		temperature_2m: temperature
	}
});
/** The answers of the web for one city: where it is and what the temperature is now. */
var cityWeb = (name, latitude, longitude, temperature) => [body(GEO + name, geoBody(name, latitude, longitude)), body(nowUrl(latitude, longitude), nowBody(temperature))];
var CITY_START = `from mriya import get_json\n\nname = input()\nplace = get_json("${GEO}" + name)\n`;
var anyCity = program({
	id: "city-weather",
	title: "Погода в будь-якому місті",
	story: [{
		speaker: "client",
		text: "Учасники гуртка мають друзів у різних містах. Вони хочуть знати, яка там зараз температура."
	}, {
		speaker: "note",
		text: "Спершу програма питає сервіс місць, де місто: його широту `latitude` і довготу `longitude`. Потім питає погоду в цій точці."
	}],
	task: "Допиши програму, яка отримує назву міста в одному рядку. За допомогою `get_json()` отримай дані про місце з адреси, заданої в початковому коді. Використай `if`: якщо ключа `results` немає, виведи `Такого міста не знайдено`. Інакше візьми перший запис списку `results` і його поля `name`, `latitude`, `longitude`. Підстав широту й довготу в адресу `https://api.open-meteo.com/v1/forecast?latitude=…&longitude=…&current=temperature_2m`. Отримай прогноз через `get_json()` та прочитай `current` → `temperature_2m`. Виведи назву міста, двокрапку, пробіл, температуру й одиницю `°C`.\nВхідні дані: `Львів`.\nПриклад результату для збережених даних: `Львів: 2.5 °C`. При звичайному запуску температура може відрізнятися.",
	solution: CITY_START + "if \"results\" in place:\n    city = place[\"results\"][0]\n    url = f\"https://api.open-meteo.com/v1/forecast?latitude={city['latitude']}&longitude={city['longitude']}&current=temperature_2m\"\n    now = get_json(url)\n    print(f\"{city['name']}: {now['current']['temperature_2m']} °C\")\nelse:\n    print(\"Такого міста не знайдено\")\n",
	starter: CITY_START + "print(place)\n",
	trials: [
		webTrial("Львів", "Львів", cityWeb("Львів", 49.83826, 24.02324, 2.5), "Львів: 2.5 °C", "Львів має широту 49.83826 і довготу 24.02324, а температура там 2.5 °C."),
		webTrial("Одеса", "Одеса", cityWeb("Одеса", 46.47747, 30.73262, 7.1), "Одеса: 7.1 °C", "В Одесі зараз 7.1 °C."),
		webTrial("Немає міста", "Мрієград", [body(GEO + "Мрієград", JSON.stringify({ generationtime_ms: .4 }))], "Такого міста не знайдено", "Коли міста немає, у відповіді немає ключа `results`. Перевір це: `if \"results\" in place:`.")
	],
	mustUse: ["get_json", "if"],
	hints: [
		"Перше місто зі списку: `city = place[\"results\"][0]`. Його широта — `city[\"latitude\"]`, довгота — `city[\"longitude\"]`.",
		"Адресу погоди склади з f-рядка: `f\"https://api.open-meteo.com/v1/forecast?latitude={city['latitude']}&longitude={city['longitude']}&current=temperature_2m\"`.",
		"Температура зараз — `now[\"current\"][\"temperature_2m\"]`. А якщо `\"results\" in place` — `False`, виведи `Такого міста не знайдено`."
	],
	clue: "Метеостанція знає погоду в будь-якому місті."
});
var weatherStation = {
	id: "weather-station",
	title: "Метеостанція",
	summary: "Замовлення шкільного метеогуртка: датчики, щоденник погоди і справжній прогноз Open-Meteo — найтепліший день, середня температура, заморозки й погода в будь-якому місті. Теми: словники, дані з інтернету.",
	file: "погода.py",
	chapters: [{
		id: "dictionaries",
		fits: ["9-9", "9-10"],
		title: "Словники",
		topics: "словник, ключ і значення, in, get, items",
		steps: [
			{
				kind: "lesson",
				id: "dict-lesson",
				title: "Словник",
				story: [{
					speaker: "note",
					text: "У списку елемент шукають за номером. А в словнику — за назвою, як слово в словнику."
				}],
				explain: [
					"Словник пишемо у фігурних дужках: `{\"вітер\": 6, \"тиск\": 1012}`. Ліворуч від двокрапки — ключ, праворуч — значення.",
					"`d[\"вітер\"]` дає значення ключа. `d[\"сніг\"] = 0` додає новий ключ або змінює старий. Ключа, якого немає, `d[…]` не дасть: буде помилка `KeyError`.",
					"`\"вітер\" in d` — `True`, якщо такий ключ є. `d.get(\"сніг\", 0)` дає значення ключа або 0, якщо ключа немає.",
					"`d.keys()` — ключі, `d.values()` — значення, `d.items()` — пари ключ і значення. У сучасному Python словник зберігає порядок додавання ключів. Якщо потрібен відсортований порядок, використовуй `sorted(d)`."
				],
				syntax: "d = {ключ: значення, ...}\nd[ключ]\nd[ключ] = значення\nключ in d",
				notes: [
					{
						code: "{\"a\": 1, \"b\": 2}[\"b\"]",
						text: "`2`"
					},
					{
						code: "\"a\" in {\"a\": 1}",
						text: "`True`"
					},
					{
						code: "{\"a\": 1}.get(\"z\", 0)",
						text: "`0`"
					},
					{
						code: "len({\"a\": 1, \"b\": 2})",
						text: "`2`"
					},
					{
						code: "sorted({\"b\": 2, \"a\": 1})",
						text: "`['a', 'b']`"
					}
				],
				teaches: [
					"<dict>",
					".keys",
					".values",
					".items"
				],
				example: "station = {\"місто\": \"Київ\", \"температура\": -3, \"вітер\": 6}\nprint(station[\"місто\"])\nstation[\"вологість\"] = 81\nprint(len(station), \"вітер\" in station, \"сніг\" in station)\nprint(station.get(\"сніг\", 0))\nfor key, value in station.items():\n    print(key, value)\nprint(sorted(station.keys()))\n"
			},
			sensor,
			report,
			diary,
			rainWeek
		]
	}, {
		id: "web-data",
		fits: ["9-13"],
		title: "Дані з інтернету",
		topics: "mriya.get_json, JSON, прогноз погоди Open-Meteo",
		steps: [
			{
				kind: "lesson",
				id: "web-data-lesson",
				title: "Дані з інтернету",
				story: [{
					speaker: "client",
					text: "Справжні метеостанції по всьому світу щогодини надсилають дані. Їх можна взяти й у нашу програму."
				}, {
					speaker: "note",
					text: "Відкриті сервіси дають дані у форматі JSON. Для Python це звичайні словники та списки."
				}],
				explain: [
					"`from mriya import get_json` підключає команду `get_json(адреса)` модуля `mriya`. Вона бере дані з адреси й дає їх як словники та списки.",
					"У цьому тренажері функція get_json дозволяє отримувати дані лише з відкритих сервісів погоди Open-Meteo: `api.open-meteo.com` (прогноз) і `geocoding-api.open-meteo.com` (місця). Адреса починається з `https://`.",
					"Що саме дати, пишемо в адресі після `?`: `latitude` і `longitude` — широта й довгота місця, `daily=temperature_2m_max` — найвища температура кожного дня. Частини адреси розділяє `&`.",
					"Відповідь прогнозу — словник. У `data[\"daily\"]` — списки однакової довжини: дати `time` і температури. Дані одного дня мають однаковий індекс в обох списках.",
					"Якщо сервіс не відповів, `get_json` дає помилку `OSError` з поясненням. У завданнях перевірка дає програмі збережені відповіді сервісу, а кнопка «Запустити» бере справжні дані."
				],
				syntax: "from mriya import get_json\ndata = get_json(\"https://api.open-meteo.com/v1/forecast?...\")\ndata[\"daily\"][\"time\"]",
				notes: [
					{
						code: "get_json(адреса)",
						text: "дані з адреси: словники й списки"
					},
					{
						code: "data[\"daily\"][\"time\"]",
						text: "список дат прогнозу"
					},
					{
						code: "data[\"daily\"][\"temperature_2m_max\"][0]",
						text: "найвища температура першого дня"
					}
				],
				teaches: ["mriya", "get_json"],
				example: "from mriya import get_json\n\nurl = \"https://api.open-meteo.com/v1/forecast?latitude=50.45&longitude=30.52&daily=temperature_2m_max&timezone=Europe/Kyiv\"\ndata = get_json(url)\ndays = data[\"daily\"][\"time\"]\ntemps = data[\"daily\"][\"temperature_2m_max\"]\nfor i in range(len(days)):\n    print(days[i], temps[i])\n"
			},
			hottest,
			average,
			frost,
			anyCity
		]
	}],
	ending: [{
		speaker: "client",
		text: "Метеостанція працює: прогноз, середні температури, заморозки й погода в будь-якому місті."
	}, {
		speaker: "note",
		text: "Ти вмієш брати справжні дані з інтернету. Спробуй інші дані Open-Meteo: вітер, опади чи схід сонця."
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
	dataLibrary,
	weatherStation
];
export { Speakers, TurnEnds, allSteps, answerIsRight, cafe, calculator, calculatorPro, checkMission, checkProgram, courseTitle, currentStep, dataLibrary, emptyProgress, featuresOf, gameStudio, isStepDone, linesOf, makeReport, markSolved, missingWords, missionScore, missions, normalizeAnswer, normalizeOutput, notTaught, passedMarks, requirementsOf, runTrial, showsValue, spaceStation, stationSecrets, taskSteps, topicById, topicLabel, topics, trackedWords, turtleArtist, unknownWords, verdictLine, verdictMessage, weatherStation, wordsOf, workerDriver };
