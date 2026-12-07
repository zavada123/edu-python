import type { DrawingCheck, DrawingTrial, Mission, ProgramStep } from "../types.ts"

/**
 * Mission «Черепашка-художник», after «Перші замовлення»: the turtle draws a poster for a school festival. Lines and
 * turns, colours and fills, loops that draw figures, and nested loops. The trainer checks the drawing: the lines,
 * their lengths, the colours and the fills.
 */

const lines = (length: number, count: number): DrawingCheck => ({ _tag: "Lines", length, count })
const fill = (color: string): DrawingCheck => ({ _tag: "Fill", color })
const dots = (count: number): DrawingCheck => ({ _tag: "DistinctDots", count })
const polygonShape = (length: number, count: number, angle = 360 / count): DrawingCheck => ({ _tag: "RegularPolygon", length, count, angle })
const group = (count: number, sides: number, length: number, spacing: number, columns = 0): DrawingCheck => ({ _tag: "PolygonGroup", count, sides, length, spacing, columns })
const noLines: DrawingCheck = { _tag: "NoLines" }

const drawing = (label: string, input: string, expect: readonly DrawingCheck[], why: string): DrawingTrial => ({
  _tag: "Drawing",
  label,
  input,
  expect,
  why
})

const program = (s: Omit<ProgramStep, "kind">): ProgramStep => ({ kind: "program", ...s })

const square = program({
  id: "square",
  title: "Рамка для картини",
  story: [
    { speaker: "note", text: "Шкільна рада замовила плакат до свята. Перший елемент — рамка: квадрат зі стороною 100 кроків." },
    { speaker: "note", text: "Черепашка йде вперед на `forward`, а повертає на `left` або `right`. У квадрата всі кути по 90 градусів." }
  ],
  task: "Допиши програму з модулем `turtle`. Намалюй замкнений квадрат: 4 сторони по 100 кроків і 4 прямі кути. Використай `forward()`.",
  solution: "import turtle\n\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)\n",
  starter: "import turtle\n\nturtle.forward(100)\nturtle.left(90)\n",
  trials: [drawing("Квадрат 100", "", [lines(100, 4), polygonShape(100, 4)], "У квадрата 4 сторони по 100 кроків, а після кожної сторони черепашка повертає на 90 градусів.")],
  mustUse: ["forward"],
  hints: [
    "Пригадай довжину сторін квадрата та кут між сусідніми сторонами.",
    "Використай `turtle.forward(100)` для сторони та поворот на 90 градусів між сторонами."
  ],
  clue: "Рамка плаката готова."
})

const stars = program({
  id: "constellation",
  title: "Сузір'я",
  story: [
    { speaker: "note", text: "У рамці — нічне небо: три зорі без ліній між ними." },
    { speaker: "note", text: "Підніми перо `up()`, перейди `goto(x, y)`, а тоді постав зірку `dot(10)`." }
  ],
  task: "За допомогою `goto()` і `dot()` постав три крапки в різних місцях поля. Між крапками переміщуй черепашку з піднятим пером. На малюнку не повинно бути ліній.",
  solution:
    "import turtle\n\nturtle.up()\nturtle.goto(-80, 60)\nturtle.dot(10)\nturtle.goto(0, 100)\nturtle.dot(10)\nturtle.goto(70, 40)\nturtle.dot(10)\n",
  starter: "import turtle\n\nturtle.up()\nturtle.goto(-80, 60)\n",
  trials: [
    drawing("Три зорі", "", [dots(3)], "Потрібно три крапки: `turtle.dot(10)` три рази в різних місцях."),
    drawing("Без ліній", "", [noLines], "Між зорями не має бути ліній: перед `goto` підніми перо `turtle.up()`.")
  ],
  mustUse: ["dot", "goto"],
  hints: [
    "Спочатку `turtle.up()`, щоб черепашка не малювала, коли йде.",
    "Для кожної зорі: `turtle.goto(x, y)` і `turtle.dot(10)`."
  ],
  clue: "На плакаті є три зорі."
})

