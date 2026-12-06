import type { Mission } from "../types.ts"
import { click, keys, program, shows, trial, type } from "./window-kit.ts"

/**
 * Mission «Калькулятор Pro», after «Свій калькулятор»: a calculator that is not afraid of letters, and a keypad
 * with digits. It teaches what the school topics do not have: `try`/`except`, `.grid()`, `lambda` and arithmetic-only parsing.
 */

const SAFE = `from tkinter import *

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
`

const KEYPAD = `from tkinter import *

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
`

const letters = program({
  id: "letters",
  title: "Літери замість чисел",
  story: [
    { speaker: "robot", text: "Спробуй ввести в поле літери: `float(\"abc\")` зупинить програму з помилкою. Перевірити це умовою важко, а `try` ловить таку помилку." }
  ],
  task: "Створи калькулятор із двома полями для чисел, кнопками `+`, `-`, `*`, `/` і написом для результату. Він має працювати з цілими й дробовими числами (десятковий роздільник — крапка). За допомогою `try` і `except` оброби випадок, коли в одному з полів не число: покажи `Введи число`. При діленні на нуль покажи `На нуль ділити не можна`. В інших випадках покажи результат вибраної дії.\nПриклад: введи `abc` і `3`, натисни `+`. Очікуваний результат: `Введи число`.",
  solution: SAFE,
  starter: "",
  trials: [
    trial("2.5 + 1.25", [type(1, "2.5"), type(2, "1.25"), click("+")], [shows("3.75")], "Калькулятор має працювати з дробами. Замість `int()` використай `float()`."),
    trial("Ділення на 0", [type(1, "5"), type(2, "0"), click("/")], [shows("На нуль ділити не можна")], "Перед діленням перевір, чи друге число не 0."),
    trial("Літери в полі", [type(1, "abc"), type(2, "3"), click("+")], [shows("Введи число")], "Коли в полі не число, `float()` дає помилку `ValueError`. Злови її в `try`/`except`."),
    trial("9 × 0.5", [type(1, "9"), type(2, "0.5"), click("*")], [shows("4.5")], "Множення має працювати і з дробами.")
  ],
  mustUse: ["try", "except"],
  hints: [
    "`float(\"2.5\")` дає число 2.5, а `float(\"abc\")` — помилку `ValueError`.",
    "Помісти читання та перетворення даних у блок `try:`. Оброби `ValueError` у блоці `except ValueError:` і там напиши `result[\"text\"] = \"Введи число\"`.",
    "Перед діленням: `if y == 0:` показати повідомлення, `else:` поділити."
  ],
  clue: "Калькулятор не боїться навіть літер."
})

