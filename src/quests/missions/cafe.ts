import type { Mission } from "../types.ts"
import { click, pick, program, shows, trial, type } from "./window-kit.ts"

/**
 * Mission «Кафе «Орбіта»», after the calculators: the student makes the order window of a pizzeria.
 * Radio buttons for one choice, check boxes for many, `IntVar` and `BooleanVar`, and loops that count in the
 * function of a button. It fits the topics of grade 8 about check boxes, radio buttons and loops (paragraphs 17–19).
 */

const SIZE = `from tkinter import *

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
`

const TOPPINGS = `from tkinter import *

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
`

const DELIVERY = `from tkinter import *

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
`

const PIGGY = `from tkinter import *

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
`

const ROCKET = `from tkinter import *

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
`

const size = program({
  id: "pizza-size",
  title: "Розмір піци",
  story: [
    { speaker: "client", text: "Піцерія «Орбіта» замовила програму, у якій клієнти самі оформлюють замовлення у вікні на екрані." },
    { speaker: "note", text: "Розмір піци буває лише один: мала, середня або велика. Для такого вибору є перемикачі `Radiobutton`." }
  ],
  task: "Створи вікно замовлення піци з трьома перемикачами `Radiobutton`: `Мала` — 100 грн, `Середня` — 150 грн, `Велика` — 200 грн. Використай спільну змінну `IntVar`, щоб можна було вибрати лише один розмір. Спочатку вибрано `Мала`. Додай кнопку `Замовити` і напис, який показує ціну вибраного розміру.\nПриклад: вибери `Середня`, натисни `Замовити`. Очікуваний результат: 150 грн.",
  solution: SIZE,
  starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Кафе Орбіта\")\nsize = IntVar()\n\nroot.mainloop()\n",
  trials: [
    trial("Нічого не вибрали", [click("Замовити")], [shows("100")], "Спочатку має бути вибрано `Мала`: задай `size.set(100)`."),
    trial("Середня", [pick("Середня"), click("Замовити")], [shows("150")], "Після вибору `Середня` ціна — 150. Задай перемикачу `value=150` і спільну змінну `variable=size`."),
    trial("Велика", [pick("Велика"), click("Замовити")], [shows("200")], "Після вибору `Велика` ціна — 200. Ціну бери з `size.get()`.")
  ],
  mustUse: ["Radiobutton", "IntVar"],
  hints: [
    "Усі три розміри є варіантами одного вибору. Подумай, як спільна змінна може зберігати ціну вибраного розміру.",
    "Для кожного Radiobutton задай ту саму змінну size та відповідне value. Початкове значення задай через `size.set(100)`.",
    "У функції кнопки: `price[\"text\"] = f\"Ціна: {size.get()} грн\"`."
  ],
  clue: "Кафе приймає замовлення на піцу."
})

const toppings = program({
  id: "toppings",
  title: "Начинки",
  story: [
    { speaker: "note", text: "До піци можна додати сир і гриби. Можна одне, обидва або нічого. Такий вибір роблять прапорці `Checkbutton`." }
  ],
  task: "Створи вікно вибору начинок. Базова ціна піци — 100 грн. Додай два незалежні прапорці `Checkbutton` зі змінними `IntVar`: `Сир` додає 20 грн, `Гриби` додають 30 грн. Спочатку обидва не вибрані. Кнопка `Порахувати` показує загальну ціну в написі.\nПриклад: вибери обидві начинки та натисни `Порахувати`. Очікуваний результат: 150 грн.",
  solution: TOPPINGS,
  starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Кафе Орбіта\")\ncheese = IntVar()\n\nroot.mainloop()\n",
  trials: [
    trial("Без начинок", [click("Порахувати")], [shows("100")], "Без начинок піца коштує 100 грн."),
    trial("Сир", [pick("Сир"), click("Порахувати")], [shows("120")], "З сиром: 100 + 20 = 120. Коли прапорець вибрано, його змінна дорівнює 1."),
    trial("Сир і гриби", [pick("Сир"), pick("Гриби"), click("Порахувати")], [shows("150")], "З сиром і грибами: 100 + 20 + 30 = 150. Кожен прапорець перевір окремим `if`.")
  ],
  mustUse: ["Checkbutton", "IntVar"],
  hints: [
    "Начинки можна вибирати незалежно. Для кожного прапорця потрібна окрема змінна стану.",
    "У функції почни з `price = 100`, а тоді: `if cheese.get() == 1: price = price + 20`.",
    "Так само для грибів, і в кінці — `total[\"text\"] = f\"Разом: {price} грн\"`."
  ],
  clue: "До піци тепер можна додати начинки."
})

