import type { ConsoleTrial, KnownMistake, Mission, ProgramStep } from "../types.ts"

/**
 * Mission «Бібліотека даних», before «Метеостанція»: the archive of the station keeps lists of numbers and
 * records. Lists and their methods, slices, sorting, methods of strings and the module `math`. It fits the topics
 * of grade 9 (paragraphs 9–13).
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

const program = (s: Omit<ProgramStep, "kind">): ProgramStep => ({ kind: "program", ...s })

const READ_NUMBERS = "nums = list(map(int, input().split()))\n"

const cargo = program({
  id: "cargo-mass",
  title: "Вантаж",
  story: [
    { speaker: "captain", text: "Вантажний корабель привіз ящики. Їхні маси записано в один рядок через пробіл." },
    { speaker: "robot", text: "Рядок `input().split()` розріжу на частини, `map(int, …)` зробить з них числа, а `list(…)` складе їх у список." }
  ],
  task: "Програма читає один рядок із масами ящиків через пробіл і виводить загальну масу.",
  solution: READ_NUMBERS + "print(sum(nums))\n",
  starter: "nums = input().split()\n",
  trials: [
    trial("Три ящики", "10 20 30", "60", "10 + 20 + 30 = 60.", [{ output: "102030", why: "Маси склеїлися як текст. Перетвори їх на числа: `list(map(int, input().split()))`." }]),
    trial("Один ящик", "7", "7", "Коли ящик один, загальна маса дорівнює його масі.", []),
    trial("П'ять ящиків", "5 15 25 35 45", "125", "5 + 15 + 25 + 35 + 45 = 125.", [])
  ],
  mustUse: ["split", "sum"],
  hints: ["Список чисел: `nums = list(map(int, input().split()))`.", "Сума елементів списку — `sum(nums)`."],
  clue: "Маса вантажу записана в архів."
})

const signals = program({
  id: "signals",
  title: "Сильні сигнали",
  story: [{ speaker: "robot", text: "Антена ловить сигнали різної сили. Слабкі (менші за 50) — це шум. Збери в окремий список лише сильні сигнали." }],
  task: "Програма читає рядок сил сигналів через пробіл і виводить список (як його виводить `print`) лише тих, що не менші за 50.",
  solution: READ_NUMBERS + "strong = []\nfor x in nums:\n    if x >= 50:\n        strong.append(x)\nprint(strong)\n",
  starter: READ_NUMBERS + "strong = []\n",
  trials: [
    trial("Змішані", "20 70 50 49 90", "[70, 50, 90]", "Сильні сигнали — 70, 50 і 90. Сигнал 50 теж сильний: умова `x >= 50`.", [
      { output: "[70, 90]", why: "Сигнал 50 не менший за 50, тож він сильний. Умова — `x >= 50`." }
    ]),
    trial("Лише шум", "10 20 30", "[]", "Коли сильних сигналів немає, список порожній: `[]`.", []),
    trial("Усі сильні", "55 60", "[55, 60]", "Усі сигнали сильні, тож у списку обидва.", [])
  ],
  mustUse: ["append", "for"],
  hints: ["Почни з порожнього списку `strong = []`.", "У циклі `for x in nums:` перевір `if x >= 50:` і додай `strong.append(x)`.", "Після циклу — `print(strong)`."],
  clue: "Шум відсіяно, сильні сигнали в архіві."
})

const squares = program({
  id: "squares-list",
  title: "Квадрати",
  story: [{ speaker: "robot", text: "Для креслення відсіку треба площі квадратних панелей. Список квадратів можна зібрати одним рядком." }],
  task: "Програма читає рядок сторін панелей через пробіл і виводить список їхніх площ (квадратів сторін). Збери список одним рядком у квадратних дужках.",
  solution: READ_NUMBERS + "print([x * x for x in nums])\n",
  starter: READ_NUMBERS,
  trials: [
    trial("1 2 3", "1 2 3", "[1, 4, 9]", "Квадрати 1, 2, 3 — це 1, 4, 9.", []),
    trial("10 5", "10 5", "[100, 25]", "Квадрати 10 і 5 — це 100 і 25.", [])
  ],
  mustUse: ["for"],
  hints: ["Список у квадратних дужках: `[x * x for x in nums]`.", "Виведи його: `print([x * x for x in nums])`."],
  clue: "Площі панелей пораховано."
})

const record = program({
  id: "record",
  title: "Рекорд",
  story: [{ speaker: "captain", text: "У тренажерному залі записують, скільки разів космонавти підтягнулися. Хто рекордсмен?" }],
  task: "Програма читає рядок результатів через пробіл і виводить три рядки: найбільший результат, найменший і номер найбільшого (номери від 1; якщо рекордів кілька, то номер першого).",
  solution: READ_NUMBERS + "print(max(nums))\nprint(min(nums))\nprint(nums.index(max(nums)) + 1)\n",
  starter: READ_NUMBERS,
  trials: [
    trial("Один рекорд", "5 12 8", "12\n5\n2", "Найбільше 12, найменше 5, а 12 стоїть другим.", [
      { output: "12\n5\n1", why: "`index` рахує з 0, а номери людей — з 1. Додай 1: `nums.index(max(nums)) + 1`." }
    ]),
    trial("Два рекорди", "9 3 9", "9\n3\n1", "Коли рекордів кілька, `index` дає номер першого.", []),
    trial("Один результат", "4", "4\n4\n1", "Коли результат один, він і найбільший, і найменший.", [])
  ],
  mustUse: ["max", "min", "index"],
  hints: ["`max(nums)` і `min(nums)` дають найбільший і найменший елементи.", "`nums.index(x)` — місце `x` у списку, рахуючи з 0. Додай 1."],
  clue: "Рекордсмена записано в архів."
})

const queue = program({
  id: "queue",
  title: "Черга на шлюз",
  story: [
    { speaker: "robot", text: "До шлюзу стоїть черга з номерів космонавтів. Перші троє вже виходять, а останні двоє ще вдягають скафандри." },
    { speaker: "robot", text: "Зріз `nums[:3]` — перші три елементи, а `nums[-2:]` — останні два." }
  ],
  task: "Програма читає рядок номерів через пробіл (їх щонайменше 5) і виводить два списки: перших трьох і останніх двох.",
  solution: READ_NUMBERS + "print(nums[:3])\nprint(nums[-2:])\n",
  starter: READ_NUMBERS,
  trials: [
    trial("П'ятеро", "1 2 3 4 5", "[1, 2, 3]\n[4, 5]", "Перші троє — `[1, 2, 3]`, останні двоє — `[4, 5]`.", []),
    trial("Семеро", "7 14 21 28 35 42 49", "[7, 14, 21]\n[42, 49]", "Перші троє — `[7, 14, 21]`, останні двоє — `[42, 49]`.", [
      { output: "[7, 14, 21]\n[28, 35]", why: "Останні двоє стоять у кінці списку: зріз `nums[-2:]` рахує з кінця." }
    ])
  ],
  mustUse: [],
  hints: ["Перші три: `nums[:3]`.", "Останні два: `nums[-2:]`."],
  clue: "Черга на шлюз розписана."
})

const leaderboard = program({
  id: "leaderboard",
  title: "Таблиця рекордів",
  story: [{ speaker: "captain", text: "На екрані кают-компанії — таблиця рекордів гри. Там лише три найкращі результати, від найбільшого." }],
  task: "Програма читає рядок очок через пробіл (їх щонайменше 3) і виводить список трьох найбільших, від найбільшого до меншого.",
  solution: READ_NUMBERS + "print(sorted(nums, reverse=True)[:3])\n",
  starter: READ_NUMBERS,
  trials: [
    trial("П'ять гравців", "40 90 15 70 85", "[90, 85, 70]", "Три найбільші — 90, 85, 70, від найбільшого.", [
      { output: "[15, 40, 70]", why: "Це три найменші. Сортуй від більшого до меншого: `sorted(nums, reverse=True)`." },
      { output: "[90, 85, 70, 40, 15]", why: "Таблиця має лише три місця. Візьми зріз `[:3]`." }
    ]),
    trial("Рівні очки", "5 5 3", "[5, 5, 3]", "Однакові очки теж займають місця.", [])
  ],
  mustUse: [],
  hints: ["`sorted(nums, reverse=True)` дає новий список від більшого до меншого.", "Перші три елементи — зріз `[:3]`."],
  clue: "Таблиця рекордів оновлена."
})

const accessCode = program({
  id: "access-code",
  title: "Код доступу",
  story: [{ speaker: "robot", text: "Код доступу до архіву — рівно 4 цифри. Космонавти часом випадково ставлять пробіли на початку чи в кінці." }],
  task: "Програма читає код. Спочатку прибери пробіли на краях. Якщо код — рівно 4 цифри, виведи `Доступ дозволено`, інакше — `Неправильний код`.",
  solution: "code = input().strip()\nif code.isdigit() and len(code) == 4:\n    print(\"Доступ дозволено\")\nelse:\n    print(\"Неправильний код\")\n",
  starter: "code = input()\n",
  trials: [
    trial("1234", "1234", "Доступ дозволено", "`1234` — рівно 4 цифри.", []),
    trial("З пробілами", "  2580 ", "Доступ дозволено", "Пробіли на краях не рахуються: прибери їх через `strip()`.", []),
    trial("З літерою", "12a4", "Неправильний код", "У коді літера, тож він неправильний: перевір `isdigit()`.", []),
    trial("Задовгий", "12345", "Неправильний код", "У коді 5 цифр, а треба рівно 4: перевір `len(code) == 4`.", [])
  ],
  mustUse: ["strip", "isdigit"],
  hints: ["`input().strip()` прибирає пробіли на краях.", "Умова: `code.isdigit() and len(code) == 4`."],
  clue: "Архів захищено кодом."
})

const cipher = program({
  id: "vowel-cipher",
  title: "Шифр архіваріуса",
  story: [{ speaker: "robot", text: "Архіваріус ховає записи: замінює кожну літеру `о` на зірочку `*`. А ще рахує, скільки замін зробив." }],
  task: "Програма читає рядок і виводить два рядки: скільки в ньому літер `о` і цей рядок, де кожну `о` замінено на `*`.",
  solution: "s = input()\nprint(s.count(\"о\"))\nprint(s.replace(\"о\", \"*\"))\n",
  starter: "s = input()\n",
  trials: [
    trial("Космос", "космос", "2\nк*см*с", "У слові «космос» дві літери `о`.", []),
    trial("Речення", "орбіта довкола землі", "3\n*рбіта д*вк*ла землі", "Тут три літери `о`.", []),
    trial("Без о", "марс", "0\nмарс", "Коли літер `о` немає, рядок не змінюється.", [])
  ],
  mustUse: ["count", "replace"],
  hints: ["`s.count(\"о\")` рахує літери `о`.", "`s.replace(\"о\", \"*\")` дає новий рядок із замінами."],
  clue: "Шифр архіваріуса розгадано."
})

const callsigns = program({
  id: "radio-callsign",
  title: "Міжнародний позивний",
  story: [{ speaker: "captain", text: "Для зв'язку з іншими станціями позивний пишуть латиницею, великими літерами, а слова з'єднують дефісом." }],
  task: "Програма читає позивний латиницею (слова через пробіл) і виводить його великими літерами, а слова з'єднує дефісом `-`.",
  solution: "words = input().upper().split()\nprint(\"-\".join(words))\n",
  starter: "s = input()\n",
  trials: [
    trial("ad astra", "ad astra", "AD-ASTRA", "`ad astra` має стати `AD-ASTRA`.", [
      { output: "AD ASTRA", why: "Слова з'єднай дефісом: `\"-\".join(words)`." }
    ]),
    trial("mriya one seven", "mriya one seven", "MRIYA-ONE-SEVEN", "Три слова — два дефіси.", []),
    trial("Одне слово", "orbit", "ORBIT", "Коли слово одне, дефісів немає.", [])
  ],
  mustUse: ["upper", "join"],
  hints: ["`s.upper()` робить усі латинські літери великими.", "`split()` ділить на слова, а `\"-\".join(words)` з'єднує їх дефісом."],
  clue: "Позивний передано іншим станціям."
})

const distance = program({
  id: "distance",
  title: "Відстань до модуля",
  story: [
    { speaker: "robot", text: "До модуля треба пролетіти `a` метрів уперед і `b` метрів угору. Пряма відстань — гіпотенуза: корінь з `a * a + b * b`." },
    { speaker: "robot", text: "Корінь дає `math.sqrt`, а `math.hypot(a, b)` рахує гіпотенузу одразу. Виведи відстань, округлену до цілого." }
  ],
  task: "Програма читає два цілі числа `a` і `b` і виводить пряму відстань, округлену до цілого (`round`).",
  solution: "import math\n\na = int(input())\nb = int(input())\nprint(round(math.sqrt(a * a + b * b)))\n",
  starter: "import math\n\na = int(input())\nb = int(input())\n",
  trials: [
    trial("3 і 4", "3\n4", "5", "Корінь з 9 + 16 = 25 — це 5.", [
      { output: "5.0", why: "Округли відстань до цілого: `round(...)`." },
      { output: "7", why: "Це сума `a + b`. Пряма відстань — корінь з `a * a + b * b`." }
    ]),
    trial("6 і 8", "6\n8", "10", "Корінь з 36 + 64 = 100 — це 10.", []),
    trial("1 і 1", "1\n1", "1", "Корінь з 2 — це приблизно 1.41, після округлення 1.", [])
  ],
  mustUse: ["math"],
  hints: ["Підключи модуль: `import math`.", "Відстань: `math.sqrt(a * a + b * b)` або `math.hypot(a, b)`, а тоді `round(...)`."],
  clue: "Маршрут до модуля прокладено."
})

const containers = program({
  id: "containers",
  title: "Контейнери",
  story: [{ speaker: "captain", text: "У контейнер вміщається 6 балонів кисню. Скільки контейнерів треба на `n` балонів? Неповний контейнер теж треба брати." }],
  task: "Програма читає кількість балонів `n` і виводить, скільки контейнерів треба. Округли `n / 6` вгору через `math.ceil`.",
  solution: "import math\n\nn = int(input())\nprint(math.ceil(n / 6))\n",
  starter: "import math\n\nn = int(input())\n",
  trials: [
    trial("12 балонів", "12", "2", "12 балонів — рівно 2 контейнери.", []),
    trial("13 балонів", "13", "3", "13 балонів не вмістяться у 2 контейнери: потрібен третій.", [
      { output: "2", why: "Тринадцятий балон теж треба везти. Округли вгору: `math.ceil(n / 6)`." }
    ]),
    trial("1 балон", "1", "1", "Навіть один балон їде в контейнері.", [])
  ],
  mustUse: ["ceil"],
  hints: ["`math.ceil(x)` округлює вгору: `math.ceil(2.1)` — це 3."],
  clue: "Кисень спаковано в контейнери."
})

const dome = program({
  id: "dome",
  title: "Купол оранжереї",
  story: [{ speaker: "robot", text: "Підлога оранжереї — коло радіусом `r`. Скільки цілих квадратних метрів плитки поміститься? Площа круга — `math.pi * r * r`." }],
  task: "Програма читає радіус `r` і виводить площу круга, округлену вниз до цілого (`math.floor`).",
  solution: "import math\n\nr = int(input())\nprint(math.floor(math.pi * r * r))\n",
  starter: "import math\n\nr = int(input())\n",
  trials: [
    trial("Радіус 10", "10", "314", "π · 10 · 10 ≈ 314.16, вниз — 314.", []),
    trial("Радіус 1", "1", "3", "π · 1 · 1 ≈ 3.14, вниз — 3.", []),
    trial("Радіус 5", "5", "78", "π · 5 · 5 ≈ 78.54, вниз — 78, а не 79.", [
      { output: "79", why: "Тут треба округлити вниз: `math.floor`, а не `round`." }
    ])
  ],
  mustUse: ["floor", "pi"],
  hints: ["`math.pi` — число π.", "`math.floor(x)` округлює вниз."],
  clue: "Плитку для оранжереї замовлено."
})

const averageMass = program({
  id: "average-mass",
  title: "Середня маса",
  story: [{ speaker: "captain", text: "Для звіту потрібна середня маса ящика в рейсі." }],
  task: "Програма читає один рядок мас ящиків через пробіл і виводить середню масу, округлену до однієї цифри після крапки.",
  solution: READ_NUMBERS + "print(round(sum(nums) / len(nums), 1))\n",
  starter: READ_NUMBERS,
  trials: [
    trial("Три ящики", "10 20 30", "20.0", "Сума 60, ящиків 3: 60 / 3 = 20.0.", [
      { output: "60", why: "Це сума мас. Середнє — сума, поділена на кількість: `sum(nums) / len(nums)`." }
    ]),
    trial("Два ящики", "1 2", "1.5", "(1 + 2) / 2 = 1.5.", []),
    trial("Сім ящиків", "4 8 15 16 23 42 5", "16.1", "Сума 113, ящиків 7: 113 / 7 ≈ 16.14, тобто 16.1.", [])
  ],
  mustUse: ["sum", "len", "round"],
  hints: ["Середнє — це `sum(nums) / len(nums)`.", "Одна цифра після крапки: `round(x, 1)`."],
  clue: "Середню масу записано у звіт."
})

const evenSlots = program({
  id: "even-slots",
  title: "Парні відсіки",
  story: [{ speaker: "robot", text: "Ремонт сьогодні лише в парних відсіках. Збери їхні номери одним рядком у квадратних дужках." }],
  task: "Програма читає рядок номерів відсіків через пробіл і виводить список лише парних номерів, у тому самому порядку.",
  solution: READ_NUMBERS + "print([x for x in nums if x % 2 == 0])\n",
  starter: READ_NUMBERS,
  trials: [
    trial("Змішані", "3 8 5 12 7 2", "[8, 12, 2]", "Парні номери — 8, 12 і 2: остача від ділення на 2 дорівнює 0.", [
      { output: "[3, 5, 7]", why: "Це непарні номери. Парне число ділиться на 2 без остачі: `x % 2 == 0`." }
    ]),
    trial("Без парних", "1 3 5", "[]", "Парних немає, тож список порожній.", []),
    trial("Усі парні", "10 20", "[10, 20]", "Обидва номери парні.", [])
  ],
  mustUse: ["for"],
  hints: ["Парне число: `x % 2 == 0`.", "Список з умовою: `[x for x in nums if x % 2 == 0]`."],
  clue: "Ремонтна бригада знає свої відсіки."
})

const unload = program({
  id: "unload",
  title: "Розвантаження",
  story: [{ speaker: "robot", text: "Ящики стоять стосом. Кран знімає лише верхній — останній у списку. `nums.pop()` прибирає останній елемент і дає його." }],
  task: "Програма читає рядок мас ящиків через пробіл. Виведи масу ящика, який зніме кран (останнього), а в другому рядку — список ящиків, що лишилися.",
  solution: READ_NUMBERS + "print(nums.pop())\nprint(nums)\n",
  starter: READ_NUMBERS,
  trials: [
    trial("Три ящики", "5 8 3", "3\n[5, 8]", "Останній ящик — 3. Лишилися `[5, 8]`.", [
      { output: "3\n[5, 8, 3]", why: "Ящик треба прибрати зі списку. `nums.pop()` і прибирає його, і повертає." }
    ]),
    trial("Один ящик", "7", "7\n[]", "Після єдиного ящика список порожній.", [])
  ],
  mustUse: ["pop"],
  hints: ["`x = nums.pop()` прибирає останній елемент і записує його в `x`.", "Спершу виведи `nums.pop()`, потім `nums`."],
  clue: "Вантаж розвантажено."
})

const broken = program({
  id: "broken-sensor",
  title: "Зламаний датчик",
  story: [{ speaker: "captain", text: "Один датчик зламався й показує неправду. Прибери його показ зі списку." }],
  task: "Програма читає два рядки: покази датчиків через пробіл і показ зламаного датчика (він точно є в списку). Прибери перший такий показ і виведи список.",
  solution: READ_NUMBERS + "bad = int(input())\nnums.remove(bad)\nprint(nums)\n",
  starter: READ_NUMBERS + "bad = int(input())\n",
  trials: [
    trial("Посередині", "12 99 14\n99", "[12, 14]", "Показ 99 прибрано.", []),
    trial("Двічі", "5 0 7 0\n0", "[5, 7, 0]", "`remove` прибирає лише перший нуль, другий лишається.", [
      { output: "[5, 7]", why: "Треба прибрати лише перший такий показ. `nums.remove(bad)` так і робить." }
    ])
  ],
  mustUse: ["remove"],
  hints: ["`nums.remove(x)` прибирає перший елемент, що дорівнює `x`.", "Не забудь перетворити показ на число: `int(input())`."],
  clue: "Зламаний датчик більше не плутає дані."
})

const spread = program({
  id: "temp-spread",
  title: "Розмах температур",
  story: [{ speaker: "robot", text: "Розмах — різниця між найвищою і найнижчою температурою за добу. Великий розмах шкодить рослинам оранжереї." }],
  task: "Програма читає рядок температур за добу через пробіл і виводить розмах: найбільшу мінус найменшу.",
  solution: READ_NUMBERS + "print(max(nums) - min(nums))\n",
  starter: READ_NUMBERS,
  trials: [
    trial("Тепла доба", "18 25 21 19", "7", "25 − 18 = 7.", [
      { output: "-7", why: "Від найбільшої віднімай найменшу: `max(nums) - min(nums)`." }
    ]),
    trial("Мороз", "-5 -12 0 3", "15", "3 − (−12) = 15.", []),
    trial("Без змін", "20 20", "0", "Температура не змінювалася: розмах 0.", [])
  ],
  mustUse: ["max", "min"],
  hints: ["`max(nums)` і `min(nums)` дають найбільше й найменше.", "Розмах — їхня різниця."],
  clue: "Розмах температур під контролем."
})

const sortArchive = program({
  id: "sort-archive",
  title: "Впорядкуй архів",
  story: [{ speaker: "robot", text: "Архіваріус просить упорядкувати сам список, а не робити новий: `nums.sort()` упорядковує, а `nums.reverse()` перевертає." }],
  task: "Програма читає рядок номерів справ через пробіл, упорядковує список від більшого до меншого методами `sort` і `reverse` і виводить його.",
  solution: READ_NUMBERS + "nums.sort()\nnums.reverse()\nprint(nums)\n",
  starter: READ_NUMBERS,
  trials: [
    trial("Чотири справи", "40 10 30 20", "[40, 30, 20, 10]", "Від більшого до меншого: 40, 30, 20, 10.", [
      { output: "[10, 20, 30, 40]", why: "Це від меншого до більшого. Після `sort()` переверни список: `nums.reverse()`." },
      { output: "[20, 30, 10, 40]", why: "`reverse()` лише перевертає. Спочатку впорядкуй: `nums.sort()`." }
    ]),
    trial("Одна справа", "5", "[5]", "Одна справа вже впорядкована.", [])
  ],
  mustUse: ["sort", "reverse"],
  hints: ["`nums.sort()` упорядковує від меншого до більшого.", "Потім `nums.reverse()`, а тоді `print(nums)`."],
  clue: "Справи архіву впорядковано."
})

const pyFiles = program({
  id: "py-files",
  title: "Програми в архіві",
  story: [{ speaker: "robot", text: "В архіві багато файлів. Програми Python закінчуються на `.py`, але хтось писав і `.PY` великими." }],
  task: "Програма читає назви файлів через пробіл і виводить, по одній у рядку, лише ті, що закінчуються на `.py` (великі чи малі літери — неважливо).",
  solution: "for name in input().split():\n    if name.lower().endswith(\".py\"):\n        print(name)\n",
  starter: "names = input().split()\n",
  trials: [
    trial("Змішані", "гра.py фото.png ЗВІТ.PY нотатки.txt", "гра.py\nЗВІТ.PY", "`гра.py` і `ЗВІТ.PY` — програми. Назву виводь такою, як вона є.", [
      { output: "гра.py", why: "`ЗВІТ.PY` теж програма. Перевіряй назву малими літерами: `name.lower().endswith(\".py\")`." },
      { output: "гра.py\nзвіт.py", why: "Назву треба вивести такою, як вона є. `lower()` потрібен лише для перевірки." }
    ]),
    trial("Без програм", "a.txt b.png", "", "Програм немає, тож програма нічого не виводить.", []),
    trial("Схожа назва", "py.txt main.py", "main.py", "`py.txt` не закінчується на `.py`.", [])
  ],
  mustUse: ["lower", "endswith"],
  hints: ["`s.endswith(\".py\")` — `True`, якщо рядок закінчується на `.py`.", "Щоб `.PY` теж підійшло, перевіряй `name.lower().endswith(\".py\")`."],
  clue: "Програми архіву знайдено."
})

const findWord = program({
  id: "find-word",
  title: "Пошук у записі",
  story: [{ speaker: "captain", text: "Знайди, з якого місця в записі журналу починається потрібне слово." }],
  task: "Програма читає два рядки: запис журналу і слово. Виведи номер символу (від 0), з якого слово починається вперше, або `-1`, якщо слова немає.",
  solution: "s = input()\nword = input()\nprint(s.find(word))\n",
  starter: "s = input()\nword = input()\n",
  trials: [
    trial("Є слово", "сигнал з орбіти\nорбіти", "9", "`орбіти` починається з символу номер 9 (пробіли теж рахуються).", []),
    trial("На початку", "мрія на зв'язку\nмрія", "0", "Слово стоїть на самому початку: номер 0.", []),
    trial("Немає", "усе спокійно\nтривога", "-1", "Слова немає, тож `find` дає `-1`.", [])
  ],
  mustUse: ["find"],
  hints: ["`s.find(word)` дає номер першого входження або `-1`."],
  clue: "Потрібний запис журналу знайдено."
})

const commands = program({
  id: "chat-commands",
  title: "Команди в чаті",
  story: [{ speaker: "robot", text: "У чаті станції команди починаються зі скісної риски: `/старт`. Усе інше — звичайні повідомлення." }],
  task: "Програма читає рядок. Якщо він починається з `/`, виведи `Команда:` і назву команди без риски через пробіл. Інакше виведи `Повідомлення`.",
  solution: "s = input()\nif s.startswith(\"/\"):\n    print(\"Команда:\", s[1:])\nelse:\n    print(\"Повідомлення\")\n",
  starter: "s = input()\n",
  trials: [
    trial("Команда", "/старт", "Команда: старт", "Рядок починається з `/`, а назва без риски — `s[1:]`.", [
      { output: "Команда: /старт", why: "Назву виводь без риски: зріз `s[1:]` починається з другого символу." }
    ]),
    trial("Повідомлення", "привіт, Земле", "Повідомлення", "Риски на початку немає.", []),
    trial("Риска всередині", "так/ні", "Повідомлення", "Риска не на початку, тож це повідомлення.", [
      { output: "Команда: ак/ні", why: "Команда — лише коли `/` стоїть першим: `s.startswith(\"/\")`." }
    ])
  ],
  mustUse: ["startswith"],
  hints: ["`s.startswith(\"/\")` перевіряє початок рядка.", "Рядок без першого символу — зріз `s[1:]`."],
  clue: "Бот розрізняє команди й повідомлення."
})

export const dataLibrary: Mission = {
  id: "data-library",
  title: "Бібліотека даних",
  summary:
    "Архів станції повний чисел і записів: маси вантажів, сигнали антени, рекорди, коди й позивні. Тут ти навчишся списків, зрізів, сортування, методів рядків і модуля `math`.",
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
          story: [{ speaker: "robot", text: "Коли даних багато, їх зберігають у списку: одна змінна — багато значень." }],
          explain: [
            "Список пишуть у квадратних дужках: `[10, 20, 30]`. Порожній список — `[]`.",
            "`input().split()` ділить рядок на слова за пробілами й дає список рядків. `map(int, …)` перетворює кожен на число, а `list(…)` збирає їх у список.",
            "`nums.append(x)` додає `x` у кінець списку. `sum(nums)` — сума, `len(nums)` — кількість елементів.",
            "`for x in nums:` перебирає всі елементи списку по черзі."
          ],
          syntax: "nums = list(map(int, input().split()))\nnums.append(x)\nsum(nums)",
          notes: [
            { code: "\"1 2 3\".split()", text: "`['1', '2', '3']`" },
            { code: "list(map(int, [\"1\", \"2\"]))", text: "`[1, 2]`" },
            { code: "nums.append(4)", text: "Додати 4 в кінець" },
            { code: "sum([1, 2, 3])", text: "`6`" }
          ],
          teaches: ["list", ".split", "map", ".append", "sum"],
          example: "nums = list(map(int, \"5 8 2\".split()))\nnums.append(10)\nprint(nums)\nprint(\"Сума:\", sum(nums))\nprint(\"Скільки:\", len(nums))\n"
        },
        cargo,
        signals,
        averageMass,
        {
          kind: "lesson",
          id: "comprehension-lesson",
          title: "Список одним рядком",
          story: [{ speaker: "robot", text: "Список можна зібрати без `append`, одним рядком." }],
          explain: [
            "`[x * 2 for x in nums]` — новий список: кожен елемент `nums`, помножений на 2.",
            "Можна додати умову: `[x for x in nums if x > 0]` — лише додатні."
          ],
          syntax: "[вираз for x in список]",
          notes: [
            { code: "[x * 2 for x in [1, 2, 3]]", text: "`[2, 4, 6]`" },
            { code: "[x for x in [-1, 5, 0] if x > 0]", text: "`[5]`" }
          ],
          teaches: ["<comprehension>"],
          example: "nums = [3, -1, 4, -5]\nprint([x * 10 for x in nums])\nprint([x for x in nums if x > 0])\n"
        },
        squares,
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
          story: [{ speaker: "robot", text: "Python уміє швидко знайти в списку найбільше, найменше та потрібну частину." }],
          explain: [
            "`max(nums)` і `min(nums)` — найбільший і найменший елементи. `nums.index(x)` — номер першого `x`, рахуючи з 0.",
            "Зріз `nums[1:3]` — елементи з номерами 1 і 2 (останній номер не входить). `nums[:3]` — перші три, `nums[-2:]` — останні два.",
            "`nums.remove(x)` прибирає перший `x`, а `nums.pop()` прибирає й повертає останній елемент."
          ],
          syntax: "max(nums), min(nums)\nnums.index(x)\nnums[початок:кінець]",
          notes: [
            { code: "max([4, 9, 1])", text: "`9`" },
            { code: "[4, 9, 1].index(9)", text: "`1`" },
            { code: "[1, 2, 3, 4, 5][:3]", text: "`[1, 2, 3]`" },
            { code: "[1, 2, 3, 4, 5][-2:]", text: "`[4, 5]`" }
          ],
          teaches: ["max", "min", ".index", "<slice>", ".remove", ".pop"],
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
          story: [{ speaker: "robot", text: "Упорядкувати список — одна команда." }],
          explain: [
            "`sorted(nums)` дає новий список від меншого до більшого, а `sorted(nums, reverse=True)` — від більшого до меншого.",
            "`nums.sort()` упорядковує сам список, а `nums.reverse()` перевертає його.",
            "`True` означає «так», а `False` — «ні». `reverse=True` — «так, у зворотному порядку»."
          ],
          syntax: "sorted(nums)\nsorted(nums, reverse=True)\nnums.sort()",
          notes: [
            { code: "sorted([3, 1, 2])", text: "`[1, 2, 3]`" },
            { code: "sorted([3, 1, 2], reverse=True)", text: "`[3, 2, 1]`" }
          ],
          teaches: ["sorted", "reverse", ".sort", ".reverse", "True", "False"],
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
          story: [{ speaker: "robot", text: "Рядки теж мають свої команди-методи. Вони не змінюють рядок, а дають новий." }],
          explain: [
            "`s.strip()` прибирає пробіли на краях. `s.isdigit()` — `True`, якщо рядок складається лише з цифр.",
            "`s.count(\"о\")` рахує, скільки разів трапляється `о`. `s.find(\"ра\")` — номер, з якого `ра` починається (або -1).",
            "`s.replace(\"а\", \"*\")` замінює всі `а` на `*`. `s.startswith(\"ко\")` і `s.endswith(\"ос\")` перевіряють початок і кінець.",
            "`s.upper()` і `s.lower()` — великі й малі літери. `\"-\".join(words)` з'єднує список рядків дефісом."
          ],
          syntax: "s.strip()\ns.replace(що, на_що)\n\"-\".join(список)",
          notes: [
            { code: "\" 42 \".strip()", text: "`42`" },
            { code: "\"2580\".isdigit()", text: "`True`" },
            { code: "\"космос\".count(\"о\")", text: "`2`" },
            { code: "\"mir\".upper()", text: "`MIR`" },
            { code: "\"-\".join([\"a\", \"b\"])", text: "`a-b`" }
          ],
          teaches: [".strip", ".isdigit", ".count", ".find", ".replace", ".startswith", ".endswith", ".upper", ".lower", ".join"],
          example:
            "s = \"  космос  \".strip()\nprint(s.count(\"о\"), s.find(\"мос\"))\nprint(s.replace(\"о\", \"0\"))\nprint(s.startswith(\"ко\"), s.endswith(\"ос\"))\nprint(\"-\".join(\"star ship\".upper().split()))\nprint(\"київ\".upper(), \"ORBIT\".lower(), \"2580\".isdigit())\n"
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
          story: [{ speaker: "robot", text: "Модуль — набір готових команд. У модулі `math` — математика: корені, округлення, число π." }],
          explain: [
            "`import math` підключає модуль. Його команди пишемо з `math.` на початку.",
            "`math.sqrt(x)` — квадратний корінь. `math.hypot(a, b)` — гіпотенуза, тобто `math.sqrt(a * a + b * b)`. `math.pi` — число π ≈ 3.14159.",
            "`math.ceil(x)` округлює вгору, а `math.floor(x)` — вниз: `math.ceil(2.1)` — 3, `math.floor(2.9)` — 2."
          ],
          syntax: "import math\nmath.sqrt(x)\nmath.ceil(x), math.floor(x)",
          notes: [
            { code: "math.sqrt(25)", text: "`5.0`" },
            { code: "math.hypot(3, 4)", text: "`5.0`" },
            { code: "math.ceil(4.2)", text: "`5`" },
            { code: "math.floor(4.8)", text: "`4`" },
            { code: "math.pi", text: "`3.141592653589793`" }
          ],
          teaches: ["math", "sqrt", "hypot", "pi", "ceil", "floor"],
          example: "import math\n\nprint(math.sqrt(81), math.hypot(6, 8))\nprint(math.ceil(7 / 2), math.floor(7 / 2))\nprint(math.pi)\n"
        },
        distance,
        containers,
        dome
      ]
    }
  ],
  ending: [
    { speaker: "captain", text: "Архів станції в ідеальному порядку. Списки, рядки й модулі тобі підкорилися!" },
    { speaker: "robot", text: "Наступна місія — «Метеостанція»: словники й справжні дані з інтернету." }
  ]
}
