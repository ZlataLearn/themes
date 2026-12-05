<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Что появилось по годам](#что-появилось-по-годам)
- [База ES2020](#база-es2020)
- [ES2021 — строки, значения по умолчанию и промисы](#es2021--строки-значения-по-умолчанию-и-промисы)
  - [Замена строк и условные присваивания](#замена-строк-и-условные-присваивания)
  - [Первый успешный ответ](#первый-успешный-ответ)
- [ES2022 — свойства, классы и ошибки](#es2022--свойства-классы-и-ошибки)
  - [Проверка собственных свойств и индексация](#проверка-собственных-свойств-и-индексация)
  - [Поля класса и приватное состояние](#поля-класса-и-приватное-состояние)
  - [Добавление контекста к ошибке](#добавление-контекста-к-ошибке)
- [ES2023 — поиск с конца и массивы без мутации](#es2023--поиск-с-конца-и-массивы-без-мутации)
- [ES2024 — группировка и управление промисами](#es2024--группировка-и-управление-промисами)
  - [Объект или Map для группировки](#объект-или-map-для-группировки)
  - [Завершение промиса из колбэка](#завершение-промиса-из-колбэка)
- [ES2025 — итераторы, наборы и шаблоны поиска](#es2025--итераторы-наборы-и-шаблоны-поиска)
  - [Ленивый обход](#ленивый-обход)
  - [Операции над Set](#операции-над-set)
  - [Буквальный текст внутри RegExp и Promise.try](#буквальный-текст-внутри-regexp-и-promisetry)
- [ES2026 — асинхронные коллекции и точность](#es2026--асинхронные-коллекции-и-точность)
  - [Собрать поток или соединить источники](#собрать-поток-или-соединить-источники)
  - [Получить или создать значение в Map](#получить-или-создать-значение-в-map)
  - [Точность чисел, ошибки и двоичные данные](#точность-чисел-ошибки-и-двоичные-данные)
- [Map, Set и слабые коллекции](#map-set-и-слабые-коллекции)
- [ES-модули](#es-модули)
- [Как обновить проект с ES2020](#как-обновить-проект-с-es2020)

<!-- END contents -->

# JavaScript после ES2020

Если ты последний раз активно писал на JavaScript в 2020–2021 годах, этот конспект поможет восстановить знакомую базу и пройти по изменениям до ES2026. Примеры показывают, где новый API убирает ручной код и какие детали нужно учесть при замене. Примеры с верхнеуровневым `await` в Node.js запускай из файлов `.mjs` в версии, где доступны используемые API.

## Что появилось по годам

Это даты редакций ECMA-262. Браузеры и Node.js внедряют возможности по отдельности, поэтому номер редакции и минимальную версию среды проверяй раздельно. [Архив редакций ECMA-262](https://ecma-international.org/publications-and-standards/standards/ecma-262/) · [История дополнений TC39](https://github.com/tc39/proposals/blob/main/finished-proposals.md)

| Редакция | Дата | Что меняется в повседневном коде |
| --- | --- | --- |
| [ES2020](#база-es2020) | июнь 2020 | База: `?.`, `??`, BigInt, `Promise.allSettled` и динамический `import()` |
| [ES2021](#es2021--строки-значения-по-умолчанию-и-промисы) | июнь 2021 | Замена всех вхождений, условные присваивания, первый успешный промис |
| [ES2022](#es2022--свойства-классы-и-ошибки) | июнь 2022 | Проверка собственного свойства, отрицательные индексы, приватные поля, причина ошибки и `await` в модуле |
| [ES2023](#es2023--поиск-с-конца-и-массивы-без-мутации) | июнь 2023 | Поиск с конца и методы, возвращающие новый массив |
| [ES2024](#es2024--группировка-и-управление-промисами) | июнь 2024 | Группировка данных в объект или `Map`, `Promise.withResolvers` |
| [ES2025](#es2025--итераторы-наборы-и-шаблоны-поиска) | июнь 2025 | Ленивые итераторы, операции над `Set`, экранирование для RegExp, `Promise.try` и JSON-модули |
| [ES2026](#es2026--асинхронные-коллекции-и-точность) | июнь 2026 | `Array.fromAsync`, `Iterator.concat`, получение или вставка в `Map`, точнее суммирование и чтение чисел из исходного JSON |

## База ES2020

К ES2020 уже были `let` и `const`, стрелочные функции, деструктуризация, `Map` и `Set`, промисы, `async`/`await` и ES-модули. В самой редакции ES2020 появились, среди прочего, `?.`, `??`, BigInt, `Promise.allSettled` и динамический `import()`. [ECMAScript 2020](https://tc39.es/ecma262/2020/)

```js
const settings = { player: { volume: 0 } };

console.log(settings.player?.volume ?? 50); // 0
console.log(settings.player?.volume || 50); // 50
console.log(settings.notifications?.sound ?? 'default'); // 'default'
```

`?.` останавливает цепочку на `null` или `undefined`. `??` подставляет значение по умолчанию в этих же двух случаях. Это важно, когда `0`, `false` или пустая строка имеют смысл. `const` запрещает перепривязку переменной, поэтому свойства самого объекта всё ещё можно менять.

## ES2021 — строки, значения по умолчанию и промисы

### Замена строк и условные присваивания

```js
const text = 'v1.2 → v1.2';

console.log(text.replace(/v1\.2/g, 'v1.3')); // v1.3 → v1.3
console.log(text.replaceAll('v1.2', 'v1.3')); // v1.3 → v1.3

const options = { retries: 0 };
options.retries ??= 3;
options.timeoutMs ??= 1000;

console.log(options); // { retries: 0, timeoutMs: 1000 }
```

При строковом первом аргументе `replaceAll` ищет буквальную подстроку. Если передаёшь регулярное выражение, добавь флаг `g`. Правую часть `??=` JavaScript вычисляет только при `null` или `undefined`, `||=` — при ложном значении, `&&=` — при истинном.

### Первый успешный ответ

```js
const sources = [
  Promise.reject(new Error('Кэш пуст')),
  Promise.resolve('Заметка с сервера'),
];

console.log(await Promise.any(sources)); // Заметка с сервера

try {
  await Promise.any([Promise.reject(new Error('Источник недоступен'))]);
} catch (error) {
  console.log(error instanceof AggregateError); // true
  console.log(error.errors.map(cause => cause.message)); // ['Источник недоступен']
}
```

`Promise.any` подходит для нескольких источников взаимозаменяемого результата. Он ждёт первого успешного ответа, а при отказе всех источников возвращает отклонённый промис с `AggregateError`. `Promise.race` завершится первым результатом любого вида. `Promise.all` ждёт успеха всех операций и отклоняется при первой ошибке. `Promise.allSettled` даёт все исходы, включая ошибки. Уже запущенные операции продолжаются, пока их явно не отменит сам источник. [ECMAScript 2021](https://tc39.es/ecma262/2021/)

## ES2022 — свойства, классы и ошибки

### Проверка собственных свойств и индексация

```js
const defaults = { theme: 'light' };
const preferences = Object.assign(Object.create(defaults), { volume: 0 });

console.log('theme' in preferences); // true
console.log(Object.prototype.hasOwnProperty.call(preferences, 'theme')); // false
console.log(Object.hasOwn(preferences, 'theme')); // false
console.log(Object.hasOwn(preferences, 'volume')); // true

const steps = ['черновик', 'проверка', 'готово'];
console.log(steps[steps.length - 1]); // готово
console.log(steps.at(-1)); // готово
console.log(steps.at(-4)); // undefined
```

`in` подходит, когда допустимы и унаследованные свойства. `Object.hasOwn` проверяет собственное свойство даже у объекта без прототипа или со своим свойством `hasOwnProperty`. `at(-1)` работает у массивов, строк и типизированных массивов. В строке индексация считает кодовые единицы UTF‑16.

### Поля класса и приватное состояние

```js
class Stopwatch {
  label = 'Таймер';
  #seconds = 0;

  tick() {
    this.#seconds += 1;
    return this.#seconds;
  }

  get seconds() {
    return this.#seconds;
  }
}

const timer = new Stopwatch();
console.log(timer.tick(), timer.seconds); // 1 1
```

Раньше публичные поля экземпляра часто задавали через `this.label = …` в конструкторе. Инициализаторы полей выполняются для каждого экземпляра. Снаружи класса доступ к `timer.#seconds` является синтаксической ошибкой. Запись `_seconds` была соглашением об имени. Приватность `#seconds` проверяет сам язык. Публичные поля объявляются как собственные свойства, поэтому при переходе с присваивания в конструкторе нужно учитывать унаследованные setter-методы.

### Добавление контекста к ошибке

```js
function parseSettings(text) {
  try {
    return JSON.parse(text);
  } catch (cause) {
    throw new Error('Некорректный файл настроек', { cause });
  }
}

try {
  parseSettings('{');
} catch (error) {
  console.log(error.message); // Некорректный файл настроек
  console.log(error.cause instanceof SyntaxError); // true
}
```

Свойство `cause` позволяет сообщить, какая операция сорвалась, и сохранить исходную ошибку для диагностики. В ES2022 также стандартизовали верхнеуровневый `await`. Пример загрузки зависимостей есть в разделе [ES-модули](#es-модули). [ECMAScript 2022](https://tc39.es/ecma262/2022/)

## ES2023 — поиск с конца и массивы без мутации

Методы `sort`, `reverse` и `splice` меняют исходный массив. Если он хранится в состоянии или передаётся между частями приложения, создай новый массив. В ES2020 для сортировки часто писали `[...items].sort(compare)`. В ES2023 есть `items.toSorted(compare)` с тем же намерением.

```js
const priorities = [10, 2, 1];

console.log([...priorities].sort((a, b) => a - b)); // [1, 2, 10]
console.log(priorities.toSorted((a, b) => a - b)); // [1, 2, 10]
console.log(priorities.toReversed()); // [1, 2, 10]
console.log(priorities.toSpliced(1, 1, 5, 6)); // [10, 5, 6, 1]
console.log(priorities.with(-1, 99)); // [10, 2, 99]
console.log(priorities); // [10, 2, 1]
```

Для сортировки чисел передавай компаратор. `with` заменяет один элемент и бросает `RangeError` при индексе за границами. Все эти копии поверхностные: объекты внутри массива сохраняют прежние ссылки. Чтобы изменить свойство элемента, создай и новый объект, например `rows.with(index, { ...rows[index], done: true })`.

```js
const history = [
  { id: 1, status: 'failed' },
  { id: 2, status: 'ok' },
  { id: 3, status: 'failed' },
];

console.log(history.findLast(entry => entry.status === 'ok')?.id); // 2
console.log(history.findLastIndex(entry => entry.status === 'failed')); // 2
console.log(history.findLastIndex(entry => entry.status === 'pending')); // -1
```

`findLast` идёт с конца и останавливается на первом совпадении. `findLastIndex` возвращает индекс в исходном массиве. Используй их, чтобы найти последнее событие в журнале без разворота массива. [ECMAScript 2023](https://tc39.es/ecma262/2023/) · [Методы массивов](array_useful_methods.md)

## ES2024 — группировка и управление промисами

### Объект или Map для группировки

```js
const work = { name: 'Работа' };
const home = { name: 'Работа' };
const tasks = [
  { title: 'Отчёт', status: 'open', project: work },
  { title: 'Счёт', status: 'done', project: home },
  { title: 'План', status: 'open', project: work },
];

const byStatus = Object.groupBy(tasks, task => task.status);
console.log(byStatus.open.map(task => task.title)); // ['Отчёт', 'План']

const byProject = Map.groupBy(tasks, task => task.project);
console.log(byProject.size); // 2
console.log(byProject.get(home).map(task => task.title)); // ['Счёт']
```

Вместо ручного накопления групп в `reduce` передай функцию, возвращающую ключ. `Object.groupBy` создаёт объект без прототипа, его ключи — строки или символы. Группа без элементов отсутствует, поэтому для списка по требованию удобно `byStatus[status] ?? []`. `Map.groupBy` сохраняет исходные значения ключей, включая ссылки на объекты. Элементы внутри каждой группы идут в порядке обхода входных данных.

### Завершение промиса из колбэка

```js
function once(target, type) {
  const { promise, resolve } = Promise.withResolvers();
  target.addEventListener(type, resolve, { once: true });
  return promise;
}

const target = new EventTarget();
const ready = once(target, 'ready');
target.dispatchEvent(new Event('ready'));
console.log((await ready).type); // ready
```

`Promise.withResolvers()` возвращает `{ promise, resolve, reject }` без ручного сохранения функций из конструктора `new Promise`. Это удобно, когда создание промиса и его завершение находятся в разных частях адаптера. На каждую отдельную операцию создавай свой комплект функций. Если событие может так и не прийти, предусмотренная приложением отмена должна снять подписку и завершить ожидание. [ECMAScript 2024](https://tc39.es/ecma262/2024/)

## ES2025 — итераторы, наборы и шаблоны поиска

### Ленивый обход

Если из длинного источника нужны первые три совпадения, цепочка массивов `filter(...).map(...).slice(0, 3)` сначала обрабатывает все элементы. Итератор выполняет шаги по мере чтения и останавливается после трёх совпадений.

```js
function* entries() {
  for (let id = 1; id <= 1000; id++) {
    yield { id, ready: id % 2 === 0 };
  }
}

const selected = Iterator.from(entries())
  .filter(entry => entry.ready)
  .map(entry => entry.id)
  .take(3);

console.log(selected.toArray()); // [2, 4, 6]
console.log(selected.toArray()); // []
```

Итератор расходуется при обходе. Чтобы пройти цепочку заново, создай новый итератор. `toArray` завершает ленивую цепочку и собирает массив. Для бесконечного источника сначала задай ограничение, например `take(3)`. В ES2025 стандартизованы методы синхронных итераторов. Для асинхронных потоков пригодится `Array.fromAsync` из ES2026.

### Операции над Set

```js
const requested = new Set(['tea', 'coffee']);
const available = new Set(['coffee', 'bread']);

console.log([...requested.intersection(available)]); // ['coffee']
console.log([...requested.difference(available)]); // ['tea']
console.log([...requested.union(available)]); // ['tea', 'coffee', 'bread']
console.log(requested.isSubsetOf(available)); // false
```

`intersection` возвращает общие элементы, `difference` — значения первого набора, которых нет во втором. `union` объединяет наборы, а `symmetricDifference` собирает элементы, встречающиеся ровно в одном из них. Эти операции возвращают новые наборы. Для проверок есть `isSubsetOf`, `isSupersetOf` и `isDisjointFrom`. Порядок пересечения зависит от того, какой набор обходится: для бизнес-сортировки задай порядок отдельно.

### Буквальный текст внутри RegExp и Promise.try

```js
const version = 'v1.2';
const pattern = new RegExp(`^${RegExp.escape(version)}$`);

console.log(pattern.test('v1.2')); // true
console.log(pattern.test('v1x2')); // false
```

`RegExp.escape` экранирует пользовательскую строку, когда она становится буквальным фрагментом регулярного выражения. Если тебе нужен простой поиск подстроки без шаблона, подойдёт `text.includes(query)`.

```js
const readJson = text => Promise.try(() => JSON.parse(text));

console.log(await readJson('{"ready":true}')); // { ready: true }
console.log(await readJson('{').catch(error => error.name)); // SyntaxError
```

`Promise.try` сразу вызовет функцию и сведёт обычное возвращаемое значение, промис и синхронное исключение к одному интерфейсу. `Promise.resolve(fn())` принимает уже вычисленный результат, поэтому исключение при вызове `fn()` выйдет наружу до включения промиса. ES2025 также добавил JSON-модули и атрибуты импорта. Пример есть в разделе [ES-модули](#es-модули). [ECMAScript 2025](https://tc39.es/ecma262/2025/)

## ES2026 — асинхронные коллекции и точность

### Собрать поток или соединить источники

```js
async function* pages() {
  yield [{ id: 1 }, { id: 2 }];
  yield [{ id: 3 }];
}

const fromLoop = [];
for await (const page of pages()) {
  fromLoop.push(page.map(record => record.id));
}

const fromMethod = await Array.fromAsync(pages(), page => page.map(record => record.id));

console.log(fromLoop); // [[1, 2], [3]]
console.log(fromMethod); // [[1, 2], [3]]
console.log(Iterator.concat([1, 2], new Set([3, 4])).take(3).toArray()); // [1, 2, 3]
```

`Array.fromAsync` читает элементы последовательно и ждёт результат функции преобразования, если она возвращает промис. Он собирает всё в память, поэтому для обработки большого потока по частям оставь `for await...of`. Если задачи независимы и их можно ждать одновременно, `Promise.all` подходит для уже запущенных промисов или массива вызовов. `Iterator.concat` последовательно и лениво читает несколько синхронных источников.

### Получить или создать значение в Map

```js
const byProject = new Map();

for (const [project, title] of [['work', 'Отчёт'], ['work', 'План']]) {
  byProject.getOrInsertComputed(project, () => []).push(title);
}

byProject.set('unknown', undefined);
console.log(byProject.get('work')); // ['Отчёт', 'План']
console.log(byProject.getOrInsert('unknown', [])); // undefined
console.log(byProject.getOrInsert('home', [])); // []
```

Раньше для такого накопления проверяли `map.has(key)`, при необходимости вызывали `map.set(key, [])` и затем брали значение через `map.get(key)`. `getOrInsert` принимает готовое значение. `getOrInsertComputed` вызывает функцию только при отсутствующем ключе. Ключ с записанным `undefined` уже присутствует, поэтому значение по умолчанию в этом случае не вставляется. Эти методы есть и у `WeakMap`.

### Точность чисел, ошибки и двоичные данные

```js
const samples = [1e16, 1, -1e16];
console.log(samples.reduce((sum, value) => sum + value, 0)); // 0
console.log(Math.sumPrecise(samples)); // 1

const record = JSON.parse('{"id":9007199254740993}', (key, value, context) =>
  key === 'id' ? BigInt(context.source) : value
);

console.log(record.id === 9007199254740993n); // true
```

`Math.sumPrecise` избегает потерь от округления промежуточных сумм. Результат всё равно имеет тип `Number`. Денежные суммы с точностью до цента по-прежнему удобно хранить в целых минимальных единицах. При чтении JSON `context.source` в reviver даёт исходный текст примитивного значения. В примере он позволяет восстановить целый ID, даже если обычный `JSON.parse` уже округлил его до ближайшего представимого `Number`. Этот приём предполагает, что по формату поля `id` приходит целое число.

```js
console.log(Error.isError(new TypeError('Неверные данные'))); // true
console.log(Error.isError({ name: 'Error', message: 'Не экземпляр ошибки' })); // false

const bytes = Uint8Array.fromBase64('SGk=');
console.log([...bytes]); // [72, 105]
console.log(bytes.toHex()); // '4869'
```

`Error.isError` распознаёт настоящую ошибку и из другой среды выполнения JavaScript, например из `iframe`, где `instanceof Error` с конструктором родительской страницы может вернуть `false`. Методы `Uint8Array.fromBase64`, `fromHex`, `toBase64` и `toHex` работают с байтами напрямую. Для преобразования байтов в текст UTF-8 пригодится `TextDecoder`. [ECMAScript 2026](https://262.ecma-international.org/17.0/) · [`JSON.parse` в MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)

## Map, Set и слабые коллекции

`Map` хранит пары ключ–значение. Ключом может служить объект или любое другое значение. Два объекта с одинаковыми полями считаются разными ключами, если это разные ссылки. `Set` хранит уникальные значения по тем же правилам сравнения SameValueZero: `NaN` совпадает с `NaN`, а `+0` и `-0` считаются равными.

```js
const task = { id: 42 };
const labels = new Map([[task, 'в работе']]);

console.log(labels.get(task)); // в работе
console.log(labels.get({ id: 42 })); // undefined
console.log(new Set([NaN, NaN, 0, -0]).size); // 2

const metadata = new WeakMap();
metadata.set(task, { seen: true });
console.log(metadata.get(task).seen); // true
```

`WeakMap` удобен для метаданных объекта, `WeakSet` — для отметки вида «этот объект уже обработан». Слабая коллекция сама не удерживает объект от сборки мусора. Ключами `WeakMap` и значениями `WeakSet` могут служить объекты и незарегистрированные символы. У слабых коллекций нет перебора и `size`, поэтому для списка, который нужно отображать или сортировать, используй обычную коллекцию. [ECMAScript 2023](https://tc39.es/ecma262/2023/) · [Итераторы](iterators.md)

## ES-модули

Статические `import` и `export` описывают граф модулей. `import()` возвращает промис с объектом экспортов и подходит для загрузки по требованию. Верхнеуровневый `await` из ES2022 позволяет приостановить выполнение импортирующего модуля до готовности его зависимости. Соседние зависимости в графе могут вычисляться параллельно, поэтому порядок строк со статическими импортами сам по себе не задаёт последовательную загрузку.

ES2025 стандартизовал импорт JSON с атрибутом `with { type: 'json' }`. Этот пример запускается как `node main.mjs`, если рядом лежат все три файла.

```json
{"title":"Заметки"}
```

```js
// format-title.mjs
export function formatTitle(title) {
  return title.toUpperCase();
}
```

```js
// main.mjs
import settings from './settings.json' with { type: 'json' };

const { formatTitle } = await import('./format-title.mjs');
console.log(formatTitle(settings.title)); // ЗАМЕТКИ
```

Сохрани JSON из примера как `settings.json`. В Node.js `.mjs` явно выбирает ES-модуль, `.cjs` — CommonJS, а для обычного `.js` лучше явно задать подходящий `type` в `package.json`. Для относительных импортов в Node ESM указывай расширение. В браузере точку входа подключают как `<script type="module">`, а JSON должен отдаваться с подходящим MIME-типом. [Модули в Node.js](https://nodejs.org/api/esm.html) · [Модули в браузере](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)

Если приложению нужен полифил до старта, сначала дождись его загрузки, затем динамически импортируй приложение. Здесь `./polyfills/regexp-escape.mjs` — подготовленный проектом модуль, который устанавливает `RegExp.escape`. Обычная асинхронная функция подходит и для сред с `import()`, где верхнеуровневый `await` ещё недоступен.

```js
async function start() {
  if (typeof RegExp.escape !== 'function') {
    await import('./polyfills/regexp-escape.mjs');
  }

  const { run } = await import('./app.mjs');
  run();
}

start().catch(console.error);
```

Верхнеуровневая загрузка нужна только там, где зависимые модули без данных или API работать не могут. Если запрос нужен экрану по действию пользователя, оставь его в функции. Так импорт модуля сам по себе не задержит запуск приложения. [Верхнеуровневый `await` и граф модулей](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await#top_level_await)

## Как обновить проект с ES2020

1. **Зафиксируй минимальные среды.** Проверь браузеры продукта, версию Node.js на сервере и версию в CI. Для каждого нового API смотри таблицу совместимости. Тест в свежей версии движка подтверждает поведение примера в этой версии.
2. **Проверь, что делает сборщик.** Преобразование синтаксиса и поддержка встроенных API — разные настройки. Сборщик может переписать `?.` или поля класса, а для `toSorted`, `Object.groupBy` и `RegExp.escape` в старых средах потребуется полифил или локальная реализация.
3. **Меняй код с учётом семантики.** Проверь тесты на нули и пустые строки при замене `||` на `??`. Перед заменой `sort` на `toSorted` проверь участки, которые ждут изменения исходного массива. При переходе на `Object.groupBy` проверь, как читаются пустые группы, а при переходе на `Map.groupBy` — какие значения используются как ключи.
4. **Проверь сборку и рантайм вместе.** Прогони тесты в наиболее старых поддерживаемых версиях. Для модулей отдельно проверь точку входа, загрузку JSON и поведение при ошибке асинхронной инициализации.

Например, для сортировки плотного списка в нескольких средах можно оставить простой запасной путь:

```js
function sortPriorities(values) {
  const compare = (left, right) => left - right;

  if (typeof values.toSorted === 'function') {
    return values.toSorted(compare);
  }

  return [...values].sort(compare);
}

console.log(sortPriorities([10, 2, 1])); // [1, 2, 10]
```

Поддержка в движке может опережать публикацию редакции. Например, `Temporal` уже появился в некоторых средах, но TC39 указывает для него ожидаемую публикацию в ES2027. Для календарной даты без времени можно выбрать `Temporal.PlainDate` и проверять поддержку в целевых средах. Если проекту достаточно хранить и передавать дату без вычислений, подойдёт строка `YYYY-MM-DD`. [Статус Temporal в TC39](https://github.com/tc39/proposal-temporal#status) · [Завершённые предложения TC39](https://github.com/tc39/proposals/blob/main/finished-proposals.md) · [Совместимость по Baseline](https://web.dev/baseline)

[Промисы](async_promises.md) · [Методы массивов](array_useful_methods.md) · [Типы и точность](types.md) · [Инструменты фронтенда](tooling.md)