const delivery = program({
  id: "delivery",
  title: "Доставка",
  story: [
    { speaker: "note", text: "Піцу можна замовити з доставкою додому. Доставка коштує 50 грн, але для замовлень від 300 грн вона безкоштовна." },
    { speaker: "note", text: "Коли прапорець означає «так» або «ні», зручно взяти `BooleanVar`: його `get()` дає `True` або `False`." }
  ],
  task: "Створи поле для цілої суми замовлення в гривнях, прапорець `Checkbutton` із написом `Доставка` та змінною `BooleanVar`, кнопку `Разом` і напис для результату. Якщо доставку вибрано й сума менша за 300 грн, додай 50 грн. Якщо доставку не вибрано або сума становить 300 грн чи більше, ціна не змінюється.\nПриклад: введи `200`, вибери доставку, натисни `Разом`. Очікуваний результат: 250 грн.",
  solution: DELIVERY,
  starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Кафе Орбіта\")\namount = Entry(root)\namount.pack()\n\nroot.mainloop()\n",
  trials: [
    trial("200 грн без доставки", [type(1, "200"), click("Разом")], [shows("200")], "Без доставки сума не змінюється."),
    trial("200 грн з доставкою", [type(1, "200"), pick("Доставка"), click("Разом")], [shows("250")], "З доставкою: 200 + 50 = 250."),
    trial("300 грн з доставкою", [type(1, "300"), pick("Доставка"), click("Разом")], [shows("300")], "Від 300 грн доставка безкоштовна: умова — `price < 300`.")
  ],
  mustUse: ["Checkbutton", "BooleanVar"],
  hints: [
    "Доставка платна лише за одночасного виконання двох умов. Визнач ці умови.",
    "У функції: `price = int(amount.get())`.",
    "Умова: `if delivery.get() and price < 300:` — тоді додай 50."
  ],
  clue: "Програма рахує ціну доставки."
})

const piggy = program({
  id: "piggy-bank",
  title: "Скарбничка",
  story: [
    { speaker: "note", text: "Кухар збирає на нову піч: першого дня кладе 5 грн, другого 10, третього 15, і так щодня на 5 більше." }
  ],
  task: "Кухар відкладає першого дня 5 грн, другого — 10 грн, третього — 15 грн. Щодня він відкладає на 5 грн більше, ніж попереднього дня. Створи поле для цілої кількості днів, кнопку `Порахувати` і напис для результату. Після натискання кнопки за допомогою циклу `for` обчисли загальну суму за введену кількість днів.\nПриклад: введи `4`, натисни `Порахувати`. Очікуваний результат: 50 грн (5 + 10 + 15 + 20).",
  solution: PIGGY,
  starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Скарбничка\")\ndays = Entry(root)\ndays.pack()\n\nroot.mainloop()\n",
  trials: [
    trial("1 день", [type(1, "1"), click("Порахувати")], [shows("5")], "За один день — 5 грн."),
    trial("4 дні", [type(1, "4"), click("Порахувати")], [shows("50")], "За 4 дні: 5 + 10 + 15 + 20 = 50. Додавай гроші кожного дня в циклі `for`."),
    trial("10 днів", [type(1, "10"), click("Порахувати")], [shows("275")], "За 10 днів: 5 + 10 + … + 50 = 275.")
  ],
  mustUse: ["for"],
  hints: [
    "Подумай, як номер дня пов’язаний із сумою, яку кухар відкладає цього дня. Початкова загальна сума дорівнює нулю.",
    "`for day in range(1, n + 1):` — дні від 1 до `n`. Кожного дня: `money = money + 5 * day`.",
    "Після циклу покажи `money` у написі."
  ],
  clue: "Кухар знає, коли купить нову піч."
})

