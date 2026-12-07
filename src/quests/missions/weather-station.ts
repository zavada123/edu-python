import type { WebData } from "../../engine/protocol.ts"
import type { ConsoleTrial, KnownMistake, Mission, ProgramStep } from "../types.ts"

/**
 * Mission «Метеостанція», after «Бібліотека даних»: dictionaries, then real data from the web with `get_json` of
 * the module `mriya` (the weather service Open-Meteo). The trials give saved answers of the service in its form
 * (`web`), so the checks need no network; on the page the student can run the same program with live data.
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

/** A trial of a program that reads the web: `web` has the answers for its addresses. */
const webTrial = (label: string, input: string, web: readonly WebData[], output: string, why: string): ConsoleTrial => ({
  _tag: "Console",
  label,
  input,
  web,
  output,
  why,
  mistakes: []
})

const program = (s: Omit<ProgramStep, "kind">): ProgramStep => ({ kind: "program", ...s })

/** One day of a forecast: the date, the highest and the lowest temperature. */
type Day = readonly [date: string, max: number, min: number]

/** The answer of Open-Meteo for a daily forecast, in its form (only the fields that the tasks read). */
const forecastBody = (days: readonly Day[]): string =>
  JSON.stringify({
    latitude: 50.4375,
    longitude: 30.5,
    timezone: "Europe/Kyiv",
    daily_units: { time: "iso8601", temperature_2m_max: "°C", temperature_2m_min: "°C" },
    daily: { time: days.map((d) => d[0]), temperature_2m_max: days.map((d) => d[1]), temperature_2m_min: days.map((d) => d[2]) }
  })

const body = (url: string, text: string): WebData => ({ _tag: "Body", url, body: text })

/** The forecast for Kyiv for 7 days: the address that the tasks of the forecast read. */
const KYIV_WEEK =
  "https://api.open-meteo.com/v1/forecast?latitude=50.45&longitude=30.52&daily=temperature_2m_max,temperature_2m_min&timezone=Europe/Kyiv&forecast_days=7"

const IMPORT = `from mriya import get_json\n\nURL = "${KYIV_WEEK}"\ndata = get_json(URL)\n`

const winterWeek: readonly Day[] = [
  ["2026-12-07", 1.2, -3.4],
  ["2026-12-08", 3.8, -0.6],
  ["2026-12-09", 5.1, 1.7],
  ["2026-12-10", 2.4, 0.3],
  ["2026-12-11", -1.5, -6.2],
  ["2026-12-12", -2.9, -8.1],
  ["2026-12-13", 0.6, -2.5]
]

const springWeek: readonly Day[] = [
  ["2027-04-05", 14.2, 6.3],
  ["2027-04-06", 17.9, 8.4],
  ["2027-04-07", 12.6, 4.1],
  ["2027-04-08", 9.8, 1.2],
  ["2027-04-09", 11.3, -0.8],
  ["2027-04-10", 15.4, 5.6],
  ["2027-04-11", 19.7, 9.9]
]

const warmWeek: readonly Day[] = [
  ["2027-07-12", 29.4, 18.2],
  ["2027-07-13", 31.6, 20.5],
  ["2027-07-14", 31.6, 19.8],
  ["2027-07-15", 27.1, 17.4],
  ["2027-07-16", 24.8, 15.9],
  ["2027-07-17", 26.3, 16.6],
  ["2027-07-18", 28.5, 17.1]
]

const SENSORS = 'sensors = {"температура": -3, "вологість": 81, "вітер": 6, "тиск": 1012}\n'

const sensor = program({
  id: "sensor",
  title: "Датчики",
  story: [
    { speaker: "client", text: "На даху школи поставили метеостанцію. Кожен датчик має назву й показ." },
    { speaker: "note", text: "Назви й покази зручно тримати у словнику: за назвою одразу знайдеш показ." }
  ],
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
})

