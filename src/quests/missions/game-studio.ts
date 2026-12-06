import type { ConsoleTrial, KnownMistake, Mission } from "../types.ts"
import { program, trial as windowTrial } from "./window-kit.ts"

/**
 * Mission «Ігрова студія»: the student joins a small game studio and makes parts of a game. Numbers with `round`
 * and `abs`, `elif`, functions, a window with `tkinter`, events and message windows, and drawing on a `Canvas`.
 * It fits the Python topics of grade 7 (paragraphs 8–13) and their practical works.
 */

const trial = (label: string, input: string, output: string, why: string, mistakes: readonly KnownMistake[]): ConsoleTrial => ({
  _tag: "Console",
  label,
  input,
  web: [],
  output,
  why,
  mistakes
})

const average = program({
  id: "average",
  title: "Середня оцінка гри",
  story: [
    { speaker: "narrator", text: "Ти приходиш у маленьку ігрову студію. Тут роблять ігри для школярів, і тобі дають перше завдання." },
    { speaker: "captain", text: "Я керівниця студії. Троє тестувальників оцінили нашу гру від 1 до 12. Порахуй середню оцінку, округлену до цілого." }
  ],
  task: "Напиши програму, яка отримує три цілі оцінки гри від 1 до 12, кожну в окремому рядку. Обчисли середнє арифметичне та округли його до цілого за допомогою `round()`. Виведи лише результат.\nВхідні дані:\n`9`\n`10`\n`10`\nОчікуваний результат: `10`.",
  solution: "a = int(input())\nb = int(input())\nc = int(input())\nprint(round((a + b + c) / 3))\n",
  starter: "a = int(input(\"Оцінка 1: \"))\n",
  trials: [
    trial("Оцінки 10, 11, 12", "10\n11\n12", "11", "Середнє 10, 11 і 12 — це 11.", [
      { output: "11.0", why: "Середнє правильне, але треба округлити до цілого: `round(число)`." }
    ]),
    trial("Оцінки 9, 10, 10", "9\n10\n10", "10", "29 / 3 = 9.666…, а округлено до цілого — 10.", [
      { output: "9.666666666666666", why: "Середнє правильне, але треба округлити: `round(число)`." },
      { output: "9.666666666666667", why: "Середнє правильне, але треба округлити: `round(число)`." },
      { output: "9", why: "Ділення націло `//` відкидає дробову частину, а не округлює. Поділи звичайним `/` і округли через `round()`." },
      { output: "22", why: "Без дужок Python спершу ділить `c / 3`, а потім додає. Візьми суму в дужки: `(a + b + c) / 3`." }
    ]),
    trial("Оцінки 7, 8, 10", "7\n8\n10", "8", "25 / 3 = 8.333…, а округлено до цілого — 8.", [])
  ],
  mustUse: ["round"],
  hints: [
    "Щоб знайти середнє арифметичне, додай усі оцінки й поділи суму на їх кількість.",
    "Запиши середнє як `(a + b + c) / 3` і передай його в `round()`."
  ],
  clue: "Гра отримала середню оцінку."
})

const difference = program({
  id: "difference",
  title: "Різниця рахунку",
  story: [
    { speaker: "robot", text: "У грі двоє гравців. Табло має показувати, на скільки очок один випереджає іншого, і ця різниця не може бути від'ємною." }
  ],
  task: "Напиши програму, яка отримує два цілі числа в окремих рядках — очки двох гравців. Обчисли абсолютну різницю за допомогою `abs()` і виведи її. Якщо очки рівні, результат 0.\nВхідні дані:\n`3`\n`15`\nОчікуваний результат: `12`.",
  solution: "a = int(input())\nb = int(input())\nprint(abs(a - b))\n",
  starter: "",
  trials: [
    trial("5 і 3", "5\n3", "2", "Різниця між 5 і 3 — це 2.", []),
    trial("3 і 15", "3\n15", "12", "Різниця між 3 і 15 — це 12, без мінуса.", [
      { output: "-12", why: "Різниця вийшла з мінусом. `abs()` прибирає знак: `abs(a - b)`." }
    ]),
    trial("Нічия 7 і 7", "7\n7", "0", "Коли очок порівну, різниця 0.", [])
  ],
  mustUse: ["abs"],
  hints: ["Відніми одне число від іншого.", "`abs(a - b)` дає різницю без знака мінус."],
  clue: "Табло показує, хто попереду і на скільки."
})

