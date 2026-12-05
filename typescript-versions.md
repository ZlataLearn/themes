<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Данные из API и состояния экрана](#данные-из-api-и-состояния-экрана)
  - [Проверить значение на входе](#проверить-значение-на-входе)
  - [Описать допустимые состояния экрана](#описать-допустимые-состояния-экрана)
- [Отсутствующие данные и частичные обновления](#отсутствующие-данные-и-частичные-обновления)
  - [Отфильтровать пропуски и сохранить нули](#отфильтровать-пропуски-и-сохранить-нули)
  - [Отличить отсутствие поля от команды очистить его](#отличить-отсутствие-поля-от-команды-очистить-его)
- [Конфигурации и обобщения](#конфигурации-и-обобщения)
  - [Проверить конфигурацию маршрутов](#проверить-конфигурацию-маршрутов)
  - [Вывести допустимые варианты из списка](#вывести-допустимые-варианты-из-списка)
  - [Получить тип из уже написанного кода](#получить-тип-из-уже-написанного-кода)
- [Импорты и настройки проекта](#импорты-и-настройки-проекта)
  - [Импортировать тип, значение или инициализацию](#импортировать-тип-значение-или-инициализацию)
  - [Подобрать tsconfig по тому, кто запускает код](#подобрать-tsconfig-по-тому-кто-запускает-код)
- [Что проверит компилятор](#что-проверит-компилятор)
  - [Зафиксировать ожидаемую ошибку](#зафиксировать-ожидаемую-ошибку)
  - [Закрыть ресурс при выходе из блока](#закрыть-ресурс-при-выходе-из-блока)
- [Как обновить проект с TypeScript 2020 года](#как-обновить-проект-с-typescript-2020-года)
- [Когда появились эти возможности](#когда-появились-эти-возможности)

<!-- END contents -->

# TypeScript с 2020 года

Если ты возвращаешься к TypeScript после 2020 года, пройди по типичным задачам: принять данные из API, описать состояния экрана, проверить конфигурацию и настроить сборку. В каждом примере можно увидеть, какую ошибку ловит компилятор или какую ручную аннотацию можно убрать.

## Данные из API и состояния экрана

### Проверить значение на входе

Ответ API приходит как значение JavaScript. `as Note` лишь говорит компилятору, что код будет считать его заметкой. Начни с `unknown`, проверь нужные поля и верни объект, с которым остальная часть приложения может работать.

```ts
type Note = { id: string; title: string };

function parseNote(value: unknown): Note | undefined {
  if (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'title' in value &&
    typeof value.title === 'string'
  ) {
    return { id: value.id, title: value.title };
  }
  return undefined;
}

console.log(parseNote({ id: '42', title: 'План' })); // { id: '42', title: 'План' }
console.log(parseNote({ id: 42, title: 'План' })); // undefined
```

Здесь `in` помогает компилятору разрешить чтение поля, а `typeof` проверяет его значение. Для обычного JSON этого достаточно. Если на входе могут быть произвольные объекты и тебе нужны только собственные поля, добавь проверку `Object.hasOwn`. Если модель сложная и ошибки нужны по каждому полю, используй валидатор схемы на этой же границе. [Сужение типов](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [Проверка внешних данных](typescript.md#проверка-внешних-данных)

### Описать допустимые состояния экрана

Запрос может выполняться, завершиться успешно или вернуть ошибку. Вместо нескольких флагов и опциональных полей можно описать допустимые варианты одним типом. Проверка метки открывает поля именно этого варианта.

```ts
type LoadState<T> =
  | { status: 'loading' }
  | { status: 'ready'; data: T }
  | { status: 'error'; message: string };

function label(state: LoadState<readonly string[]>): string {
  switch (state.status) {
    case 'loading': return 'Загрузка';
    case 'ready': return `Заметок: ${state.data.length}`;
    case 'error': return state.message;
  }
}
```

Если у вариантов одно общее имя поля с разными типами, можно достать метку и значение в `const`. В следующем примере проверка `kind` уточняет тип `payload` даже после деструктуризации.

```ts
type Reply =
  | { kind: 'success'; payload: { count: number } }
  | { kind: 'error'; payload: string };

function label(reply: Reply): string {
  const { kind, payload } = reply;
  return kind === 'success' ? String(payload.count) : payload.toUpperCase();
}
```

## Отсутствующие данные и частичные обновления

### Отфильтровать пропуски и сохранить нули

После `map.get(key)` можно получить `undefined`. Если фильтровать через `Boolean`, исчезнет и законный результат `0`. Явная проверка на `undefined` описывает нужное условие и позволяет TypeScript вывести `number[]`.

```ts
const scores: (number | undefined)[] = [0, undefined, 12];
const numbers = scores.filter(value => value !== undefined);

const sum: number = numbers.reduce((total, value) => total + value, 0);
console.log(numbers, sum); // [0, 12], 12
```

Похожий случай — чтение словаря. С `noUncheckedIndexedAccess` запись `labels[key]` получает тип `string | undefined`, если ключ заранее неизвестен. Когда отсутствие допустимо, подходит `labels[key] ?? 'Без подписи'`. Если ключ обязан существовать, обработай отсутствие как ошибку там, где ты ещё знаешь контекст.

### Отличить отсутствие поля от команды очистить его

При сохранении профиля опущенное поле часто означает «оставь как есть». При распространении `{ ...profile, ...patch }` поле со значением `undefined`, наоборот, перезапишет прежнее. С `exactOptionalPropertyTypes` тип `displayName?: string` запрещает явное присваивание `undefined`.

```ts
type ProfilePatch = { displayName?: string };

const unchanged: ProfilePatch = {};
const renamed: ProfilePatch = { displayName: 'Анна' };

// @ts-expect-error С exactOptionalPropertyTypes для этого нужен явный | undefined.
const ambiguous: ProfilePatch = { displayName: undefined };
```

Если API разрешает очистить имя, сделай это отдельным допустимым значением, например `displayName?: string | null`. Оба флага, `exactOptionalPropertyTypes` и `noUncheckedIndexedAccess`, включаются отдельно от `strict`. [Точные опциональные свойства](https://www.typescriptlang.org/tsconfig/#exactOptionalPropertyTypes) · [Проверка индексного доступа](https://www.typescriptlang.org/tsconfig/#noUncheckedIndexedAccess)

## Конфигурации и обобщения

### Проверить конфигурацию маршрутов

Аннотация `Record<string, Route>` удобна для словаря, в который ключи приходят извне. Для списка маршрутов, заданного в коде, часто нужно и проверить каждую запись, и получить точный набор ключей для меню. `satisfies` проверяет форму и позволяет сохранить выведенные свойства объекта. `as const` здесь дополнительно сохраняет строки как литералы.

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

Если ты добавишь маршрут с путём `'notes'` без начального слеша, проверка конфигурации остановит ошибку у объявления. Если введёшь `'settings'` там, где допускаются только объявленные маршруты, ошибка будет у вызова. Тот же приём подходит для карт обработчиков и таблиц настроек. [Оператор `satisfies`](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html#the-satisfies-operator)

### Вывести допустимые варианты из списка

Когда передаёшь список вкладок прямо в функцию, `const`-параметр типа может сохранить имена как литералы. Ограничение `readonly` позволяет принять выведенный кортеж. Если массив уже лежит в переменной типа `string[]`, потерянные литералы нужно сохранить в месте объявления.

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

В настройках темы список допустимых вариантов должен задавать тип, а значение по умолчанию — проходить проверку по этому типу. `NoInfer<T>` позволяет указать, что второй аргумент не участвует в выводе нового варианта.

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

### Получить тип из уже написанного кода

Если тип результата загрузчика нужен отдельно, например в модели экрана, собери его из `ReturnType` и `Awaited`. Так при изменении загрузчика тип изменится вместе с ним.

```ts
async function loadNote(id: string) {
  return { id, title: 'Черновик' };
}

type LoadedNote = Awaited<ReturnType<typeof loadNote>>;
const note: LoadedNote = { id: '42', title: 'План' };
```

Тот же принцип работает для имён событий. Выведи их из ключей настроек, чтобы подсказки в редакторе и проверка опечаток использовали общий источник.

```ts
type Settings = { theme: string; volume: number };
type SettingsEvent = `${keyof Settings}Changed`;

const event: SettingsEvent = 'volumeChanged';
// @ts-expect-error Несуществующее поле.
const typo: SettingsEvent = 'soundChanged';
```

Если нужно сохранить не только возвращаемый тип, но и весь список аргументов функции-обёртки, используй обобщённый кортеж `Args`. Например, тип `(...args: Args) => Result` сохраняет порядок и тип параметров исходной функции.

## Импорты и настройки проекта

### Импортировать тип, значение или инициализацию

`import type` подходит, если импорт используется только в аннотациях. В JavaScript после компиляции этот импорт исчезает. Класс, который создаёшь через `new`, или функцию, которую вызываешь, импортируй как значение. Для запуска кода при загрузке модуля есть отдельная запись `import './setup.js'`.

```ts
// note-output.ts
import type { Note } from './note-model.js';

export function titleFor(note: Note): string {
  return note.title.toUpperCase();
}
```

В примере `note-model.ts` экспортирует `export type Note = { title: string }`. Суффикс `.js` подходит, когда итоговый ESM запускает Node.js. С `verbatimModuleSyntax` явная пометка `type` помогает отличать импорты, которые компилятор может удалить, от импортов, нужных в рантайме.

### Подобрать tsconfig по тому, кто запускает код

| Что запускает приложение | Что проверить |
| --- | --- |
| Node.js запускает JavaScript, который собрал `tsc` | `module: "NodeNext"`, поле `type` в `package.json` и расширения в относительных импортах |
| JavaScript выпускает сборщик | `module: "ESNext"`, `moduleResolution: "Bundler"` и `noEmit: true` для отдельной проверки через `tsc` |

Пример для ESM в Node.js. В `package.json` задано `"type": "module"`, установлен `@types/node`, исходники лежат в `src`.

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

Здесь `rootDir` и `outDir` задают ожидаемую структуру вывода, а `types` подключает типы среды. `target` задаёт уровень синтаксиса для вывода `tsc`. `lib` описывает API, доступные проверяющему компилятору. Например, наличие декларации `Array.prototype.toSorted` само по себе не даёт старому браузеру этот метод. [Выбор настроек модулей](https://www.typescriptlang.org/docs/handbook/modules/guides/choosing-compiler-options.html) · [Модули в JavaScript](javascript-modern.md#es-модули)

## Что проверит компилятор

### Зафиксировать ожидаемую ошибку

Возьми вызов, который заведомо нарушает публичный контракт, и добавь его в отдельный тест типов. `@ts-expect-error` сообщает о лишней директиве, если строка внезапно стала допустимой. Команда `tsc --noEmit` позволяет проверить такой файл без запуска намеренно ошибочного вызова.

```ts
function formatTitle(title: string): string {
  return title.trim();
}

// @ts-expect-error Число не входит в контракт функции.
formatTitle(42);
```

Некоторые ошибки теперь обнаруживаются даже при неудачной аннотации в старом коде. Например, ветка с `any` раньше могла скрыть неверную строку в типе результата тернарного выражения. При проверке веток непосредственно в `return` компилятор может указать на проблемный результат.

```ts
declare const legacyCount: any; // Результат нетипизированного старого модуля.

function count(fromCache: boolean): number {
  // @ts-expect-error Вторая ветка должна вернуть число.
  return fromCache ? legacyCount : '0';
}
```

При работе с наследованием `override` помогает заметить, что метод в базовом классе переименовали. При обработке исключения значение в `catch` со строгой проверкой имеет тип `unknown`. Сначала определи, какая ошибка пришла, и только потом читай `message`. [Директива `@ts-expect-error`](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-9.html#-ts-expect-error-comments) · [Проверка выражений в `return`](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-8.html)

### Закрыть ресурс при выходе из блока

Когда функция открыла файл или временную сессию, код очистки должен сработать и при исключении. `using` связывает время жизни ресурса с областью видимости. Так удобнее выражать ту же ответственность, что и при `try/finally`, когда API реализует `Symbol.dispose`.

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

Для асинхронного завершения есть `await using`. При проверке такого примера подключи `ESNext.Disposable`, а при запуске проверь доступность протокола `Symbol.dispose` в своей среде. [Управление ресурсами](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-2.html#using-declarations-and-explicit-resource-management)

## Как обновить проект с TypeScript 2020 года

1. **Запусти текущую проверку.** Выполни `npx tsc --noEmit -p tsconfig.json` или команду из CI и зафиксируй исходные ошибки. Сверь версию компилятора в редакторе и в проекте.
2. **Сначала проверь конфигурацию запуска.** Собери приложение и запусти итоговый JavaScript. Если потерялись `process` или глобалы тестов, проверь `types`. Если вывод переехал в `dist/src`, проверь `rootDir`. Для импортов JSON сверяй поддержку `with { type: 'json' }` в рантайме и сборщике.
3. **Уточняй типы у источника ошибок.** Проверь входные данные на границе, обработай отсутствующие ключи, отдели пропущенное поле от очистки. Включай дополнительные проверки по одной, чтобы видеть, какие случаи вызвал каждый флаг.
4. **Проверь инструменты, которые встраивают компилятор.** Перед переходом на нативный `tsc` проверь устаревшие опции в 6.0 и совместимость проверки шаблонов, плагинов редактора и скриптов с Compiler API. Для библиотеки собери `.d.ts` и проверь их в небольшом проекте-потребителе.

[Настройки TypeScript 6.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html#breaking-changes-and-deprecations-in-typescript-60) · [Переход на TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) · [Справочник TSConfig](https://www.typescriptlang.org/tsconfig/)

## Когда появились эти возможности

Даты первых стабильных публикаций веток в npm (UTC). [Реестр npm](https://registry.npmjs.org/typescript) · [Релизы TypeScript](https://github.com/microsoft/TypeScript/releases)

<details>
<summary>Хронология TypeScript с 2020 года</summary>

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

</details>