const rocket = program({
  id: "rocket-climb",
  title: "Злет ракети",
  story: [
    { speaker: "client", text: "Гурток ракетомоделювання замовив програму для запуску моделі ракети. Першої секунди модель піднімається на 10 м, другої на 20, третьої на 30 — щосекунди на 10 м більше." },
    { speaker: "note", text: "Скільки секунд треба, щоб піднятися на задану висоту? Наперед невідомо, тож потрібен `while`." }
  ],
  task: "Ракета стартує з висоти 0 м. За першу секунду вона піднімається на 10 м, за другу — ще на 20 м, за третю — ще на 30 м. Щосекунди приріст висоти на 10 м більший за попередній. Створи поле для заданої висоти в метрах (ціле число), кнопку `Старт` і напис для результату. Використай `while`, щоб визначити найменшу кількість повних секунд, за яку ракета досягне заданої висоти або перевищить її.\nПриклад: введи `101`, натисни `Старт`. Очікуваний результат: `5`.",
  solution: ROCKET,
  starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Ракета\")\ngoal = Entry(root)\ngoal.pack()\n\nroot.mainloop()\n",
  trials: [
    trial("Висота 5", [type(1, "5"), click("Старт")], [shows("1")], "За першу секунду ракета вже на 10 м, а це більше за 5."),
    trial("Висота 100", [type(1, "100"), click("Старт")], [shows("4")], "10 + 20 + 30 + 40 = 100: рівно 4 секунди. Умова циклу — `height < target`."),
    trial("Висота 101", [type(1, "101"), click("Старт")], [shows("5")], "Після 4 секунд ракета на 100 м, а треба 101, тож потрібна ще одна секунда.")
  ],
  mustUse: ["while"],
  hints: [
    "Які два значення потрібно оновлювати щосекунди? Визнач, коли потрібно завершити повторення.",
    "`while height < target:` — у тілі збільш `second` на 1 і додай до висоти `10 * second`.",
    "Після циклу покажи `second` у написі."
  ],
  clue: "Програма рахує час підйому ракети."
})