const rank = program({
  id: "rank",
  title: "Звання гравця",
  story: [
    { speaker: "captain", text: "Гравці отримують звання за очки: до 10 — «Новачок», від 10 до 49 — «Гравець», від 50 — «Майстер»." }
  ],
  task: "Напиши програму, яка отримує ціле число — кількість очок гравця. Використай `elif` і виведи одне звання: менше 10 — `Новачок`; від 10 до 49 включно — `Гравець`; 50 або більше — `Майстер`.\nВхідні дані: `50`.\nОчікуваний результат: `Майстер`.",
  solution: "score = int(input())\nif score < 10:\n    print(\"Новачок\")\nelif score < 50:\n    print(\"Гравець\")\nelse:\n    print(\"Майстер\")\n",
  starter: "score = int(input(\"Очки: \"))\n",
  trials: [
    trial("3 очки", "3", "Новачок", "З 3 очками гравець — `Новачок`.", []),
    trial("Рівно 10", "10", "Гравець", "10 очок — це вже `Гравець`: новачок лише тоді, коли менше за 10.", []),
    trial("49 очок", "49", "Гравець", "49 очок — ще `Гравець`.", [
      { output: "Гравець\nМайстер", why: "Програма вивела два звання. Пиши `elif` і `else`, тоді спрацює лише одна гілка." }
    ]),
    trial("Рівно 50", "50", "Майстер", "50 очок — це вже `Майстер`.", []),
    trial("120 очок", "120", "Майстер", "120 очок — `Майстер`.", [
      { output: "Гравець\nМайстер", why: "Програма вивела два звання. Пиши `elif` і `else`, тоді спрацює лише одна гілка." }
    ])
  ],
  mustUse: ["elif"],
  hints: [
    "Визнач межі трьох звань. Почни перевірку з найменших значень.",
    "Друга: `elif score < 50:` — сюди потраплять лише ті, у кого 10 і більше.",
    "Усе інше — `else:`."
  ],
  clue: "Гравці отримують звання."
})

const areas = program({
  id: "areas",
  title: "Коло чи квадрат",
  story: [
    { speaker: "robot", text: "У грі є щити: круглий і квадратний. Гравець вибирає той, що має більшу площу. Порахуємо площі функціями." }
  ],
  task: "Напиши дві функції: `circle_area(r)` для площі круга радіусом `r` (3.14 · r · r) і `square_area(a)` для площі квадрата зі стороною `a` (a · a). Використай `def` і `return`. Програма отримує два невід'ємні цілі числа в окремих рядках: спочатку радіус, потім сторону квадрата. Порівняй площі та виведи `Коло`, якщо більша площа круга; `Квадрат`, якщо більша площа квадрата; `Однаково`, якщо площі рівні.\nВхідні дані:\n`1`\n`2`\nОчікуваний результат: `Квадрат`.",
  solution:
    "def circle_area(r):\n    return 3.14 * r * r\n\ndef square_area(a):\n    return a * a\n\nr = int(input())\na = int(input())\nif circle_area(r) > square_area(a):\n    print(\"Коло\")\nelif circle_area(r) < square_area(a):\n    print(\"Квадрат\")\nelse:\n    print(\"Однаково\")\n",
  starter: "def circle_area(r):\n    return 3.14 * r * r\n",
  trials: [
    trial("r = 1, a = 1", "1\n1", "Коло", "Площа кола 3.14, площа квадрата 1: більше в кола.", []),
    trial("r = 1, a = 2", "1\n2", "Квадрат", "Площа кола 3.14, площа квадрата 4: більше в квадрата.", []),
    trial("r = 10, a = 10", "10\n10", "Коло", "Площа кола 314, площа квадрата 100.", []),
    trial("r = 0, a = 0", "0\n0", "Однаково", "Обидві площі 0, тож вони однакові.", [])
  ],
  mustUse: ["def", "return"],
  hints: [
    "Пригадай формулу площі квадрата. Друга функція має повернути цю площу.",
    "Функцію викликають із числом у дужках: `circle_area(r)` дає площу кола.",
    "Порівняй `circle_area(r)` і `square_area(a)` через `if`, `elif` і `else`."
  ],
  clue: "Щити гри мають правильні площі."
})

