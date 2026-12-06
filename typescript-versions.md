<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Что появилось по годам](#что-появилось-по-годам)
- [База TypeScript к 2020 году](#база-typescript-к-2020-году)
- [2020 — импорты типов, кортежи и строковые типы](#2020--импорты-типов-кортежи-и-строковые-типы)
  - [Явный импорт типа и ожидаемая ошибка](#явный-импорт-типа-и-ожидаемая-ошибка)
  - [Кортежи, имена событий и обращение по ключу](#кортежи-имена-событий-и-обращение-по-ключу)
- [2021 — опциональные свойства и типы промисов](#2021--опциональные-свойства-и-типы-промисов)
  - [Пропущенное поле и явный undefined](#пропущенное-поле-и-явный-undefined)
  - [Тип результата await](#тип-результата-await)
- [2022 — сужение типов и проверка конфигураций](#2022--сужение-типов-и-проверка-конфигураций)
  - [Сужение после деструктуризации](#сужение-после-деструктуризации)
  - [Точная конфигурация с satisfies](#точная-конфигурация-с-satisfies)
  - [Проверка неизвестного объекта через in](#проверка-неизвестного-объекта-через-in)
- [2023 — вывод литералов, сборщики и ресурсы](#2023--вывод-литералов-сборщики-и-ресурсы)
  - [Сохранение литералов при вызове функции](#сохранение-литералов-при-вызове-функции)
  - [Освобождение ресурсов по окончании блока](#освобождение-ресурсов-по-окончании-блока)
- [2024 — вывод типов в функциях и новые диагностики](#2024--вывод-типов-в-функциях-и-новые-диагностики)
  - [Выбрать аргумент, который задаёт тип](#выбрать-аргумент-который-задаёт-тип)
  - [Убрать undefined из списка, сохранив ноль](#убрать-undefined-из-списка-сохранив-ноль)
- [2025 — проверка return и режимы модулей](#2025--проверка-return-и-режимы-модулей)
- [2026 — новые настройки и нативный компилятор](#2026--новые-настройки-и-нативный-компилятор)
- [Импорты и настройки проекта](#импорты-и-настройки-проекта)
- [Как обновить проект с TypeScript 2020 года](#как-обновить-проект-с-typescript-2020-года)

<!-- END contents -->

# TypeScript с 2020 года

Если ты последний раз активно писал на TypeScript в 2020 году, этот конспект поможет освежить базу и пройти по изменениям до TypeScript 7. В каждом году собраны изменения, которые заметны в коде, настройках проекта или диагностике компилятора.

## Что появилось по годам

Номер TypeScript определяет, какой синтаксис понимает компилятор и какие проверки он выполняет. Поддержка JavaScript API зависит ещё и от браузера или Node.js. Даты в подробной таблице соответствуют первой стабильной публикации каждой ветки в npm (UTC). [Реестр npm](https://registry.npmjs.org/typescript) · [Релизы TypeScript](https://github.com/microsoft/TypeScript/releases)

| Год | Версии | Что меняется в повседневном коде |
| --- | --- | --- |
| [2020](#2020--импорты-типов-кортежи-и-строковые-типы) | 3.8–4.1 | `import type`, проверки ожидаемых ошибок, шаблонные литеральные типы |
| [2021](#2021--опциональные-свойства-и-типы-промисов) | 4.2–4.5 | Точные опциональные свойства, `unknown` в `catch`, `override` и `Awaited` |
| [2022](#2022--сужение-типов-и-проверка-конфигураций) | 4.6–4.9 | Сужение после деструктуризации, режимы Node.js и `satisfies` |
| [2023](#2023--вывод-литералов-сборщики-и-ресурсы) | 5.0–5.3 | `const`-параметры, `Bundler`, `using` и атрибуты импорта |
| [2024](#2024--вывод-типов-в-функциях-и-новые-диагностики) | 5.4–5.7 | `NoInfer`, вывод типов после `filter`, проверка условий и переписывание расширений |
| [2025](#2025--проверка-return-и-режимы-модулей) | 5.8–5.9 | Проверка веток `return`, `node20` и поддержка `import defer` |
| [2026](#2026--новые-настройки-и-нативный-компилятор) | 6.0–7.0 | Новые настройки по умолчанию в `tsconfig.json` и нативный `tsc` |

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

## База TypeScript к 2020 году

К началу 2020 года уже были обобщения, `unknown`, `strictNullChecks` и сужение размеченных объединений. Например, у состояния загрузки есть три допустимых варианта. Проверка метки `status` открывает поля нужного варианта.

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

Типы проверяются при компиляции. Приведение `as Note` само по себе не проверяет входные данные. Для ответа API по-прежнему нужна проверка в JavaScript. [Базовый конспект TypeScript](typescript.md) · [Сужение типов](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)

## 2020 — импорты типов, кортежи и строковые типы

### Явный импорт типа и ожидаемая ошибка

**3.8** добавил `import type`. Компилятор удаляет такой импорт из JavaScript. Обычный импорт сохраняет доступ к значению, а импорт без списка имён позволяет запустить код инициализации модуля.

```ts
// note-output.ts
import type { Note } from './note-model.js';

export function titleFor(note: Note): string {
  return note.title.toUpperCase();
}
```

В этом примере `note-model.ts` экспортирует `export type Note = { title: string }`. Суффикс `.js` соответствует пути итогового файла в ESM. [TypeScript 3.8](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-8.html)

**3.9** добавил `@ts-expect-error`. Директива подходит для отрицательного теста типа: если отмеченная строка однажды станет допустимой, компилятор сообщит о лишней директиве. Такой файл можно проверять через `tsc --noEmit`.

```ts
function formatTitle(title: string): string {
  return title.trim();
}

// @ts-expect-error Число не входит в контракт функции.
formatTitle(42);
```

[TypeScript 3.9](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-9.html#-ts-expect-error-comments)

### Кортежи, имена событий и обращение по ключу

В **4.0** вариативные кортежи позволили описывать обёртки, сохраняющие список параметров исходной функции. В **4.1** шаблонные литеральные типы позволили вычислять допустимые имена событий из ключей объекта.

```ts
type Settings = { theme: string; volume: number };
type SettingsEvent = `${keyof Settings}Changed`;

const event: SettingsEvent = 'volumeChanged';
// @ts-expect-error Несуществующее поле.
const typo: SettingsEvent = 'soundChanged';
```

В 4.1 также появился `noUncheckedIndexedAccess`. С ним чтение `labels[key]` из `Record<string, string>` получает тип `string | undefined`, если наличие ключа не гарантировано. При допустимом отсутствии значения можно написать `labels[key] ?? 'Без подписи'`. [TypeScript 4.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html) · [TypeScript 4.1](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html)

## 2021 — опциональные свойства и типы промисов

### Пропущенное поле и явный undefined

При частичном обновлении пропущенное поле сохраняет прежнее значение. В выражении `{ ...profile, ...patch }` присутствующее поле со значением `undefined` уже перезапишет его. В **4.4** появился `exactOptionalPropertyTypes`, чтобы тип мог выразить эту разницу.

```ts
type ProfilePatch = { displayName?: string };

const unchanged: ProfilePatch = {};
const renamed: ProfilePatch = { displayName: 'Анна' };

// @ts-expect-error С exactOptionalPropertyTypes для этого нужен явный | undefined.
const ambiguous: ProfilePatch = { displayName: undefined };
```

Если очистка поля входит в контракт, её можно обозначить через `displayName?: string | null`. `exactOptionalPropertyTypes` и `noUncheckedIndexedAccess` включаются отдельно от `strict`. В 4.4 строгий режим начал типизировать переменную в `catch` как `unknown`. В **4.3** `override` и `noImplicitOverride` добавили проверку переопределений методов. [TypeScript 4.3](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-3.html) · [TypeScript 4.4](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-4.html)

### Тип результата await

С **4.5** `Awaited` позволяет получить тип значения после ожидания промиса. В сочетании с `ReturnType` тип данных остаётся связан с сигнатурой загрузчика.

```ts
async function loadNote(id: string) {
  return { id, title: 'Черновик' };
}

type LoadedNote = Awaited<ReturnType<typeof loadNote>>;
const note: LoadedNote = { id: '42', title: 'План' };
```

[TypeScript 4.5](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-5.html)

## 2022 — сужение типов и проверка конфигураций

### Сужение после деструктуризации

В **4.6** компилятор научился отслеживать связь полей размеченного объединения после деструктуризации в `const`. Проверка `kind` уточняет тип `payload`.

```ts
type Reply =
  | { kind: 'success'; payload: { count: number } }
  | { kind: 'error'; payload: string };

function label(reply: Reply): string {
  const { kind, payload } = reply;
  return kind === 'success' ? String(payload.count) : payload.toUpperCase();
}
```

**4.7** добавил режимы `node16` и `nodenext` для работы с ESM и CommonJS по правилам Node.js. В **4.8** уточнили сужение обобщённых значений после проверки на `null` и `undefined`. [TypeScript 4.6](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-6.html) · [TypeScript 4.7](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-7.html) · [TypeScript 4.8](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-8.html)

### Точная конфигурация с satisfies

В **4.9** появился `satisfies`. Он проверяет соответствие конфигурации заданному типу и позволяет сохранить точный набор её ключей. В примере `as const` дополнительно сохраняет строки как литералы.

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

Аннотация `Record<string, Route>` вместо `satisfies` описывала бы объект как словарь с произвольными строковыми ключами. Здесь `keyof typeof routes` даёт конкретный список маршрутов, а неверный формат пути обнаруживается при объявлении конфигурации. [Оператор `satisfies`](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html#the-satisfies-operator)

### Проверка неизвестного объекта через in

В 4.9 проверка `'id' in value` после сужения до объекта позволяет читать `value.id` как `unknown`. Дальше `typeof` проверяет сам тип значения.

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

Для данных из обычного JSON такой проверки полей достаточно. У произвольного объекта оператор `in` может найти и унаследованное поле. Если важна принадлежность ключа самому объекту, дополнительно проверь `Object.hasOwn`. [Сужение через `in` в TypeScript 4.9](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html#unlisted-property-narrowing-with-the-in-operator)

## 2023 — вывод литералов, сборщики и ресурсы

### Сохранение литералов при вызове функции

В **5.0** `const`-параметр типа позволяет сохранить литералы, переданные прямо в вызов. Ограничение `readonly` принимает выведенный кортеж.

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

Если массив заранее объявлен как `string[]`, `const`-параметр не восстановит потерянные литералы. В том же релизе появились новые декораторы, режим разрешения модулей `Bundler` и `verbatimModuleSyntax` для явного разделения импортов типов и значений. [TypeScript 5.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html)

### Освобождение ресурсов по окончании блока

В **5.2** появился `using`. Если объект реализует `Symbol.dispose`, очистка сработает при выходе из области видимости, в том числе при исключении. Для асинхронной очистки есть `await using`.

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

При проверке примера подключи `ESNext.Disposable`, если его нет в наборе объявлений. Для запуска нужна поддержка `Symbol.dispose` в среде. В **5.3** компилятор начал понимать атрибуты импорта с `with`, в том числе для JSON-модулей. Их исполнение зависит от сборщика или рантайма. [TypeScript 5.2](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-2.html#using-declarations-and-explicit-resource-management) · [TypeScript 5.3](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-3.html)

## 2024 — вывод типов в функциях и новые диагностики

### Выбрать аргумент, который задаёт тип

В **5.4** появился `NoInfer<T>`. В примере допустимые темы выводятся из первого аргумента, а второй аргумент проверяется по уже полученному типу.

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

### Убрать undefined из списка, сохранив ноль

С **5.5** TypeScript может вывести предикат типа для простого условия в `filter`. Явная проверка на `undefined` сохраняет нулевой результат и оставляет массив чисел.

```ts
const scores: (number | undefined)[] = [0, undefined, 12];
const numbers = scores.filter(value => value !== undefined);

const sum: number = numbers.reduce((total, value) => total + value, 0);
console.log(numbers, sum); // [0, 12], 12
```

В **5.6** компилятор начал находить заведомо истинные условия по их синтаксису, например регулярное выражение в условии без вызова `.test`. В **5.7** появилась диагностика переменных, которым никогда не присвоили значение, и `rewriteRelativeImportExtensions`. Этот флаг переписывает расширения в подходящих относительных путях при выводе JavaScript. Псевдонимы из `paths` компилятор через него не переписывает. [TypeScript 5.4](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-4.html) · [TypeScript 5.5](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-5.html) · [TypeScript 5.6](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-6.html) · [TypeScript 5.7](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-7.html)

## 2025 — проверка return и режимы модулей

В **5.8** компилятор стал отдельно проверять ветки тернарного выражения непосредственно в `return` по объявленному типу результата. Раньше ветка с `any` могла скрыть неверный тип второй ветки.

```ts
declare const legacyCount: any; // Результат нетипизированного старого модуля.

function count(fromCache: boolean): number {
  // @ts-expect-error Вторая ветка должна вернуть число.
  return fromCache ? legacyCount : '0';
}
```

В **5.9** появился `module: "node20"` с фиксированными правилами Node.js 20. `nodenext` следует за развитием Node.js. Компилятор также начал принимать `import defer` в режимах `esnext` и `preserve`. Для запуска этого синтаксиса нужна поддержка в среде или сборщике. [TypeScript 5.8](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-8.html) · [TypeScript 5.9](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-9.html)

## 2026 — новые настройки и нативный компилятор

**TypeScript 6.0** поменял ряд настроек по умолчанию. `strict` и `noUncheckedSideEffectImports` включены, `module` — `esnext`, `target` в 6.0 — `es2025`, `types` — пустой список. При использовании `tsconfig.json` корнем исходников по умолчанию становится папка конфига. Поэтому при обновлении могут пропасть глобальные типы тестов или Node.js, а `dist/index.js` может переехать в `dist/src/index.js`. `baseUrl` и `moduleResolution: "node10"` объявили устаревшими перед переходом на 7.0. [Настройки TypeScript 6.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html#breaking-changes-and-deprecations-in-typescript-60)

**TypeScript 7.0** перевёл `tsc` на Go. Изменились реализация компилятора, скорость проверки и интеграция с редакторами через LSP. Инструменты, которые встраивают старый JavaScript Compiler API, требуют отдельной проверки совместимости. На 6 декабря 2026 года стабильный релиз в npm — `7.0.2`, а `7.1` доступен как кандидат в релиз. [Анонс TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) · [TypeScript 7.1 RC](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/)

## Импорты и настройки проекта

| Как запускается код | Что согласовать |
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

`target` задаёт уровень синтаксиса для вывода `tsc`. `lib` описывает доступные компилятору API. Например, наличие декларации `Array.prototype.toSorted` само по себе не добавляет этот метод в старую среду. [Выбор настроек модулей](https://www.typescriptlang.org/docs/handbook/modules/guides/choosing-compiler-options.html) · [Модули в JavaScript](javascript-modern.md#es-модули)

## Как обновить проект с TypeScript 2020 года

1. **Зафиксируй исходную конфигурацию.** Сверь версию TypeScript в проекте, CI и редакторе. Сохрани текущий результат проверки и эффективный `tsconfig`, включая значения из `extends`.
2. **Проверь, кто собирает и запускает код.** Уточни `module`, `moduleResolution`, `target`, `lib` и `types`. Для прямого запуска в Node.js проверь расширения импортов. Если после обновления меняется дерево `dist`, задай `rootDir` явно.
3. **Меняй типы с учётом смысла данных.** При новых ошибках проверь ветки с отсутствующим ключом, пустым значением и входными данными из API. Включай `noUncheckedIndexedAccess` и `exactOptionalPropertyTypes` по одному, чтобы видеть, что обнаруживает каждый флаг.
4. **Прогони проверку, сборку и тесты.** Перед переходом на нативный компилятор проверь совместимость плагинов, языкового сервера и инструментов, которые используют Compiler API. Для библиотеки дополнительно проверь сгенерированные `.d.ts` в проекте-потребителе.

Эти команды можно выполнить до и после обновления зависимости, чтобы сравнить настройки и диагностику:

```sh
npx tsc --version
npx tsc --showConfig -p tsconfig.json
npx tsc --noEmit -p tsconfig.json
```

[Справочник TSConfig](https://www.typescriptlang.org/tsconfig/) · [Обновление JavaScript](javascript-modern.md#как-обновить-проект-с-es2020) · [Инструменты фронтенда](tooling.md)