const diary = program({
  id: "weather-diary",
  title: "Щоденник погоди",
  story: [
    { speaker: "note", text: "Учні метеогуртка щодня записують погоду одним словом: `сонце`, `дощ`, `сніг`… Порахуй, скільки днів було кожної погоди." },
    { speaker: "note", text: "Словник-лічильник: ключ — погода, значення — скільки разів вона трапилася." }
  ],
  task: "Напиши програму, яка отримує в одному рядку назви погоди за кілька днів, розділені пробілами. За допомогою `for` підрахуй, скільки разів трапляється кожне слово. Виведи кожне унікальне слово та кількість його появ через пробіл, по одному запису в рядку. Упорядкуй слова за допомогою `sorted()`.\nВхідні дані: `сонце дощ сонце`.\nОчікуваний результат:\n`дощ 1`\n`сонце 2`",
  solution: "counts = {}\nfor w in input().split():\n    counts[w] = counts.get(w, 0) + 1\nfor w in sorted(counts):\n    print(w, counts[w])\n",
  starter: "days = input().split()\ncounts = {}\n",
  trials: [
    trial("Тиждень", "сонце дощ сонце сніг сонце дощ хмари", "дощ 2\nсніг 1\nсонце 3\nхмари 1", "Сонце — 3 дні, дощ — 2, сніг і хмари — по одному. Слова за абеткою: дощ, сніг, сонце, хмари.", [
      { output: "сонце 3\nдощ 2\nсніг 1\nхмари 1", why: "Слова мають іти за абеткою. Перебирай ключі так: `for w in sorted(counts):`." }
    ]),
    trial("Приклад: три дні", "сонце дощ сонце", "дощ 1\nсонце 2", "Порахуй кожне слово та впорядкуй ключі через sorted().", []),
    trial("Лише дощ", "дощ дощ дощ", "дощ 3", "Одне слово тричі — один рядок: `дощ 3`.", [
      { output: "дощ 1\nдощ 1\nдощ 1", why: "Кожне слово має бути один раз. Спочатку порахуй усі слова у словнику, а потім виведи його." }
    ]),
    trial("Усе різне", "туман сонце град", "град 1\nсонце 1\nтуман 1", "Кожна погода трапилася один раз.", [])
  ],
  mustUse: ["for", "sorted"],
  hints: [
    "Використай словник лічильників: кожному виду погоди відповідає кількість його появ. Як врахувати слово, якого ще немає у словнику?",
    "У циклі `for w in days:` збільш лічильник: `counts[w] = counts.get(w, 0) + 1`.",
    "Після циклу виведи: `for w in sorted(counts):` і `print(w, counts[w])`."
  ],
  clue: "Щоденник погоди підраховано."
})

const RAIN = 'rain = {"понеділок": 4, "вівторок": 0, "середа": 12, "четвер": 3, "пʼятниця": 0}\n'

const SHIFTS = 'shifts = {"Тарас": 3, "Оксана": 5, "Марко": 2, "Дана": 4}\n'

const report = program({
  id: "shift-report",
  title: "Чергування на метеостанції",
  story: [{ speaker: "client", text: "Учні метеогуртка чергують біля метеостанції по черзі. Керівник гуртка хоче бачити, хто скільки разів чергував, за абеткою." }],
  task: "Допиши програму зі словником `shifts`, де ключі — імена людей, а значення — кількість чергувань. Додаткових вхідних даних немає. Використай `items()` та `sorted()`, щоб вивести кожне ім'я за абеткою разом із кількістю чергувань, у форматі `ім'я: число`.\nОчікуваний результат для початкового словника:\n`Дана: 4`\n`Марко: 2`\n`Оксана: 5`\n`Тарас: 3`",
  solution: SHIFTS + "for name, count in sorted(shifts.items()):\n    print(f\"{name}: {count}\")\n",
  starter: SHIFTS,
  trials: [
    trial("Звіт", "", "Дана: 4\nМарко: 2\nОксана: 5\nТарас: 3", "Імена за абеткою: Дана, Марко, Оксана, Тарас.", [
      { output: "Дана\nМарко\nОксана\nТарас", why: "Виведи й ім'я, і число: `f\"{name}: {count}\"`." }
    ])
  ],
  mustUse: ["items", "sorted"],
  hints: [
    "`shifts.items()` дає пари: ім'я і число. У циклі бери обидва: `for name, count in ...:`.",
    "Щоб за абеткою: `sorted(shifts.items())`.",
    "Рядок звіту: `print(f\"{name}: {count}\")`."
  ],
  clue: "Звіт про чергування готовий."
})