const discount = program({
  id: "discount",
  title: "Знижка в ігровій крамниці",
  story: [
    { speaker: "captain", text: "У крамниці гри діє акція: покупка від 1000 монет дешевшає на 10 %. Зроби функцію, що рахує ціну зі знижкою." }
  ],
  task: "Напиши функцію `final(price)` за допомогою `def` і `return`. Якщо ціна покупки становить щонайменше 1000 монет, функція повертає ціну зі знижкою 10 %. Інакше повертає початкову ціну. Програма отримує ціле число — ціну в монетах, викликає функцію та виводить результат без додаткового тексту.\nВхідні дані: `1200`.\nОчікуваний результат: `1080.0`.",
  solution: "def final(price):\n    if price >= 1000:\n        return price * 0.9\n    else:\n        return price\n\nprice = int(input())\nprint(final(price))\n",
  starter: "def final(price):\n",
  trials: [
    trial("1200 монет", "1200", "1080.0", "1200 − 10 % = 1080.0.", [
      { output: "120.0", why: "Функція повернула саму знижку. Ціна зі знижкою — це `price * 0.9` (або `price - price * 0.1`)." }
    ]),
    trial("500 монет", "500", "500", "Покупка до 1000 монет без знижки: 500.", [
      { output: "450.0", why: "Знижка діє лише від 1000 монет. Перевір умову `if price >= 1000:`." }
    ]),
    trial("Рівно 1000", "1000", "900.0", "Від 1000 монет знижка вже діє: 900.0. Використай `>=`, а не `>`.", [])
  ],
  mustUse: ["def", "return"],
  hints: [
    "Якщо знижка становить 10 %, покупець сплачує 90 % початкової ціни. Визнач, коли застосувати знижку.",
    "Перевір `price >= 1000`: тоді поверни `price * 0.9`, інакше поверни початкову ціну.",
    "Виклик: `print(final(price))`."
  ],
  clue: "Крамниця рахує знижки сама."
})

const QUIZ = `from tkinter import *

root = Tk()
root.title("Вікторина 7-Б")
root.geometry("400x300")
root["bg"] = "yellow"
root.mainloop()
`

const quizWindow = program({
  id: "quiz-window",
  title: "Вікно гри",
  story: [{ speaker: "robot", text: "Справжня гра має своє вікно. Зробимо вікно для шкільної вікторини." }],
  task: "Створи програму з `tkinter`, яка відкриває вікно `Tk()` із заголовком `Вікторина 7-Б`, шириною 400 і висотою 300 пікселів. Задай жовтий фон (`yellow`). Запусти `mainloop()`, щоб вікно залишалося відкритим.",
  solution: QUIZ,
  starter: "from tkinter import *\n\nroot = Tk()\n",
  trials: [
    windowTrial("Вікно вікторини", [], [
      { _tag: "Title", text: "Вікторина 7-Б" },
      { _tag: "Size", width: 400, height: 300 },
      { _tag: "Background", color: "yellow" }
    ], "Задай заголовок `root.title(…)`, розмір `root.geometry(\"400x300\")` і фон `root[\"bg\"] = \"yellow\"`.")
  ],
  mustUse: ["Tk", "mainloop"],
  hints: [
    "Заголовок: `root.title(\"Вікторина 7-Б\")`.",
    "Розмір пишуть із літерою x між числами: `root.geometry(\"400x300\")`.",
    "Фон: `root[\"bg\"] = \"yellow\"`. Останній рядок — `root.mainloop()`."
  ],
  clue: "Гра має своє вікно."
})

const CHAMELEON = `from tkinter import *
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
`

const chameleon = program({
  id: "chameleon",
  title: "Гра «Хамелеон»",
  story: [{ speaker: "captain", text: "Наша нова гра — «Хамелеон». Вікно змінює колір від клацання і вітає гравця, коли той натискає клавішу." }],
  task: "Створи вікно «Хамелеон» за допомогою `tkinter`. Використай `bind()` для обробки двох подій: клацання лівою кнопкою миші у вікні змінює фон на зелений (`green`); натискання будь-якої клавіші відкриває повідомлення `Рівень пройдено!` за допомогою `showinfo()`.",
  solution: CHAMELEON,
  starter: "from tkinter import *\nfrom tkinter.messagebox import *\n\nroot = Tk()\nroot.title(\"Хамелеон\")\nroot.geometry(\"300x200\")\nroot.mainloop()\n",
  trials: [
    windowTrial("Клацання у вікні", [{ _tag: "Tap", x: 150, y: 100 }], [{ _tag: "Background", color: "green" }],
      "Після клацання фон має стати зеленим. Прив'яжи функцію до клацання: `root.bind(\"<1>\", click)`."),
    windowTrial("Натискання клавіші", [{ _tag: "Key", key: "a" }], [{ _tag: "Message", text: "Рівень пройдено" }],
      "Після натискання клавіші має з'явитися повідомлення. Прив'яжи функцію: `root.bind(\"<KeyPress>\", key)`, а в ній виклич `showinfo(…)`.")
  ],
  mustUse: ["bind", "showinfo"],
  hints: [
    "Функція-обробник отримує подію: `def click(event):`.",
    "Усередині `click` зміни фон: `root[\"bg\"] = \"green\"`.",
    "`showinfo(\"Хамелеон\", \"Рівень пройдено!\")` показує повідомлення. Не забудь `from tkinter.messagebox import *`."
  ],
  clue: "Хамелеон змінює колір і вітає гравця."
})