const sun = program({
  id: "sun",
  title: "Сонце",
  story: [
    { speaker: "note", text: "Наступний елемент — сонце: жовте коло, зафарбоване всередині." },
    { speaker: "note", text: "Те, що черепашка намалює між `begin_fill()` і `end_fill()`, буде зафарбоване кольором `fillcolor`." }
  ],
  task: "Намалюй коло радіусом 50 кроків за допомогою `circle()`. Зафарбуй його жовтим кольором (`yellow`), використавши `begin_fill()` і `end_fill()`.",
  solution: "import turtle\n\nturtle.color(\"orange\")\nturtle.fillcolor(\"yellow\")\nturtle.begin_fill()\nturtle.circle(50)\nturtle.end_fill()\n",
  starter: "import turtle\n\nturtle.fillcolor(\"yellow\")\n",
  trials: [drawing("Жовте сонце", "", [fill("yellow"), { _tag: "FilledCircle", color: "yellow", radius: 50 }], "Задай `turtle.fillcolor(\"yellow\")`, а коло малюй між `turtle.begin_fill()` і `turtle.end_fill()`.")],
  mustUse: ["begin_fill", "end_fill", "circle"],
  hints: [
    "Пригадай, яка команда малює коло та що означає число в її дужках.",
    "Задай жовту заливку, виклич `begin_fill()`, намалюй коло через `turtle.circle(50)` і виклич `end_fill()`."
  ],
  clue: "Сонце на плакаті готове."
})

const flag = program({
  id: "flag",
  title: "Прапор",
  story: [
    { speaker: "client", text: "На плакаті має бути прапор України: синя смуга згори, жовта знизу." },
    { speaker: "note", text: "Кожна смуга — прямокутник 200 на 60, зафарбований своїм кольором." }
  ],
  task: "Намалюй прапор України з двох зафарбованих горизонтальних прямокутників. Ширина кожного — 200 кроків, висота — 60. Верхня смуга синя (`blue`), нижня жовта (`yellow`). Смуги мають прилягати одна до одної без проміжку та зміщення. Використай `begin_fill()` і `end_fill()`.",
  solution:
    "import turtle\n\nturtle.fillcolor(\"blue\")\nturtle.begin_fill()\nturtle.forward(200)\nturtle.left(90)\nturtle.forward(60)\nturtle.left(90)\nturtle.forward(200)\nturtle.left(90)\nturtle.forward(60)\nturtle.left(90)\nturtle.end_fill()\n\nturtle.fillcolor(\"yellow\")\nturtle.begin_fill()\nturtle.forward(200)\nturtle.right(90)\nturtle.forward(60)\nturtle.right(90)\nturtle.forward(200)\nturtle.right(90)\nturtle.forward(60)\nturtle.right(90)\nturtle.end_fill()\n",
  starter: "import turtle\n\nturtle.fillcolor(\"blue\")\nturtle.begin_fill()\n",
  trials: [
    drawing("Синя смуга", "", [fill("blue")], "Верхню смугу зафарбуй кольором `\"blue\"`."),
    drawing("Жовта смуга", "", [fill("yellow"), { _tag: "Flag", width: 200, height: 60 }], "Нижню смугу зафарбуй кольором `\"yellow\"`.")
  ],
  mustUse: ["begin_fill", "end_fill"],
  hints: [
    "Прямокутник: 200 вперед, поворот на 90, 60 вперед, поворот, і ще раз так само.",
    "Синю смугу малюй, повертаючи ліворуч (`left`), а жовту — праворуч (`right`): тоді вона буде під синьою.",
    "Перед кожною смугою задай свій `fillcolor` і почни заливку через `begin_fill()` і заверши через `end_fill()`."
  ],
  clue: "Прапор на плакаті готовий."
})

const hexagon = program({
  id: "hexagon",
  title: "Соти",
  story: [
    { speaker: "note", text: "Екогурток школи замовив логотип у формі бджолиної соти — шестикутника." },
    { speaker: "note", text: "Шість однакових сторін і шість однакових поворотів — це робота для циклу `for`." }
  ],
  task: "За допомогою циклу `for` намалюй правильний замкнений шестикутник із 6 сторонами по 80 кроків. Після кожної сторони повертай черепашку на 60 градусів в одному напрямку.",
  solution: "import turtle\n\nturtle.speed(0)\nfor i in range(6):\n    turtle.forward(80)\n    turtle.left(60)\nturtle.hideturtle()\n",
  starter: "import turtle\n\n",
  trials: [drawing("Шестикутник 80", "", [lines(80, 6), polygonShape(80, 6)], "У шестикутника 6 сторін по 80, а повертати після кожної треба на 60 градусів.")],
  mustUse: ["for"],
  hints: ["`for i in range(6):` повторить рядки з відступом 6 разів.", "У тілі циклу: `turtle.forward(80)` і `turtle.left(60)`."],
  clue: "Логотип екогуртка готовий."
})