export const cafe: Mission = {
  id: "cafe",
  title: "Піцерія «Орбіта»",
  summary:
    "Замовлення піцерії «Орбіта» і гуртка ракетомоделювання: розмір піци, начинки, доставка, скарбничка кухаря й підйом моделі ракети. Теми: перемикачі, прапорці й цикли у віконних програмах.",
  file: "кафе.py",
  chapters: [
    {
      id: "choices",
      fits: ["8-17", "8-16"],
      title: "Вибір у вікні",
      topics: "Radiobutton, Checkbutton, IntVar, BooleanVar",
      steps: [
        {
          kind: "lesson",
          id: "radio-lesson",
          title: "Перемикачі",
          story: [{ speaker: "note", text: "Перемикач — це кружечок біля напису. З кількох перемикачів однієї групи вибраний завжди лише один." }],
          explain: [
            "`IntVar()` — змінна вікна для цілого числа. `size.get()` дає її значення, а `size.set(100)` задає його.",
            "`Radiobutton(root, text=\"Мала\", variable=size, value=100)` — перемикач. Коли його вибирають, змінна `size` стає 100.",
            "Перемикачі з тією самою змінною — одна група: вибрати можна лише один. `size.set(100)` вибирає перемикач зі значенням 100 одразу."
          ],
          syntax: "v = IntVar()\nv.set(1)\nRadiobutton(root, text=\"…\", variable=v, value=1).pack()",
          notes: [
            { code: "size = IntVar()", text: "Змінна для перемикачів" },
            { code: "size.set(100)", text: "Вибрати перемикач зі значенням 100" },
            { code: "size.get()", text: "Значення вибраного перемикача" }
          ],
          teaches: ["IntVar", "Radiobutton", ".set"],
          example:
            "from tkinter import *\n\nroot = Tk()\ndrink = IntVar()\ndrink.set(1)\nRadiobutton(root, text=\"Чай\", variable=drink, value=1).pack()\nRadiobutton(root, text=\"Сік\", variable=drink, value=2).pack()\nchoice = Label(root, text=\"\")\nchoice.pack()\n\ndef show():\n    choice[\"text\"] = f\"Вибрано: {drink.get()}\"\n\nButton(root, text=\"Показати\", command=show).pack()\nroot.mainloop()\n"
        },
        size,
        {
          kind: "lesson",
          id: "checkbox-lesson",
          title: "Прапорці",
          story: [{ speaker: "note", text: "Прапорець — квадратик із галочкою. Кожен прапорець вмикають і вимикають окремо." }],
          explain: [
            "`Checkbutton(root, text=\"Сир\", variable=cheese)` — прапорець. Коли галочку ставлять, `cheese` стає 1, коли знімають — 0.",
            "У кожного прапорця своя змінна: так програма знає, що саме вибрано.",
            "`BooleanVar()` — змінна вікна для логічних значень. З нею `delivery.get()` дає `True` чи `False`, і її можна одразу писати в `if`."
          ],
          syntax: "v = IntVar()\nCheckbutton(root, text=\"…\", variable=v).pack()\nif v.get() == 1:\n    …",
          notes: [
            { code: "cheese = IntVar()", text: "1 — галочка є, 0 — немає" },
            { code: "fast = BooleanVar()", text: "`True` — галочка є, `False` — немає" },
            { code: "if fast.get():", text: "Якщо галочку поставили" }
          ],
          teaches: ["Checkbutton", "BooleanVar"],
          example:
            "from tkinter import *\n\nroot = Tk()\nsugar = BooleanVar()\nCheckbutton(root, text=\"З цукром\", variable=sugar).pack()\nanswer = Label(root, text=\"\")\nanswer.pack()\n\ndef show():\n    if sugar.get():\n        answer[\"text\"] = \"Чай з цукром\"\n    else:\n        answer[\"text\"] = \"Чай без цукру\"\n\nButton(root, text=\"Готово\", command=show).pack()\nroot.mainloop()\n"
        },
        toppings,
        delivery
      ]
    },
    {
      id: "window-loops",
      fits: ["8-18", "8-19"],
      title: "Цикли у вікні",
      topics: "for і while у функції кнопки",
      steps: [
        {
          kind: "lesson",
          id: "window-loop-lesson",
          title: "Цикл у функції кнопки",
          story: [{ speaker: "note", text: "Цикли `for` і `while` працюють і у віконних програмах: їх пишемо у функції кнопки." }],
          explain: [
            "Функція кнопки бере дані з поля, рахує в циклі й показує результат у написі.",
            "`range(1, n + 1)` дає числа від 1 до `n`: другий аргумент у `range` не входить.",
            "Якщо кількість повторень залежить від поточного стану, використовуй while: цикл триває, поки умова істинна."
          ],
          syntax: "def count():\n    n = int(field.get())\n    for i in range(1, n + 1):\n        …\n    label[\"text\"] = …",
          notes: [
            { code: "range(1, 5)", text: "1, 2, 3, 4" },
            { code: "range(1, n + 1)", text: "Від 1 до `n`" }
          ],
          teaches: [],
          example:
            "from tkinter import *\n\nroot = Tk()\nfield = Entry(root)\nfield.pack()\nresult = Label(root, text=\"\")\nresult.pack()\n\ndef count():\n    n = int(field.get())\n    total = 0\n    for i in range(1, n + 1):\n        total = total + i\n    result[\"text\"] = f\"1 + … + {n} = {total}\"\n\nButton(root, text=\"Порахувати\", command=count).pack()\nroot.mainloop()\n"
        },
        piggy,
        rocket
      ]
    }
  ],
  ending: [
    { speaker: "client", text: "Піцерія «Орбіта» приймає замовлення через програму: розмір, начинки й доставка рахуються самі." },
    { speaker: "note", text: "Ти вмієш робити перемикачі, прапорці й цикли у вікнах. Наступна місія — «Бібліотека даних»: списки, рядки й модулі." }
  ]
}