const GROW = `from tkinter import *

def grow(event):
    root.geometry("500x400")
    root.title("Великий екран")

root = Tk()
root.title("Гра")
root.geometry("300x200")
root.bind("<Return>", grow)
root.mainloop()
`

const grow = program({
  id: "grow",
  title: "Великий екран",
  story: [{ speaker: "robot", text: "Гравці просять кнопку для великого екрана. Нехай це буде клавіша Enter." }],
  task: "Створи вікно із заголовком `Гра`, шириною 300 і висотою 200 пікселів. За допомогою `bind()` оброби натискання Enter (`<Return>`): після нього розмір вікна має стати 500 × 400, а заголовок — `Великий екран`. Натискання інших клавіш не повинно змінювати вікно.",
  solution: GROW,
  starter: "",
  trials: [
    windowTrial("Натиснули Enter", [{ _tag: "Key", key: "Enter" }], [{ _tag: "Size", width: 500, height: 400 }, { _tag: "Title", text: "Великий екран" }],
      "Після Enter вікно має стати 500x400 із заголовком «Великий екран». Прив'яжи функцію до `<Return>`."),
    windowTrial("Натиснули іншу клавішу", [{ _tag: "Key", key: "a" }], [{ _tag: "Size", width: 300, height: 200 }, { _tag: "Title", text: "Гра" }],
      "Інші клавіші не мають змінювати вікно. Прив'яжи функцію саме до `<Return>`, а не до `<KeyPress>`.")
  ],
  mustUse: ["bind"],
  hints: [
    "На початку: `root.geometry(\"300x200\")`.",
    "У функції `def grow(event):` зміни розмір і заголовок.",
    "`root.bind(\"<Return>\", grow)` — функція спрацює лише від Enter."
  ],
  clue: "Гра вміє розгортатися на великий екран."
})

const medal = program({
  id: "medal",
  title: "Медалі турніру",
  story: [{ speaker: "captain", text: "На турнірі гри медалі дають за перші три місця. Усі інші отримують грамоту учасника." }],
  task: "Напиши програму, яка отримує ціле число — місце гравця в турнірі. Використай `elif` і виведи одне повідомлення: 1 — `Золото`; 2 — `Срібло`; 3 — `Бронза`; будь-яке інше місце — `Грамота`.\nВхідні дані: `3`.\nОчікуваний результат: `Бронза`.",
  solution: "place = int(input())\nif place == 1:\n    print(\"Золото\")\nelif place == 2:\n    print(\"Срібло\")\nelif place == 3:\n    print(\"Бронза\")\nelse:\n    print(\"Грамота\")\n",
  starter: "place = int(input(\"Місце: \"))\n",
  trials: [
    trial("Перше місце", "1", "Золото", "За 1 місце — `Золото`.", []),
    trial("Друге місце", "2", "Срібло", "За 2 місце — `Срібло`.", []),
    trial("Третє місце", "3", "Бронза", "За 3 місце — `Бронза`.", []),
    trial("Сьоме місце", "7", "Грамота", "Місце 7 без медалі: `Грамота`.", [
      { output: "Бронза\nГрамота", why: "Програма вивела два рядки. Пиши умови через `elif`, а останню гілку — `else`." }
    ])
  ],
  mustUse: ["elif"],
  hints: ["Перевірка рівності — `==`: `if place == 1:`.", "Далі `elif place == 2:` і `elif place == 3:`.", "Усі інші місця — `else:`."],
  clue: "Медалі турніру роздано."
})