const star = program({
  id: "star",
  title: "Зірка",
  story: [{ speaker: "note", text: "Для плаката потрібна п'ятикутна зірка. Її кут повороту — 144 градуси." }],
  task: "За допомогою циклу `for` намалюй п'ятикутну зірку з п'яти відрізків по 150 кроків. Після кожного відрізка повертай черепашку на 144 градуси в одному напрямку.",
  solution: "import turtle\n\nturtle.color(\"gold\")\nfor i in range(5):\n    turtle.forward(150)\n    turtle.right(144)\n",
  starter: "import turtle\n\n",
  trials: [drawing("Зірка 150", "", [lines(150, 5), polygonShape(150, 5, 144)], "У зірки 5 променів-ліній по 150, поворот після кожної — 144 градуси.")],
  mustUse: ["for"],
  hints: ["Цикл на 5 повторів: `for i in range(5):`.", "У тілі: `turtle.forward(150)` і `turtle.right(144)`."],
  clue: "Зірка на плакаті готова."
})

const polygon = program({
  id: "polygon",
  title: "Будь-який багатокутник",
  story: [
    { speaker: "client", text: "Дизайнерові потрібні значки різної форми: то трикутні, то восьмикутні." },
    { speaker: "note", text: "Нехай програма спитає кількість сторін. Повний оберт — 360 градусів, тож поворот — `360 / n`." }
  ],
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
})

const squares = program({
  id: "squares",
  title: "Ряд ілюмінаторів",
  story: [
    { speaker: "note", text: "Унизу плаката — ряд із п'яти квадратних рамок для фото зі стороною 40, а між ними проміжки." },
    { speaker: "note", text: "Один цикл малює квадрат, а другий, зовнішній, повторює квадрати. Це вкладені цикли." }
  ],
  task: "Намалюй 5 квадратів зі стороною 40 кроків в одному горизонтальному ряду. Відстань між відповідними лівими краями сусідніх квадратів — 60 кроків (проміжок 20). Використай `for`, `penup()` і `pendown()`, щоб не малювати ліній між квадратами.",
  solution:
    "import turtle\n\nturtle.speed(0)\nfor k in range(5):\n    for i in range(4):\n        turtle.forward(40)\n        turtle.left(90)\n    turtle.penup()\n    turtle.forward(60)\n    turtle.pendown()\n",
  starter: "import turtle\n\nfor k in range(5):\n    # тут намалюй квадрат і перейди далі\n    turtle.forward(40)\n",
  trials: [drawing("П'ять квадратів", "", [lines(40, 20), group(5, 4, 40, 60)], "5 квадратів по 4 сторони — це 20 сторін по 40. Між квадратами перо підняте: `penup()`, а потім `pendown()`.")],
  mustUse: ["for", "penup", "pendown"],
  hints: [
    "Внутрішній цикл `for i in range(4):` малює один квадрат.",
    "Після квадрата, у зовнішньому циклі: `turtle.penup()`, `turtle.forward(60)`, `turtle.pendown()`."
  ],
  clue: "Рамки для фото на місці."
})

