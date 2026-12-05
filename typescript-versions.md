<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Что выходило по годам](#что-выходило-по-годам)
- [База 2020 — граница типов и рантайма](#база-2020--граница-типов-и-рантайма)
- [TypeScript 3.8–4.1 — основные изменения 2020 года](#typescript-3841--основные-изменения-2020-года)
  - [Импорт типа и проверка ожидаемой ошибки](#импорт-типа-и-проверка-ожидаемой-ошибки)
  - [Кортежи и строковые контракты](#кортежи-и-строковые-контракты)
- [TypeScript 4.2–4.5 — отдельные проверки и типы в 2021 году](#typescript-4245--отдельные-проверки-и-типы-в-2021-году)
  - [Переопределения и точные опциональные свойства](#переопределения-и-точные-опциональные-свойства)
  - [Получить тип результата промиса](#получить-тип-результата-промиса)
- [TypeScript 4.6–4.9 — сужение, модули и конфигурации в 2022 году](#typescript-4649--сужение-модули-и-конфигурации-в-2022-году)
  - [Сужение после деструктуризации](#сужение-после-деструктуризации)
  - [Проверить конфигурацию и сохранить конкретные поля](#проверить-конфигурацию-и-сохранить-конкретные-поля)
- [TypeScript 5.0–5.3 — вывод типов и ресурсы в 2023 году](#typescript-5053--вывод-типов-и-ресурсы-в-2023-году)
  - [Сохранить литералы без as const у вызывающего](#сохранить-литералы-без-as-const-у-вызывающего)
  - [Согласовать импорты со средой](#согласовать-импорты-со-средой)
  - [Освобождение ресурсов по окончании блока](#освобождение-ресурсов-по-окончании-блока)
- [TypeScript 5.4–5.7 — точнее вывод и диагностика в 2024 году](#typescript-5457--точнее-вывод-и-диагностика-в-2024-году)
  - [Откуда брать тип обобщённого параметра](#откуда-брать-тип-обобщённого-параметра)
  - [Фильтрация с выводом предиката](#фильтрация-с-выводом-предиката)
  - [Ошибки, которые теперь находит компилятор](#ошибки-которые-теперь-находит-компилятор)
- [TypeScript 5.8–5.9 — проверка return и режимы модулей в 2025 году](#typescript-5859--проверка-return-и-режимы-модулей-в-2025-году)
- [TypeScript 6.0–7.0 — переход на нативный компилятор в 2026 году](#typescript-6070--переход-на-нативный-компилятор-в-2026-году)
  - [TypeScript 6.0 — проверь то, что раньше выбиралось автоматически](#typescript-60--проверь-то-что-раньше-выбиралось-автоматически)
  - [TypeScript 7.0 — что меняется в редакторе и CI](#typescript-70--что-меняется-в-редакторе-и-ci)
- [Как обновить проект с TypeScript 2020 года](#как-обновить-проект-с-typescript-2020-года)

<!-- END contents -->

# TypeScript с 2020 года

Если ты последний раз активно писал на TypeScript в 2020 году, начни с таблицы и затем пройди по примерам. В них видно, какие аннотации стали лишними, где новые проверки находят ошибки и что потребуется изменить при переносе старого проекта.

## Что выходило по годам

Даты соответствуют первой стабильной публикации каждой ветки в npm (UTC). Например, ветка 4.9 началась с пакета 4.9.3. Срез на 5 декабря 2026 года. [Реестр npm](https://registry.npmjs.org/typescript) · [Примечания к релизам TypeScript](https://www.typescriptlang.org/docs/handbook/release-notes/overview.html)

| Версия | Дата | Что получил разработчик |
| --- | --- | --- |
| [3.8](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-8.html) | 20.02.2020 | Явные импорты типов, приватные поля `#field`, верхнеуровневый `await`. |
| [3.9](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-9.html) | 12.05.2020 | `@ts-expect-error` для проверок ожидаемой ошибки, исправленный вывод типов в `Promise.all`. |
| [4.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html) | 20.08.2020 | Вариативные и именованные кортежи для обёрток над функциями и позиционных данных. |
| [4.1](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html) | 19.11.2020 | Шаблонные литеральные типы, переименование ключей mapped types и `noUncheckedIndexedAccess`. |
| [4.2](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-2.html) | 23.02.2021 | Элементы с `...` в начале или середине кортежа и типы абстрактных конструкторов. |
| [4.3](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-3.html) | 26.05.2021 | `override` и `noImplicitOverride` для проверки переопределений. |
| [4.4](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-4.html) | 26.08.2021 | `unknown` в `catch` при строгой проверке, точные опциональные свойства и сужение по сохранённому условию. |
| [4.5](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-5.html) | 17.11.2021 | `Awaited<T>` для типа результата `await` и модификатор `type` внутри списка импортов. |
| [4.6](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-6.html) | 28.02.2022 | Связь полей размеченного объединения после деструктуризации. |
| [4.7](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-7.html) | 24.05.2022 | Режимы `node16` и `nodenext` для ESM и CommonJS, расширения `.mts` и `.cts`. |
| [4.8](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-8.html) | 25.08.2022 | Более точное сужение обобщённых значений после проверки на `null` и `undefined`. |
| [4.9](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html) | 15.11.2022 | `satisfies` для проверки формы с сохранением выведенных типов, улучшенное сужение через `in`. |
| [5.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html) | 16.03.2023 | `const`-параметры типов, новые декораторы, `moduleResolution: "bundler"` и `verbatimModuleSyntax`. |
| [5.1](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-1.html) | 01.06.2023 | `JSX.ElementType` расширил возможные типы JSX-компонентов при поддержке библиотеки; функции с возвращаемым типом `undefined` могут обходиться без `return`. |
| [5.2](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-2.html) | 24.08.2023 | `using` и `await using` для освобождения ресурсов, вызовы `filter` и других методов на объединениях типов массивов. |
| [5.3](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-3.html) | 20.11.2023 | Атрибуты импорта `with { ... }` и сужение типов в `switch (true)`. |
| [5.4](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-4.html) | 06.03.2024 | `NoInfer<T>` и сохранение сужения в замыканиях после последнего присваивания в подходящих случаях. |
| [5.5](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-5.html) | 20.06.2024 | Вывод предикатов типов, в том числе в `filter`, и `isolatedDeclarations` для библиотек. |
| [5.6](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-6.html) | 09.09.2024 | Диагностика заведомо истинных и бессмысленных nullish-проверок, `noUncheckedSideEffectImports`. |
| [5.7](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-7.html) | 22.11.2024 | Проверка переменных, которым никогда не присвоили значение, и `rewriteRelativeImportExtensions`. |
| [5.8](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-8.html) | 28.02.2025 | Отдельная проверка веток тернарного выражения прямо в `return` и обновлённое поведение `nodenext`. |
| [5.9](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-9.html) | 31.07.2025 | Короткий шаблон `tsc --init`, режим `node20` и поддержка синтаксиса `import defer`. |
| [6.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html) | 23.03.2026 | Переходный релиз перед нативным компилятором. Новые значения по умолчанию для `strict`, `types`, `rootDir` и других настроек. |
| [7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) | 08.07.2026 | Нативный `tsc` на Go, многопоточная проверка и языковой сервер через LSP. |

## База 2020 — граница типов и рантайма

Тип описывает то, что компилятор может доказать о значении. Например, `as Note` сообщает компилятору, что значения можно трактовать как `Note`, а проверка ответа API должна происходить при выполнении. На границе приложения принимай данные как `unknown` и уточняй форму перед использованием. Размеченные объединения, обобщения и `strictNullChecks` уже были доступны к началу 2020 года. [Базовый конспект по TypeScript](typescript.md)

```ts
type Result<T> = { ok: true; value: T } | { ok: false; message: string };

function describe(result: Result<string>): string {
  return result.ok ? result.value : result.message;
}

const outcome: Result<string> = { ok: true, value: 'Заметка сохранена' };
console.log(describe(outcome));
```

Поле `ok` различает варианты, а проверка этого поля открывает доступ к правильным свойствам. Обобщение `T` сохраняет конкретный тип результата, который передаёт вызывающий код.

## TypeScript 3.8–4.1 — основные изменения 2020 года

### Импорт типа и проверка ожидаемой ошибки

В **3.8** появилась запись `import type`. Она убирается из сгенерированного JavaScript. Если нужно создать экземпляр класса, вызвать функцию или запустить код модуля при импорте, оставь обычный импорт значения. Для модуля, который выполняет только инициализацию, используют отдельную запись `import './setup.js'`.

```ts
// note-output.ts
import type { Note } from './note-model.js';

export function titleFor(note: Note): string {
  return note.title.toUpperCase();
}
```

В примере файл `note-model.ts` экспортирует тип `export type Note = { title: string }`. Суффикс `.js` в импорте соответствует файлу, который получится после компиляции. В **3.9** появился `@ts-expect-error`. Если отмеченная строка однажды перестанет выдавать ошибку, компилятор сообщит о лишней директиве. Это подходит для отрицательных тестов типового контракта.

```ts
function formatTitle(title: string): string {
  return title.trim();
}

// @ts-expect-error Число не входит в контракт функции.
formatTitle(42);
```

Запускай этот пример с `--noEmit`. Директива относится к следующей строке и подтверждает наличие ошибки, поэтому делай отрицательные тесты небольшими.

### Кортежи и строковые контракты

В **4.0** типы кортежей научились сохранять произвольные списки параметров. Например, обёртка может передать исходную сигнатуру без набора перегрузок.

```ts
function withLabel<Args extends unknown[], Result>(
  label: string,
  action: (...args: Args) => Result
): (...args: Args) => Result {
  return (...args) => {
    console.log(label);
    return action(...args);
  };
}

const add = withLabel('Сложение', (left: number, right: number) => left + right);
const total: number = add(2, 3);
```

В **4.1** шаблонные литеральные типы позволили вывести набор строковых имён из существующего объекта. Здесь строка события должна оканчиваться на `Changed` и начинаться с имени поля.

```ts
type Settings = { theme: string; volume: number };
type SettingsEvent = `${keyof Settings}Changed`;

const event: SettingsEvent = 'volumeChanged';
// @ts-expect-error Несуществующее поле.
const typo: SettingsEvent = 'soundChanged';
```

В той же версии появился `noUncheckedIndexedAccess`. По умолчанию `Record<string, string>` обещает `string` по любому ключу, хотя в рантайме ключ может отсутствовать. С флагом чтение `labels[key]` получает тип `string | undefined`. Это хороший повод добавить проверку или явно выбрать допустимый fallback.

## TypeScript 4.2–4.5 — отдельные проверки и типы в 2021 году

### Переопределения и точные опциональные свойства

С **4.3** `override` проверяет, что метод действительно существует в базовом классе. `noImplicitOverride` требует помечать обычные переопределения явно. При переименовании метода в родителе компилятор укажет на устаревшие реализации.

```ts
class Report {
  summarize(): string {
    return 'Общий отчёт';
  }
}

class SalesReport extends Report {
  override summarize(): string {
    return 'Продажи';
  }
}
```

С **4.4** можно включить `exactOptionalPropertyTypes`. Опциональное свойство при чтении может отсутствовать. При записи флаг отличает пропуск ключа от присутствующего ключа со значением `undefined`. Это важно для частичного обновления, где `{ ...profile, ...patch }` перезаписывает поля, которые пришли в `patch`.

```ts
type ProfilePatch = { displayName?: string };

const unchanged: ProfilePatch = {};
const renamed: ProfilePatch = { displayName: 'Анна' };

// @ts-expect-error С exactOptionalPropertyTypes для этого нужен явный | undefined.
const ambiguous: ProfilePatch = { displayName: undefined };
```

`exactOptionalPropertyTypes` и `noUncheckedIndexedAccess` включаются отдельно от `strict`. С **4.4** сам `strict` делает значение в `catch` значением типа `unknown`, если не переопределён `useUnknownInCatchVariables`. Прежде чем читать `error.message`, сузь тип через `error instanceof Error` или свою проверку, если ошибку создала другая среда выполнения.

### Получить тип результата промиса

**4.5** добавил `Awaited<T>`. Полезный вариант для клиента API — сначала описать загрузчик, затем получить тип успешно загруженных данных из его сигнатуры.

```ts
async function loadNote(id: string) {
  return { id, title: 'Черновик' };
}

type LoadedNote = Awaited<ReturnType<typeof loadNote>>;
const note: LoadedNote = { id: '42', title: 'План' };
```

Результат остаётся связан с возвращаемым типом `loadNote`, поэтому отдельную копию интерфейса обновлять не придётся.

## TypeScript 4.6–4.9 — сужение, модули и конфигурации в 2022 году

### Сужение после деструктуризации

В **4.6** стало удобно деструктурировать размеченное объединение. Если поля извлечены в `const`, проверка метки помогает компилятору уточнить связанное значение.

```ts
type Reply =
  | { kind: 'success'; payload: { count: number } }
  | { kind: 'error'; payload: string };

function label(reply: Reply): string {
  const { kind, payload } = reply;
  return kind === 'success' ? String(payload.count) : payload.toUpperCase();
}
```

В **4.7** режимы `node16` и `nodenext` научили компилятор учитывать `type` и `exports` из `package.json`, а также правила разрешения модулей Node.js. `.mts` и `.cts` явно обозначают формат файла и обычно компилируются в `.mjs` и `.cjs`. Если итоговый ESM запускает сам Node.js, проверяй его правила расширений. Настройка для сборщика появилась позже, в 5.0. [Модули в TypeScript](https://www.typescriptlang.org/docs/handbook/modules/reference.html)

### Проверить конфигурацию и сохранить конкретные поля

При явной аннотации `Record<string, Route>` доступ к `routes.notes` опирается на общий тип словаря. В **4.9** появился `satisfies`. Он проверяет форму объекта, при этом `typeof routes` продолжает описывать фактически объявленные ключи. Для сохранения строковых значений как литералов здесь отдельно нужен `as const`.

```ts
type Route = { path: `/${string}`; auth: boolean };

const routes = {
  home: { path: '/', auth: false },
  notes: { path: '/notes', auth: true },
} as const satisfies Record<string, Route>;

type RouteName = keyof typeof routes; // 'home' | 'notes'
const notesPath: '/notes' = routes.notes.path;

// @ts-expect-error В конфигурации нет маршрута settings.
const missing: RouteName = 'settings';
```

Также в 4.9 проверка `'title' in value` после сужения `unknown` до объекта даёт доступ к `value.title` как к `unknown`. Для данных из API дальше нужна проверка типа самого свойства. Если важен собственный ключ, учти, что `in` рассматривает и цепочку прототипов.

## TypeScript 5.0–5.3 — вывод типов и ресурсы в 2023 году

### Сохранить литералы без as const у вызывающего

Обычное обобщение часто выводит для переданного массива `string[]`. С **5.0** параметр `const T` помогает сохранить литералы и структуру кортежа у литерала, переданного сразу в вызов. Для массивов задай ограничение `readonly`, чтобы выведенный неизменяемый кортеж подходил под него.

```ts
function defineTabs<const T extends readonly string[]>(tabs: T): T {
  return tabs;
}

const tabs = defineTabs(['notes', 'archive']);
type Tab = (typeof tabs)[number]; // 'notes' | 'archive'

const current: Tab = 'notes';
// @ts-expect-error В списке такой вкладки нет.
const unknownTab: Tab = 'settings';
```

Если массив уже хранится в переменной типа `string[]`, параметр `const` не восстановит потерянные литералы. Ещё в 5.0 появились декораторы на основе нового предложения ECMAScript. У старых декораторов с `experimentalDecorators` другой контракт, поэтому перед изменением этого флага проверь фреймворк и библиотеки метаданных. [Декораторы в TypeScript 5.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html#decorators)

### Согласовать импорты со средой

`moduleResolution: "bundler"` из **5.0** учитывает правила типичной сборки, включая `exports` пакетов, но допускает относительные импорты без расширения. Выбирай его, если загрузку действительно определяет сборщик. Для JavaScript, который напрямую запускает Node.js, подойдёт Node-режим. С `verbatimModuleSyntax` импорт типа должен быть помечен `type`, а импорт значения в ESM сохраняется в выводе. Если выбран CommonJS, этот флаг не будет молча преобразовывать ESM-импорт в `require`.

В **5.3** TypeScript начал принимать атрибуты импорта с `with`, например `import settings from './settings.json' with { type: 'json' }`. Поддержку определяют также рантайм и сборщик. В 6.0 старая запись `assert { type: 'json' }` стала ошибкой. [Пример JSON-модуля](javascript-modern.md#es-модули) · [Модули в TypeScript](https://www.typescriptlang.org/docs/handbook/modules/reference.html)

### Освобождение ресурсов по окончании блока

С **5.2** объявление `using` подходит для объектов, которые реализуют `Symbol.dispose`. Действие выполняется при выходе из области видимости, в том числе при исключении. `await using` позволяет дождаться асинхронного завершения ресурса.

```ts
function createSession(events: string[]) {
  return {
    write(message: string) {
      events.push(message);
    },
    [Symbol.dispose]() {
      events.push('Сессия закрыта');
    },
  };
}

const events: string[] = [];
{
  using session = createSession(events);
  session.write('Данные записаны');
}

console.log(events); // ['Данные записаны', 'Сессия закрыта']
```

Для проверки примера подключи библиотеку `ESNext.Disposable`. Для запуска нужна поддержка `Symbol.dispose` в среде. TypeScript может преобразовать синтаксис `using` при компиляции для более старого `target`. Поддержку самого протокола проверяй отдельно. [Управление ресурсами в TypeScript 5.2](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-2.html#using-declarations-and-explicit-resource-management)

## TypeScript 5.4–5.7 — точнее вывод и диагностика в 2024 году

### Откуда брать тип обобщённого параметра

**5.4** добавил `NoInfer<T>`. Это способ сказать, что аргумент должен подходить под уже выбранный тип `T`. В примере допустимые темы задаёт список. Значение по умолчанию проходит проверку по этому списку и не расширяет его.

```ts
function themePicker<T extends string>(
  themes: readonly T[],
  defaultTheme: NoInfer<T>
): { themes: readonly T[]; defaultTheme: T } {
  return { themes, defaultTheme };
}

themePicker(['light', 'dark'], 'dark');
// @ts-expect-error Значение по умолчанию должно быть в списке.
themePicker(['light', 'dark'], 'system');
```

### Фильтрация с выводом предиката

До **5.5** для многих цепочек после `filter` приходилось писать явный предикат, например `(value): value is number => value !== undefined`. Теперь простой колбэк такого вида может быть выведен как предикат автоматически.

```ts
const scores: (number | undefined)[] = [0, undefined, 12];
const numbers = scores.filter(value => value !== undefined);

const sum: number = numbers.reduce((total, value) => total + value, 0);
console.log(numbers, sum); // [0, 12], 12
```

Проверка `value !== undefined` сохраняет ноль. `filter(Boolean)` удаляет нулевое значение, а тип результата для таких данных не обязательно сужается до `number[]`. Условие фильтра должно отражать то, какие данные ты действительно хочешь удалить.

### Ошибки, которые теперь находит компилятор

**5.6** выявляет условия, результат которых очевиден из синтаксиса. Например, объект регулярного выражения в условии всегда истинен. Если проверяется строка, вызови `.test`.

```ts
function hasDigits(text: string): boolean {
  // @ts-expect-error Забыли вызвать .test(text).
  if (/\d+/) return true;
  return false;
}

const containsDigits = (text: string): boolean => /\d+/.test(text);
```

**5.7** научился находить чтение некоторых переменных из вложенной функции, если им вообще нигде не присвоили значение. Для проектов, запускающих TypeScript-файлы напрямую и параллельно выпускающих JavaScript, добавили `rewriteRelativeImportExtensions`. При выводе он может заменить явный относительный суффикс `.ts` на `.js`. Псевдонимы из `paths` этим правилом не переписываются. [Переписывание расширений в 5.7](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-7.html#path-rewriting-for-relative-paths)

## TypeScript 5.8–5.9 — проверка return и режимы модулей в 2025 году

В **5.8** ветки тернарного выражения непосредственно в `return` проверяются по объявленному типу результата отдельно. Это помогает найти ошибку, которую может скрыть `any` из старого кода.

```ts
declare const legacyCount: any; // Результат нетипизированного старого модуля.

function count(fromCache: boolean): number {
  // @ts-expect-error Вторая ветка должна вернуть число.
  return fromCache ? legacyCount : '0';
}
```

В **5.9** появился `module: "node20"`, который моделирует поведение конкретной версии Node.js. `nodenext` следует за меняющимися правилами современных версий Node.js. Также TypeScript 5.9 принимает `import defer * as feature from './feature.js'` в подходящих режимах модулей. Он оставляет синтаксис в выводе, поэтому его должен поддерживать сборщик или рантайм. Этот импорт откладывает вычисление модуля, а `import()` позволяет запросить модуль по требованию. Новый шаблон `tsc --init` влияет на только что созданные конфигурации. [TypeScript 5.9](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-9.html)

## TypeScript 6.0–7.0 — переход на нативный компилятор в 2026 году

### TypeScript 6.0 — проверь то, что раньше выбиралось автоматически

- **Строгая проверка и формат.** `strict` и `noUncheckedSideEffectImports` теперь включены по умолчанию. Значение `module` по умолчанию стало `esnext`, а `target` следует за последней поддерживаемой редакцией, в 6.0 это `es2025`.
- **Глобальные типы.** `types` по умолчанию равен `[]`. Если Node-проект потерял `process`, явно укажи `"types": ["node"]` при установленном `@types/node`. Глобалы тестового раннера лучше объявлять в его конфигурации.
- **Структура вывода.** В проекте с `tsconfig.json` корнем исходников по умолчанию становится папка конфига. Если после обновления вместо `dist/index.js` получается `dist/src/index.js`, проверь `rootDir` и список включённых файлов.
- **Устаревшие настройки.** Проверь `baseUrl`, `moduleResolution: "classic"` или `"node"` и старые цели вроде `es5`. `ignoreDeprecations` в 6.0 может дать время на миграцию для настроек, которые ещё поддерживаются. Для 7.0 устрани зависимость от удалённых опций. [Изменения TypeScript 6.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html#breaking-changes-and-deprecations-in-typescript-60)

Пример конфигурации для ESM-приложения, которое собирает `tsc` и напрямую запускает Node.js. В `package.json` задано `"type": "module"`, установлен `@types/node`, исходники лежат в `src`.

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "rootDir": "./src",
    "outDir": "./dist",
    "types": ["node"],
    "strict": true
  },
  "include": ["src/**/*.ts"]
}
```

Для приложения со сборщиком обычно используют `module: "ESNext"`, `moduleResolution: "Bundler"` и `noEmit: true`, если JavaScript выдаёт сборщик. `target` определяет уровень синтаксиса вывода `tsc`, а `lib` описывает доступные для проверяющего компилятора API. Наличие декларации в `lib` само по себе полифил не добавляет.

### TypeScript 7.0 — что меняется в редакторе и CI

TypeScript 7.0 перевёл `tsc` на Go. Это ускоряет проверку типов и операции редактора, особенно в больших проектах. Проверку всего проекта по-прежнему можно запускать командой `npx tsc --noEmit -p tsconfig.json`. Для редактора проверь, какой языковой сервер и какую версию TypeScript он использует. [Анонс TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)

Проверь инструменты, которые встраивают компилятор, отдельно от CLI. В 7.0 не было стабильного программного API для таких интеграций. Если скрипт использует `ts.createProgram`, либо проверка шаблонов фреймворка зависит от Compiler API, сверяй поддержку с документацией инструмента. На 5 декабря 2026 года стабильная версия в npm — `7.0.2`, а `7.1` доступна как RC. [Анонс TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) · [TypeScript 7.1 RC](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/)

## Как обновить проект с TypeScript 2020 года

1. **Зафиксируй исходную проверку.** Посмотри версию TypeScript в lockfile и версию в редакторе. Запусти команду проверки из CI и сохрани текущие ошибки, чтобы увидеть, что изменилось после обновления.
2. **Сначала согласуй модули.** Определи, кто загружает JavaScript. Для Node проверь `package.json`, `module` и расширения импортов. Для сборщика проверь режим `Bundler`, его правила псевдонимов и тем же путём собери реальный проект.
3. **Включай дополнительные проверки адресно.** При появлении `undefined` после чтения ключа добавь ветку обработки. Перед `exactOptionalPropertyTypes` реши, означает ли `undefined` очистку значения или опущенное поле.
4. **Разбери настройки на 6.0 перед переходом на 7.0.** Проверь `types`, структуру `dist`, импорты JSON и устаревшие флаги. Для библиотеки также проверь сгенерированные `.d.ts` и собери небольшой проект, который её импортирует.
5. **Проверь инструменты и рантайм.** Прогони `tsc --noEmit`, сборку, тесты и отдельные инструменты проверки шаблонов. Новые типы помогают раньше обнаружить ошибки. Валидация ответов API и поддержка JavaScript-методов остаются задачами выполняемого приложения.

[Базовый конспект по TypeScript](typescript.md) · [Что изменилось в JavaScript после ES2020](javascript-modern.md) · [Справочник TSConfig](https://www.typescriptlang.org/tsconfig/)