const health = program({
  id: "health",
  title: "Смужка здоров'я",
  story: [{ speaker: "robot", text: "Над героєм гри видно стан здоров'я. Від 80 очок — `Повне`, від 30 — `Поранений`, від 1 — `Критичний`, а 0 — `Гра закінчена`." }],
  task: "Напиши програму, яка отримує ціле число від 0 до 100 — очки здоров'я персонажа. Використай `elif` і виведи один стан: 80–100 — `Повне`; 30–79 — `Поранений`; 1–29 — `Критичний`; 0 — `Гра закінчена`.\nВхідні дані: `30`.\nОчікуваний результат: `Поранений`.",
  solution: "hp = int(input())\nif hp >= 80:\n    print(\"Повне\")\nelif hp >= 30:\n    print(\"Поранений\")\nelif hp >= 1:\n    print(\"Критичний\")\nelse:\n    print(\"Гра закінчена\")\n",
  starter: "hp = int(input(\"Здоров'я: \"))\n",
  trials: [
    trial("100 очок", "100", "Повне", "100 — це більше за 80.", []),
    trial("Рівно 80", "80", "Повне", "80 уже `Повне`: умова `hp >= 80`.", [
      { output: "Поранений", why: "80 очок — це вже `Повне`. Використай `>=`, а не `>`." }
    ]),
    trial("Рівно 79", "79", "Поранений", "79 ще належить до діапазону 30–79.", []),
    trial("Рівно 30", "30", "Поранений", "30 — нижня межа стану Поранений.", []),
    trial("Рівно 29", "29", "Критичний", "29 — верхня межа критичного стану.", []),
    trial("Рівно 1", "1", "Критичний", "За одного очка гра ще не закінчена.", []),
    trial("45 очок", "45", "Поранений", "45 менше за 80, але не менше за 30.", []),
    trial("5 очок", "5", "Критичний", "5 менше за 30, але більше за 0.", []),
    trial("0 очок", "0", "Гра закінчена", "Коли здоров'я 0, гра закінчена.", [])
  ],
  mustUse: ["elif"],
  hints: ["Перевіряй від найбільшого: спершу `if hp >= 80:`.", "Далі `elif hp >= 30:` і `elif hp >= 1:`, а решта — `else:`."],
  clue: "Герой бачить своє здоров'я."
})

const points = program({
  id: "level-points",
  title: "Очки за рівень",
  story: [{ speaker: "captain", text: "За кожного переможеного монстра гра дає 10 очок, а за кожну зірку — 50. Зроби функцію, яка рахує очки за рівень." }],
  task: "Напиши функцію `points(monsters, stars)` за допомогою `def` і `return`. Вона повертає загальну кількість очок: 10 за кожного переможеного монстра та 50 за кожну зібрану зірку. Програма отримує два цілі числа в окремих рядках: кількість монстрів і кількість зірок. Виведи результат виклику функції.\nВхідні дані:\n`3`\n`2`\nОчікуваний результат: `130`.",
  solution: "def points(monsters, stars):\n    return monsters * 10 + stars * 50\n\nm = int(input())\ns = int(input())\nprint(points(m, s))\n",
  starter: "def points(monsters, stars):\n",
  trials: [
    trial("3 монстри, 2 зірки", "3\n2", "130", "3 · 10 + 2 · 50 = 130.", [
      { output: "None", why: "Функція нічого не повернула. Допиши `return monsters * 10 + stars * 50`." }
    ]),
    trial("Без зірок", "7\n0", "70", "7 · 10 = 70.", []),
    trial("Лише зірки", "0\n3", "150", "3 · 50 = 150.", [])
  ],
  mustUse: ["def", "return"],
  hints: ["Усередині функції: `return monsters * 10 + stars * 50`.", "Виклик: `print(points(m, s))`."],
  clue: "Гра рахує очки за рівень."
})

const best = program({
  id: "best-score",
  title: "Кращий результат",
  story: [{ speaker: "robot", text: "Гра зберігає лише кращий результат. Напиши функцію, яка з двох чисел повертає більше. Без `max` — сам через `if`." }],
  task: "Напиши функцію `best(a, b)` за допомогою `def` і `return`, яка повертає більше з двох чисел (якщо вони рівні, повертає це число). Програма отримує три цілі числа — результати трьох спроб, кожне в окремому рядку. Виклич `best` двічі, щоб визначити найбільший результат, і виведи його.\nВхідні дані:\n`40`\n`95`\n`60`\nОчікуваний результат: `95`.",
  solution: "def best(a, b):\n    if a > b:\n        return a\n    return b\n\nx = int(input())\ny = int(input())\nz = int(input())\nprint(best(best(x, y), z))\n",
  starter: "def best(a, b):\n",
  trials: [
    trial("Кращий посередині", "40\n95\n60", "95", "З 40, 95 і 60 кращий — 95.", []),
    trial("Кращий в кінці", "10\n20\n30", "30", "Кращий — останній, 30.", [
      { output: "20", why: "Програма порівняла лише дві перші спроби. Результат `best(x, y)` порівняй ще з `z`." }
    ]),
    trial("Рівні", "50\n50\n50", "50", "Усі однакові — кращий 50.", [])
  ],
  mustUse: ["def", "return"],
  hints: [
    "Спочатку порівняй два результати, а потім переможця цього порівняння з третім результатом.",
    "У функції порівняй `a` і `b` через `if` та поверни більше. Використай результат першого виклику як аргумент другого: `best(best(x, y), z)`."
  ],
  clue: "Кращий результат збережено."
})