const rainWeek = program({
  id: "rain-week",
  title: "Опади за тиждень",
  story: [{ speaker: "note", text: "Дощомір записує міліметри опадів за кожен день у словник `rain`. Ключі — дні, значення — міліметри." }],
  task: "Допиши програму зі словником `rain`: ключі — дні тижня, значення — кількість опадів у міліметрах. Додаткових вхідних даних немає. Використай `values()` і `sum()` для підрахунку загальної кількості опадів. Виведи її в першому рядку, а в другому — кількість днів, коли значення дорівнювало 0.\nОчікуваний результат для початкового словника:\n`19`\n`2`",
  solution: RAIN + "print(sum(rain.values()))\ndry = 0\nfor mm in rain.values():\n    if mm == 0:\n        dry = dry + 1\nprint(dry)\n",
  starter: RAIN,
  trials: [
    trial("Робочий тиждень", "", "19\n2", "4 + 0 + 12 + 3 + 0 = 19 мм, а без дощу були вівторок і п'ятниця.", [
      { output: "19", why: "Потрібен ще другий рядок: скільки значень дорівнюють 0." }
    ])
  ],
  mustUse: ["values", "sum"],
  hints: ["`rain.values()` — лише значення словника. `sum(rain.values())` їх додає.", "Перебери значення в циклі й порахуй нулі."],
  clue: "Опади тижня підраховано."
})

const hottest = program({
  id: "hottest-day",
  title: "Найтепліший день",
  story: [
    { speaker: "client", text: "Справжній прогноз для Києва на тиждень. Який день буде найтеплішим?" },
    { speaker: "note", text: "У `data[\"daily\"]` два списки однакової довжини: дати `time` і найвищі температури `temperature_2m_max`. Номер у них спільний." }
  ],
  task: "Допиши програму, яка отримує прогноз погоди за адресою `URL` із початкового коду через `get_json()`. У `data[\"daily\"]` є два списки: `time` (дати) і `temperature_2m_max` (найвищі температури у °C). Елементи з однаковим індексом відповідають одному дню. За допомогою `max()` знайди найвищу температуру та виведи дату цього дня і температуру через пробіл. Якщо максимум повторюється, вибери першу дату.\nПриклад для збереженого прогнозу: `2026-12-09 5.1`. При звичайному запуску результат залежить від актуальних даних.",
  solution:
    IMPORT + "days = data[\"daily\"][\"time\"]\ntemps = data[\"daily\"][\"temperature_2m_max\"]\nbest = temps.index(max(temps))\nprint(days[best], temps[best])\n",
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
})

const average = program({
  id: "average-temp",
  title: "Середня температура",
  story: [{ speaker: "client", text: "Для шкільної стіннівки потрібна середня найвища температура тижня." }],
  task: "Допиши програму, яка отримує прогноз за адресою `URL` із початкового коду. У списку `data[\"daily\"][\"temperature_2m_max\"]` містяться найвищі температури кожного дня в °C. Використай `sum()` і `len()` для обчислення середнього арифметичного цих значень. Округли результат через `round()` до однієї цифри після крапки та виведи його.\nПриклад для збереженого прогнозу: `1.2`. При звичайному запуску число може відрізнятися.",
  solution: IMPORT + "temps = data[\"daily\"][\"temperature_2m_max\"]\nprint(round(sum(temps) / len(temps), 1))\n",
  starter: IMPORT + "temps = data[\"daily\"][\"temperature_2m_max\"]\n",
  trials: [
    webTrial("Тиждень у грудні", "", [body(KYIV_WEEK, forecastBody(winterWeek))], "1.2", "Сума семи температур — 8.7, поділити на 7 — це приблизно 1.24, тобто 1.2."),
    webTrial("Тиждень у квітні", "", [body(KYIV_WEEK, forecastBody(springWeek))], "14.4", "Сума — 100.9, поділити на 7 — приблизно 14.41, тобто 14.4."),
    webTrial("Спека в липні", "", [body(KYIV_WEEK, forecastBody(warmWeek))], "28.5", "Сума — 199.3, поділити на 7 — приблизно 28.47, тобто 28.5.")
  ],
  mustUse: ["sum", "len", "round"],
  hints: [
    "Середнє — це сума, поділена на кількість: `sum(temps) / len(temps)`.",
    "Одна цифра після крапки: `round(x, 1)`."
  ],
  clue: "Звіт про середню температуру відправлено."
})