const flags = program({
  id: "pennants",
  title: "Гірлянда прапорців",
  story: [{ speaker: "note", text: "Над сценою вішають гірлянду трикутних прапорців. Кількість прапорців вводить організатор." }],
  task: "Напиши програму, яка отримує ціле додатне число `n` — кількість трикутників. Намалюй `n` рівносторонніх трикутників зі стороною 50 кроків в одному горизонтальному ряду. Відстань між лівими краями сусідніх трикутників — 70 кроків. Використай `for`, `penup()` і `pendown()`.\nПриклад введення: `3`.\nОчікуваний результат: три окремі рівносторонні трикутники в ряд.",
  solution:
    "import turtle\n\nn = int(input())\nturtle.speed(0)\nfor k in range(n):\n    for i in range(3):\n        turtle.forward(50)\n        turtle.left(120)\n    turtle.penup()\n    turtle.forward(70)\n    turtle.pendown()\n",
  starter: "import turtle\n\nn = int(input())\n",
  trials: [
    drawing("3 прапорці", "3", [lines(50, 9), group(3, 3, 50, 70)], "3 трикутники по 3 сторони — 9 сторін по 50. Зовнішній цикл повторюється `n` разів."),
    drawing("6 прапорців", "6", [lines(50, 18), group(6, 3, 50, 70)], "6 трикутників — 18 сторін. Кількість прапорців бери з `n`, а не пиши число в програмі.")
  ],
  mustUse: ["for", "penup", "pendown"],
  hints: [
    "Трикутник: `for i in range(3):`, `forward(50)` і `left(120)`.",
    "Зовнішній цикл — `for k in range(n):`, а після трикутника перейди з піднятим пером на 70 кроків."
  ],
  clue: "Гірлянда для сцени готова."
})

const tiles = program({
  id: "tile-grid",
  title: "Плитка на підлозі",
  story: [
    { speaker: "client", text: "Для фону плаката потрібен візерунок із квадратної плитки: `n` рядів по `n` плиток." },
    { speaker: "note", text: "Тут три цикли: ряди, плитки в ряду і сторони плитки. Перед кожною плиткою перейди на її місце з піднятим пером: `goto(x, y)`." }
  ],
  task: "Напиши програму, яка отримує додатне ціле число `n` — кількість рядів і стовпців квадратної сітки. Намалюй `n` × `n` окремих квадратів зі стороною 30 кроків. Нумеруй ряди `r` і стовпці `c` від 0; лівий нижній кут кожного квадрата має координати `(c * 40, r * 40)`. Використай `for`, `goto()` та `penup()`.\nПриклад введення: `2`.\nОчікуваний результат: 4 квадрати у двох рядах і двох стовпцях, із проміжками 10 кроків.",
  solution:
    "import turtle\n\nn = int(input())\nturtle.speed(0)\nfor r in range(n):\n    for c in range(n):\n        turtle.penup()\n        turtle.goto(c * 40, r * 40)\n        turtle.pendown()\n        for i in range(4):\n            turtle.forward(30)\n            turtle.left(90)\n",
  starter: "import turtle\n\nn = int(input())\nturtle.speed(0)\n",
  trials: [
    drawing("2 на 2", "2", [lines(30, 16), group(4, 4, 30, 40, 2)], "4 плитки по 4 сторони — 16 сторін по 30."),
    drawing("3 на 3", "3", [lines(30, 36), group(9, 4, 30, 40, 3)], "9 плиток по 4 сторони — 36 сторін. Між плитками перо підняте, тож лінії не з'єднуються.")
  ],
  mustUse: ["for", "goto", "penup"],
  hints: [
    "Зовнішній цикл — ряди `for r in range(n):`, усередині — стовпці `for c in range(n):`.",
    "Перед плиткою: `penup()`, `goto(c * 40, r * 40)`, `pendown()`.",
    "Найглибший цикл малює квадрат: `for i in range(4):`, `forward(30)`, `left(90)`."
  ],
  clue: "Візерунок для фону готовий."
})