const COVER = `from tkinter import *

root = Tk()
root.title("Обкладинка гри")
c = Canvas(root, width=400, height=300, bg="white")
c.pack()
c.create_rectangle(100, 200, 220, 300, fill="orange")
c.create_polygon(100, 200, 220, 200, 160, 130, fill="brown")
c.create_oval(260, 30, 320, 90, fill="yellow")
root.mainloop()
`

const cover = program({
  id: "cover",
  title: "Обкладинка гри",
  story: [{ speaker: "captain", text: "Грі потрібна обкладинка: будиночок під сонцем. Намалюй її на полотні." }],
  task: "Створи полотно `Canvas` шириною 400 і висотою 300 пікселів. Намалюй будиночок: помаранчевий (`orange`) прямокутник, над ним коричневий (`brown`) трикутний дах за допомогою `create_polygon()`, поруч жовте (`yellow`) кругле сонце за допомогою `create_oval()`.",
  solution: COVER,
  starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Обкладинка гри\")\n",
  trials: [
    windowTrial("Обкладинка", [], [
      { _tag: "Draws", shape: "rectangle", fill: "orange", count: 1 },
      { _tag: "Draws", shape: "polygon", fill: "brown", count: 1 },
      { _tag: "Draws", shape: "oval", fill: "yellow", count: 1 }
    ], "Перевір фігури й кольори: `fill=\"orange\"`, `fill=\"brown\"`, `fill=\"yellow\"`. І не забудь `c.pack()`.")
  ],
  mustUse: ["Canvas"],
  hints: [
    "Полотно: `c = Canvas(root, width=400, height=300, bg=\"white\")` і `c.pack()`.",
    "Прямокутник задають двома кутами: `c.create_rectangle(100, 200, 220, 300, fill=\"orange\")`.",
    "Трикутник — три точки: `c.create_polygon(100, 200, 220, 200, 160, 130, fill=\"brown\")`."
  ],
  clue: "Обкладинка гри готова."
})

const FOREST = `from tkinter import *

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
`

const forest = program({
  id: "forest",
  title: "Ліс для рівня",
  story: [{ speaker: "robot", text: "Для рівня гри потрібен ліс. Малювати кожну ялинку окремо довго, тому зробимо функцію `tree`." }],
  task: "Напиши функцію `tree(x, y, a)` за допомогою `def`, яка малює зелений (`green`) трикутник. Його основа простягається від точки `(x, y)` до `(x + a, y)`, де `a` — ширина основи. Верхівка розташована на 100 пікселів вище середини основи (на полотні координата y зменшується вгору). Виклич функцію, щоб намалювати щонайменше три ялинки.",
  solution: FOREST,
  starter: "from tkinter import *\n\nroot = Tk()\nc = Canvas(root, width=400, height=300, bg=\"white\")\nc.pack()\n\nroot.mainloop()\n",
  trials: [
    windowTrial("Три ялинки", [], [{ _tag: "Draws", shape: "polygon", fill: "green", count: 3 }],
      "На полотні мають бути щонайменше три зелені трикутники. Виклич функцію `tree` тричі.")
  ],
  mustUse: ["def"],
  hints: [
    "Знайди середину основи. Пригадай, у якому напрямку зменшується координата y.",
    "`def tree(x, y, a):` і в ній `c.create_polygon(x, y, x + a, y, x + a // 2, y - 100, fill=\"green\")`.",
    "Виклич функцію тричі з різними числами: `tree(10, 290, 80)`."
  ],
  clue: "Рівень гри має свій ліс."
})

const BOARD = `from tkinter import *

root = Tk()
root.title("Ігрове поле")
c = Canvas(root, width=300, height=300, bg="white")
c.pack()
for i in range(1, 3):
    c.create_line(i * 100, 0, i * 100, 300)
    c.create_line(0, i * 100, 300, i * 100)
root.mainloop()
`