const keypad = program({
  id: "keypad",
  title: "Кнопки з цифрами",
  story: [
    { speaker: "robot", text: "Останній крок — справжній калькулятор: табло й кнопки з цифрами, як на телефоні." }
  ],
  task: "Створи калькулятор із табло `Entry` та кнопками `0`–`9`, `+`, `-`, `*`, `/`, `=` і `C`. Розташуй кнопки за допомогою `grid()`. Кожна кнопка цифри або дії додає свій символ у кінець виразу на табло. Кнопка `=` обчислює вираз і показує результат, `C` очищає табло. Підтримай цілі та дробові числа з крапкою, знаки + і - перед числом та звичайний пріоритет дій: спочатку множення й ділення, потім додавання й віднімання. Не використовуй `eval()` або `exec()`. Якщо вираз порожній, неправильний, містить сторонні символи або ділить на нуль, покажи `Помилка`.\nПриклад: натисни послідовно `1`, `2`, `+`, `3`, `=`. Очікуваний результат: `15`.",
  solution: KEYPAD,
  starter: "",
  trials: [
    trial("12 + 3 =", keys("12+3="), [shows("15")], "Натисни 1, 2, +, 3, =: табло має показати 15."),
    trial("9 × 8 =", keys("9*8="), [shows("72")], "Натисни 9, *, 8, =: табло має показати 72."),
    trial("Очищення", keys("7C4="), [shows("4")], "Після `C` табло має очиститися: 7, C, 4, = дає 4."),
    trial("Ділення на 0", keys("8/0="), [shows("Помилка")], "Ділення на 0 має показати `Помилка`, а не зупинити програму."),
    trial("Вираз 2+3*4", [type(1, "2+3*4"), click("=")], [{ _tag: "Widget", kind: "Entry", text: "14" }], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
    trial("Вираз 20/5*2", [type(1, "20/5*2"), click("=")], [{ _tag: "Widget", kind: "Entry", text: "8" }], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
    trial("Вираз -2+5", [type(1, "-2+5"), click("=")], [{ _tag: "Widget", kind: "Entry", text: "3" }], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
    trial("Вираз 1.5+2.25", [type(1, "1.5+2.25"), click("=")], [{ _tag: "Widget", kind: "Entry", text: "3.75" }], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
    trial("Вираз 1+", [type(1, "1+"), click("=")], [{ _tag: "Widget", kind: "Entry", text: "Помилка" }], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
    trial("Вираз порожній", [type(1, ""), click("=")], [{ _tag: "Widget", kind: "Entry", text: "Помилка" }], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
    trial("Вираз len('abc')", [type(1, "len('abc')"), click("=")], [{ _tag: "Widget", kind: "Entry", text: "Помилка" }], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
    trial("Вираз 2**3", [type(1, "2**3"), click("=")], [{ _tag: "Widget", kind: "Entry", text: "Помилка" }], "Перевір арифметичний вираз і покажи правильний результат або «Помилка»."),
    trial("Вираз 2//1", [type(1, "2//1"), click("=")], [{ _tag: "Widget", kind: "Entry", text: "Помилка" }], "Перевір арифметичний вираз і покажи правильний результат або «Помилка».")
  ],
  mustUse: ["grid"],
  hints: [
    "Кнопки зручно розставити сіткою: `Button(...).grid(row=1, column=0)`.",
    "Кнопка дописує символ: `display.insert(END, \"7\")`. Щоб не писати 16 функцій, використай `lambda k=key: press(k)` у циклі.",
    "Прочитай вираз по символах: числа збережи в одному списку, знаки дій — в іншому. Спочатку обчисли множення й ділення, потім додавання й віднімання. Некоректні числа оброби через `try` і `except`."
  ],
  clue: "Калькулятор готовий!"
})

export const calculatorPro: Mission = {
  id: "calculator-pro",
  title: "Калькулятор Pro",
  summary:
    "Продовження «Свого калькулятора»: калькулятор, що не боїться літер, і клавіатура з цифрами, як на телефоні. Тут ти навчишся `try`, `lambda`, безпечне обчислення виразів і сітки `grid`.",
  file: "калькулятор_pro.py",
  chapters: [
    {
      id: "errors",
      fits: ["8-16"],
      title: "Ловимо помилки",
      topics: "try, except",
      steps: [
        {
          kind: "lesson",
          id: "try-lesson",
          title: "Ловимо помилки",
          story: [{ speaker: "robot", text: "Люди вводять що завгодно. Хороша програма не ламається, а пояснює, що не так." }],
          explain: [
            "`float(\"2.5\")` перетворює текст на дробове число. Якщо в тексті не число, Python видає помилку `ValueError`.",
            "Python виконує блок `try`. Якщо в ньому виникає `ValueError`, керування переходить до відповідного блоку `except ValueError`. Інші типи помилок цей обробник не перехоплює.",
            "`try` і `except` допомагають обробляти винятки, наприклад некоректне введення числа.",
            "`return` у функції завершує її одразу: решта рядків не виконується."
          ],
          syntax: "try:\n    x = float(a.get())\nexcept ValueError:\n    напис[\"text\"] = \"Введи число\"\n    return",
          notes: [
            { code: "float(\"2.5\")", text: "`2.5`" },
            { code: "float(\"abc\")", text: "Помилка `ValueError`." },
            { code: "except ValueError:", text: "Що робити, коли сталася така помилка." }
          ],
          example: "text = input(\"Число: \")\ntry:\n    x = float(text)\n    print(\"Половина:\", x / 2)\nexcept ValueError:\n    print(\"Це не число\")\n",
          teaches: ["try", "except"]
        },
        letters
      ]
    },
    {
      id: "keypad",
      fits: ["8-12", "8-14"],
      title: "Кнопки з цифрами",
      topics: "grid, lambda, arithmetic expressions",
      steps: [
        {
          kind: "lesson",
          id: "keypad-lesson",
          title: "Сітка кнопок",
          story: [{ speaker: "robot", text: "Шістнадцять кнопок не пишуть по одній. Їх створює цикл, а розставляє сітка." }],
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
            { code: "w.grid(row=0, column=1)", text: "Місце в сітці." },
            { code: "e.insert(END, \"5\")", text: "Дописати в кінець поля." },
            { code: "e.delete(0, END)", text: "Очистити поле." },
            { code: "2 + 3 * 4", text: "`14`: множення має пріоритет." }
          ],
          example: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Сітка\")\ndisplay = Entry(root)\ndisplay.grid(row=0, column=0, columnspan=3)\n\ndef press(key):\n    display.insert(END, key)\n\nfor i in range(9):\n    key = str(i + 1)\n    Button(root, text=key, width=4, command=lambda k=key: press(k)).grid(row=i // 3 + 1, column=i % 3)\nroot.mainloop()\n",
          teaches: [".grid", "lambda", "raise", ".insert", ".delete", "END", "str", "<list>"]
        },
        keypad
      ]
    }
  ],
  ending: [
    { speaker: "robot", text: "Твій калькулятор Pro готовий! У ньому все, як у справжнього: табло, клавіатура, чотири дії й захист від помилок." },
    { speaker: "robot", text: "Спробуй додати свої кнопки: квадрат числа, корінь чи відсотки." }
  ]
}