export const turtleArtist: Mission = {
  id: "turtle-artist",
  title: "Черепашка-художник",
  summary:
    "Замовлення шкільної ради: плакат до свята, намальований програмою — рамка, зорі, сонце, прапор, логотип і гірлянда. Теми: графіка turtle, кольори й заливка, цикли й вкладені цикли.",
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
          story: [{ speaker: "note", text: "Знайомся: черепашка. Вона ходить полем і лишає слід пером." }],
          explain: [
            "`import turtle` підключає модуль черепашки. Після цього всі її команди пишемо з `turtle.` на початку.",
            "Черепашка стартує в центрі поля (0, 0) і дивиться праворуч. `forward(100)` — 100 кроків уперед, `back(50)` — назад.",
            "`left(90)` і `right(90)` повертають на 90 градусів ліворуч і праворуч.",
            "`up()` піднімає перо, тоді черепашка ходить без сліду, а `down()` опускає його знову.",
            "`goto(x, y)` веде черепашку в точку, `home()` — у центр. `circle(50)` малює коло радіусом 50, `dot(10)` — крапку, а `width(3)` робить лінію товщою."
          ],
          syntax: "import turtle\nturtle.forward(кроки)\nturtle.left(градуси)",
          notes: [
            { code: "turtle.forward(100)", text: "100 кроків уперед" },
            { code: "turtle.right(90)", text: "Поворот праворуч на 90°" },
            { code: "turtle.up()", text: "Підняти перо" },
            { code: "turtle.goto(0, 100)", text: "Перейти в точку (0, 100)" },
            { code: "turtle.circle(50)", text: "Коло радіусом 50" }
          ],
          teaches: ["import", "turtle", "forward", "back", "left", "right", "up", "down", "goto", "home", "circle", "dot", "width"],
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
          story: [{ speaker: "note", text: "Кольори роблять малюнок виразнішим. У turtle можна задати колір лінії й заливки." }],
          explain: [
            "`color(\"red\")` задає колір пера. Кольори пишемо англійською: `\"red\"`, `\"blue\"`, `\"yellow\"`, `\"green\"`.",
            "`fillcolor(\"yellow\")` задає колір заливки.",
            "Фігура, яку черепашка намалює між `begin_fill()` і `end_fill()`, буде зафарбована.",
            "`bgcolor(\"lightblue\")` фарбує тло всього поля."
          ],
          syntax: "turtle.fillcolor(колір)\nturtle.begin_fill()\n...\nturtle.end_fill()",
          notes: [
            { code: "turtle.color(\"red\")", text: "Червоне перо" },
            { code: "turtle.fillcolor(\"green\")", text: "Зелена заливка" },
            { code: "turtle.begin_fill()", text: "Почати фігуру для заливки" },
            { code: "turtle.end_fill()", text: "Закінчити й зафарбувати" }
          ],
          teaches: ["color", "fillcolor", "begin_fill", "end_fill", "bgcolor"],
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
          story: [{ speaker: "note", text: "Квадрат ти малював, повторюючи ті самі рядки. Цикл `for` зробить це коротше." }],
          explain: [
            "Якщо фігура має однакові сторони, «сторона і поворот» повторюються. Їх пишемо в тілі `for i in range(n):`.",
            "Для правильного опуклого n-кутника сума зовнішніх поворотів дорівнює 360 градусів. Кут кожного повороту — `360 / n`. Для зірки правило інше.",
            "`speed(0)` — найшвидша черепашка, `speed(1)` — найповільніша. `hideturtle()` ховає черепашку, коли малюнок готовий."
          ],
          syntax: "for i in range(n):\n    turtle.forward(сторона)\n    turtle.left(360 / n)",
          notes: [
            { code: "turtle.speed(0)", text: "Малювати якнайшвидше" },
            { code: "turtle.hideturtle()", text: "Сховати черепашку" }
          ],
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
          story: [{ speaker: "note", text: "Один квадрат — один цикл. А ряд квадратів — цикл, у якому ще один цикл." }],
          explain: [
            "Внутрішній цикл пишемо з подвійним відступом. За кожен повтор зовнішнього циклу внутрішній виконується повністю.",
            "`penup()` і `pendown()` — те саме, що `up()` і `down()`: підняти й опустити перо."
          ],
          syntax: "for k in range(5):\n    for i in range(4):\n        ...",
          notes: [
            { code: "turtle.penup()", text: "Підняти перо" },
            { code: "turtle.pendown()", text: "Опустити перо" }
          ],
          teaches: ["penup", "pendown"],
          example: "import turtle\n\nturtle.speed(0)\nfor k in range(3):\n    for i in range(3):\n        turtle.forward(60)\n        turtle.left(120)\n    turtle.penup()\n    turtle.forward(80)\n    turtle.pendown()\n"
        },
        squares,
        flags,
        tiles
      ]
    }
  ],
  ending: [
    { speaker: "client", text: "Плакат до свята готовий: рамка, зорі, сонце, прапор, зірка й гірлянда." },
    { speaker: "note", text: "Ти знаєш графіку turtle, кольори, заливку й вкладені цикли. Наступна місія — «Паролі й коди»." }
  ]
}