const board = program({
  id: "game-board",
  title: "Поле для хрестиків-нуликів",
  story: [{ speaker: "captain", text: "Для нової гри треба поле 3 на 3: дві вертикальні й дві горизонтальні лінії на полотні 300 на 300." }],
  task: "Створи полотно шириною і висотою 300 пікселів. За допомогою `for` і `create_line()` проведи дві вертикальні лінії на x = 100 і x = 200 та дві горизонтальні на y = 100 і y = 200, від одного краю полотна до іншого. Має утворитися поле 3 × 3.",
  solution: BOARD,
  starter: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Ігрове поле\")\nc = Canvas(root, width=300, height=300, bg=\"white\")\nc.pack()\n\nroot.mainloop()\n",
  trials: [
    windowTrial("Поле", [], [{ _tag: "Draws", shape: "line", fill: "", count: 4 }],
      "На полотні мають бути щонайменше чотири лінії. Лінію задають двома точками: `c.create_line(x1, y1, x2, y2)`.")
  ],
  mustUse: ["for", "create_line"],
  hints: [
    "Вертикальна лінія: `c.create_line(100, 0, 100, 300)`.",
    "У циклі `for i in range(1, 3):` число `i * 100` дає 100 і 200.",
    "У тому самому циклі намалюй і горизонтальну: `c.create_line(0, i * 100, 300, i * 100)`."
  ],
  clue: "Поле для гри накреслено."
})