const frost = program({
  id: "frost-days",
  title: "Заморозки",
  story: [
    { speaker: "note", text: "Шкільна теплиця боїться морозу. Найнижчі температури кожного дня — у списку `temperature_2m_min`." },
    { speaker: "client", text: "Скажи, в які дні буде нижче нуля, щоб ми встигли ввімкнути обігрів." }
  ],
  task: "Допиши програму, яка отримує прогноз за адресою `URL` із початкового коду. У `data[\"daily\"]` список `time` містить дати, а `temperature_2m_min` — найнижчі температури в °C за відповідні дні. За допомогою `for` і `if` виведи дати, коли температура менша за 0, у порядку прогнозу, кожну в окремому рядку. Останнім рядком виведи `Усього: ` і кількість таких днів. Якщо заморозків немає, виведи лише `Усього: 0`.\nПриклад для збереженого прогнозу:\n`2027-04-09`\n`Усього: 1`",
  solution:
    IMPORT +
    "days = data[\"daily\"][\"time\"]\nlows = data[\"daily\"][\"temperature_2m_min\"]\ncount = 0\nfor i in range(len(days)):\n    if lows[i] < 0:\n        print(days[i])\n        count = count + 1\nprint(\"Усього:\", count)\n",
  starter: IMPORT + "days = data[\"daily\"][\"time\"]\nlows = data[\"daily\"][\"temperature_2m_min\"]\n",
  trials: [
    webTrial(
      "Тиждень у грудні",
      "",
      [body(KYIV_WEEK, forecastBody(winterWeek))],
      "2026-12-07\n2026-12-08\n2026-12-11\n2026-12-12\n2026-12-13\nУсього: 5",
      "Нижче нуля буде в п'ять днів. 2026-12-09 (1.7) і 2026-12-10 (0.3) — без морозу."
    ),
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
})

const GEO = "https://geocoding-api.open-meteo.com/v1/search?count=1&language=uk&name="

const geoBody = (name: string, latitude: number, longitude: number): string =>
  JSON.stringify({ results: [{ id: 1, name, latitude, longitude, country: "Україна", timezone: "Europe/Kyiv" }], generationtime_ms: 0.5 })

const nowUrl = (latitude: number, longitude: number): string =>
  `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`

const nowBody = (temperature: number): string =>
  JSON.stringify({ current_units: { time: "iso8601", temperature_2m: "°C" }, current: { time: "2026-12-04T18:00", temperature_2m: temperature } })

/** The answers of the web for one city: where it is and what the temperature is now. */
const cityWeb = (name: string, latitude: number, longitude: number, temperature: number): readonly WebData[] => [
  body(GEO + name, geoBody(name, latitude, longitude)),
  body(nowUrl(latitude, longitude), nowBody(temperature))
]

const CITY_START = `from mriya import get_json\n\nname = input()\nplace = get_json("${GEO}" + name)\n`

const anyCity = program({
  id: "city-weather",
  title: "Погода в будь-якому місті",
  story: [
    { speaker: "client", text: "Учасники гуртка мають друзів у різних містах. Вони хочуть знати, яка там зараз температура." },
    { speaker: "note", text: "Спершу програма питає сервіс місць, де місто: його широту `latitude` і довготу `longitude`. Потім питає погоду в цій точці." }
  ],
  task: "Допиши програму, яка отримує назву міста в одному рядку. За допомогою `get_json()` отримай дані про місце з адреси, заданої в початковому коді. Використай `if`: якщо ключа `results` немає, виведи `Такого міста не знайдено`. Інакше візьми перший запис списку `results` і його поля `name`, `latitude`, `longitude`. Підстав широту й довготу в адресу `https://api.open-meteo.com/v1/forecast?latitude=…&longitude=…&current=temperature_2m`. Отримай прогноз через `get_json()` та прочитай `current` → `temperature_2m`. Виведи назву міста, двокрапку, пробіл, температуру й одиницю `°C`.\nВхідні дані: `Львів`.\nПриклад результату для збережених даних: `Львів: 2.5 °C`. При звичайному запуску температура може відрізнятися.",
  solution:
    CITY_START +
    "if \"results\" in place:\n    city = place[\"results\"][0]\n    url = f\"https://api.open-meteo.com/v1/forecast?latitude={city['latitude']}&longitude={city['longitude']}&current=temperature_2m\"\n    now = get_json(url)\n    print(f\"{city['name']}: {now['current']['temperature_2m']} °C\")\nelse:\n    print(\"Такого міста не знайдено\")\n",
  starter: CITY_START + "print(place)\n",
  trials: [
    webTrial("Львів", "Львів", cityWeb("Львів", 49.83826, 24.02324, 2.5), "Львів: 2.5 °C", "Львів має широту 49.83826 і довготу 24.02324, а температура там 2.5 °C."),
    webTrial("Одеса", "Одеса", cityWeb("Одеса", 46.47747, 30.73262, 7.1), "Одеса: 7.1 °C", "В Одесі зараз 7.1 °C."),
    webTrial(
      "Немає міста",
      "Мрієград",
      [body(GEO + "Мрієград", JSON.stringify({ generationtime_ms: 0.4 }))],
      "Такого міста не знайдено",
      "Коли міста немає, у відповіді немає ключа `results`. Перевір це: `if \"results\" in place:`."
    )
  ],
  mustUse: ["get_json", "if"],
  hints: [
    "Перше місто зі списку: `city = place[\"results\"][0]`. Його широта — `city[\"latitude\"]`, довгота — `city[\"longitude\"]`.",
    "Адресу погоди склади з f-рядка: `f\"https://api.open-meteo.com/v1/forecast?latitude={city['latitude']}&longitude={city['longitude']}&current=temperature_2m\"`.",
    "Температура зараз — `now[\"current\"][\"temperature_2m\"]`. А якщо `\"results\" in place` — `False`, виведи `Такого міста не знайдено`."
  ],
  clue: "Метеостанція знає погоду в будь-якому місті."
})

export const weatherStation: Mission = {
  id: "weather-station",
  title: "Метеостанція",
  summary:
    "Замовлення шкільного метеогуртка: датчики, щоденник погоди і справжній прогноз Open-Meteo — найтепліший день, середня температура, заморозки й погода в будь-якому місті. Теми: словники, дані з інтернету.",
  file: "погода.py",
  chapters: [
    {
      id: "dictionaries",
      fits: ["9-9", "9-10"],
      title: "Словники",
      topics: "словник, ключ і значення, in, get, items",
      steps: [
        {
          kind: "lesson",
          id: "dict-lesson",
          title: "Словник",
          story: [{ speaker: "note", text: "У списку елемент шукають за номером. А в словнику — за назвою, як слово в словнику." }],
          explain: [
            "Словник пишемо у фігурних дужках: `{\"вітер\": 6, \"тиск\": 1012}`. Ліворуч від двокрапки — ключ, праворуч — значення.",
            "`d[\"вітер\"]` дає значення ключа. `d[\"сніг\"] = 0` додає новий ключ або змінює старий. Ключа, якого немає, `d[…]` не дасть: буде помилка `KeyError`.",
            "`\"вітер\" in d` — `True`, якщо такий ключ є. `d.get(\"сніг\", 0)` дає значення ключа або 0, якщо ключа немає.",
            "`d.keys()` — ключі, `d.values()` — значення, `d.items()` — пари ключ і значення. У сучасному Python словник зберігає порядок додавання ключів. Якщо потрібен відсортований порядок, використовуй `sorted(d)`."
          ],
          syntax: "d = {ключ: значення, ...}\nd[ключ]\nd[ключ] = значення\nключ in d",
          notes: [
            { code: "{\"a\": 1, \"b\": 2}[\"b\"]", text: "`2`" },
            { code: "\"a\" in {\"a\": 1}", text: "`True`" },
            { code: "{\"a\": 1}.get(\"z\", 0)", text: "`0`" },
            { code: "len({\"a\": 1, \"b\": 2})", text: "`2`" },
            { code: "sorted({\"b\": 2, \"a\": 1})", text: "`['a', 'b']`" }
          ],
          teaches: ["<dict>", ".keys", ".values", ".items"],
          example:
            "station = {\"місто\": \"Київ\", \"температура\": -3, \"вітер\": 6}\nprint(station[\"місто\"])\nstation[\"вологість\"] = 81\nprint(len(station), \"вітер\" in station, \"сніг\" in station)\nprint(station.get(\"сніг\", 0))\nfor key, value in station.items():\n    print(key, value)\nprint(sorted(station.keys()))\n"
        },
        sensor,
        report,
        diary,
        rainWeek
      ]
    },
    {
      id: "web-data",
      fits: ["9-13"],
      title: "Дані з інтернету",
      topics: "mriya.get_json, JSON, прогноз погоди Open-Meteo",
      steps: [
        {
          kind: "lesson",
          id: "web-data-lesson",
          title: "Дані з інтернету",
          story: [
            { speaker: "client", text: "Справжні метеостанції по всьому світу щогодини надсилають дані. Їх можна взяти й у нашу програму." },
            { speaker: "note", text: "Відкриті сервіси дають дані у форматі JSON. Для Python це звичайні словники та списки." }
          ],
          explain: [
            "`from mriya import get_json` підключає команду `get_json(адреса)` модуля `mriya`. Вона бере дані з адреси й дає їх як словники та списки.",
            "У цьому тренажері функція get_json дозволяє отримувати дані лише з відкритих сервісів погоди Open-Meteo: `api.open-meteo.com` (прогноз) і `geocoding-api.open-meteo.com` (місця). Адреса починається з `https://`.",
            "Що саме дати, пишемо в адресі після `?`: `latitude` і `longitude` — широта й довгота місця, `daily=temperature_2m_max` — найвища температура кожного дня. Частини адреси розділяє `&`.",
            "Відповідь прогнозу — словник. У `data[\"daily\"]` — списки однакової довжини: дати `time` і температури. Дані одного дня мають однаковий індекс в обох списках.",
            "Якщо сервіс не відповів, `get_json` дає помилку `OSError` з поясненням. У завданнях перевірка дає програмі збережені відповіді сервісу, а кнопка «Запустити» бере справжні дані."
          ],
          syntax: "from mriya import get_json\ndata = get_json(\"https://api.open-meteo.com/v1/forecast?...\")\ndata[\"daily\"][\"time\"]",
          notes: [
            { code: "get_json(адреса)", text: "дані з адреси: словники й списки" },
            { code: "data[\"daily\"][\"time\"]", text: "список дат прогнозу" },
            { code: "data[\"daily\"][\"temperature_2m_max\"][0]", text: "найвища температура першого дня" }
          ],
          teaches: ["mriya", "get_json"],
          example:
            "from mriya import get_json\n\nurl = \"https://api.open-meteo.com/v1/forecast?latitude=50.45&longitude=30.52&daily=temperature_2m_max&timezone=Europe/Kyiv\"\ndata = get_json(url)\ndays = data[\"daily\"][\"time\"]\ntemps = data[\"daily\"][\"temperature_2m_max\"]\nfor i in range(len(days)):\n    print(days[i], temps[i])\n"
        },
        hottest,
        average,
        frost,
        anyCity
      ]
    }
  ],
  ending: [
    { speaker: "client", text: "Метеостанція працює: прогноз, середні температури, заморозки й погода в будь-якому місті." },
    { speaker: "note", text: "Ти вмієш брати справжні дані з інтернету. Спробуй інші дані Open-Meteo: вітер, опади чи схід сонця." }
  ]
}