export const gameStudio: Mission = {
  id: "game-studio",
  title: "Ігрова студія",
  summary:
    "Тебе взяли в маленьку ігрову студію. Порахуй оцінки гри, дай гравцям звання, напиши функції для щитів і знижок, а потім зроби вікно гри, «Хамелеона» з подіями й обкладинку на полотні.",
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
          story: [{ speaker: "robot", text: "Ділення в Python часто дає дробове число. Його зручно округлювати." }],
          explain: [
            "При діленні цілих або дробових чисел оператор `/` повертає число типу `float`: `7 / 2` — це `3.5`, а `6 / 2` — це `3.0`.",
            "`round(x)` округлює `x` до найближчого цілого: `round(9.67)` — це `10`, а `round(8.33)` — це `8`.",
            "`abs(x)` дає число без знака мінус: `abs(-5)` — це `5`, а `abs(5)` — теж `5`."
          ],
          syntax: "round(число)\nabs(число)",
          notes: [
            { code: "round(9.67)", text: "`10`" },
            { code: "7 / 2", text: "`3.5`" },
            { code: "abs(3 - 10)", text: "`7`" }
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
      steps: [
        {
          kind: "lesson",
          id: "elif-lesson",
          title: "Кілька гілок",
          story: [{ speaker: "robot", text: "Коли варіантів більше двох, між `if` і `else` ставлять `elif`." }],
          explain: [
            "`elif` — це скорочення від «else if»: «а інакше, якщо…». Таких гілок може бути скільки завгодно.",
            "Python перевіряє умови згори вниз і виконує лише першу гілку з істинною умовою. Решту він пропускає.",
            "`else` в кінці спрацює, коли жодна умова не істинна."
          ],
          syntax: "if умова1:\n    дії\nelif умова2:\n    дії\nelse:\n    дії",
          notes: [
            { code: "if t < 0:", text: "Якщо мороз…" },
            { code: "elif t < 15:", text: "…а інакше, якщо прохолодно…" },
            { code: "else:", text: "…а інакше тепло." }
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
          story: [{ speaker: "robot", text: "Функція — це іменований блок коду, який виконує певну дію. Її пишуть один раз, а викликають скільки треба." }],
          explain: [
            "`def назва(параметри):` створює функцію. Рядки з відступом — її тіло: вони виконуються, коли функцію викликають.",
            "`return значення` повертає результат. Тоді виклик функції можна вивести, присвоїти змінній чи порівняти: `print(area(3, 4))`.",
            "Визначення функції має виконатися до її першого виклику."
          ],
          syntax: "def назва(a, b):\n    дії\n    return результат",
          notes: [
            { code: "def area(a, b):", text: "Функція з двома параметрами." },
            { code: "return a * b", text: "Повертає добуток." },
            { code: "s = area(3, 4)", text: "Виклик: у `s` буде `12`." }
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
      steps: [
        {
          kind: "lesson",
          id: "tk-lesson",
          title: "Вікно програми",
          story: [{ speaker: "robot", text: "Модуль `tkinter` малює вікна. Підключимо його й зробимо перше вікно." }],
          explain: [
            "`from tkinter import *` підключає модуль для вікон. `root = Tk()` створює головне вікно.",
            "`root.title(\"…\")` задає заголовок, `root.geometry(\"400x300\")` — ширину й висоту в пікселях.",
            "`root[\"bg\"] = \"yellow\"` змінює колір фону. Кольори пишуть англійською: `red`, `green`, `blue`, `yellow`, `white`.",
            "Останній рядок — `root.mainloop()`: вікно чекає дій людини, доки його не закриють."
          ],
          syntax: "from tkinter import *\nroot = Tk()\nroot.title(\"Заголовок\")\nroot.geometry(\"400x300\")\nroot.mainloop()",
          notes: [
            { code: "root = Tk()", text: "Створює вікно." },
            { code: "root.geometry(\"300x200\")", text: "Розмір 300 на 200." },
            { code: "root[\"bg\"] = \"green\"", text: "Зелений фон." },
            { code: "root.mainloop()", text: "Тримає вікно відкритим." }
          ],
          example: "from tkinter import *\n\nroot = Tk()\nroot.title(\"Моя гра\")\nroot.geometry(\"300x200\")\nroot[\"bg\"] = \"lightblue\"\nroot.mainloop()\n",
          teaches: ["from", "tkinter", "Tk", ".title", ".geometry", ".mainloop"]
        },
        quizWindow
      ]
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
          story: [{ speaker: "robot", text: "Гра відповідає гравцеві: на клацання, на клавіші. Це події, а функції, що на них відповідають, — обробники." }],
          explain: [
            "`root.bind(\"<1>\", click)` каже: коли клацнуть лівою кнопкою миші, виклич функцію `click`. Назву функції пиши без дужок.",
            "`\"<KeyPress>\"` — будь-яка клавіша, `\"<Return>\"` — лише Enter, `\"<space>\"` — пробіл.",
            "Обробник отримує подію в параметрі: `def click(event):`.",
            "`from tkinter.messagebox import *` підключає вікна повідомлень: `showinfo(\"Заголовок\", \"Текст\")`.",
            "Рядок із літерою `f` перед лапками підставляє значення змінних у фігурних дужках: `f\"Рахунок: {score}\"`."
          ],
          syntax: "def click(event):\n    дії\n\nroot.bind(\"<1>\", click)",
          notes: [
            { code: "root.bind(\"<1>\", f)", text: "Клацання мишею." },
            { code: "root.bind(\"<KeyPress>\", f)", text: "Будь-яка клавіша." },
            { code: "root.bind(\"<Return>\", f)", text: "Клавіша Enter." },
            { code: "showinfo(\"Гра\", \"Привіт\")", text: "Вікно повідомлення." }
          ],
          example: "from tkinter import *\nfrom tkinter.messagebox import *\n\ndef hello(event):\n    name = \"гравцю\"\n    showinfo(\"Гра\", f\"Привіт, {name}!\")\n\nroot = Tk()\nroot.title(\"Натисни Enter\")\nroot.geometry(\"300x200\")\nroot.bind(\"<Return>\", hello)\nroot.mainloop()\n",
          teaches: [".bind", "messagebox", "showinfo", "<f-string>"]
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
          story: [{ speaker: "robot", text: "На полотні `Canvas` малюють фігури за координатами. Відлік іде від лівого верхнього кута, а вісь y дивиться вниз." }],
          explain: [
            "`c = Canvas(root, width=400, height=300, bg=\"white\")` створює полотно, а `c.pack()` ставить його у вікно.",
            "`c.create_rectangle(x1, y1, x2, y2)` малює прямокутник за двома протилежними кутами, `c.create_oval(…)` — овал у такому прямокутнику.",
            "`c.create_polygon(x1, y1, x2, y2, x3, y3)` з'єднує точки у багатокутник, `c.create_line(…)` малює лінію.",
            "`fill=\"green\"` задає колір заливки, `outline` — колір контуру, `width` — товщину лінії."
          ],
          syntax: "c = Canvas(root, width=400, height=300)\nc.pack()\nc.create_oval(x1, y1, x2, y2, fill=\"колір\")",
          notes: [
            { code: "c.create_rectangle(10, 10, 110, 60)", text: "Прямокутник 100 на 50." },
            { code: "c.create_oval(0, 0, 50, 50, fill=\"red\")", text: "Червоне коло." },
            { code: "c.create_line(0, 0, 400, 300, width=3)", text: "Товста лінія через полотно." }
          ],
          example: "from tkinter import *\n\nroot = Tk()\nc = Canvas(root, width=300, height=200, bg=\"white\")\nc.pack()\nc.create_rectangle(20, 120, 120, 190, fill=\"orange\")\nc.create_oval(200, 20, 260, 80, fill=\"yellow\", outline=\"orange\", width=3)\nc.create_line(0, 195, 300, 195, width=4)\nroot.mainloop()\n",
          teaches: ["Canvas", ".pack", "create_rectangle", "create_oval", "create_polygon", "create_line"]
        },
        cover,
        board,
        forest
      ]
    }
  ],
  ending: [
    { speaker: "captain", text: "Чудова робота! Гра готова: з оцінками, званнями, крамницею, вікном, «Хамелеоном» і обкладинкою." },
    { speaker: "robot", text: "Наступна місія — «Свій калькулятор»: кнопки, написи й поля для введення." }
  ]
}
