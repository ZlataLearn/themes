<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Объекты, объединения и сужение типов](#объекты-объединения-и-сужение-типов)
- [Обобщения и ограничения](#обобщения-и-ограничения)
- [Проверка внешних данных](#проверка-внешних-данных)
- [Настройки и версии](#настройки-и-версии)

<!-- END contents -->

# TypeScript для фронтенда

TypeScript проверяет типы до запуска. В рантайме работают значения JavaScript. Ответ API, данные формы и содержимое `localStorage` необходимо проверять на границе приложения, если их форма влияет на корректность.

[Хронология TypeScript с 2020 года](typescript-versions.md)

## Объекты, объединения и сужение типов

`interface` и `type` описывают форму объекта. `interface` допускает объединение одноимённых деклараций, а `type` позволяет дать имя объединению, кортежу или условному типу. Сужение типов (narrowing) позволяет TypeScript уточнить вариант по проверке во время выполнения.

```ts
type LoadState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

function describe(state: LoadState<string[]>): string {
  switch (state.status) {
    case 'loading': return 'Загрузка';
    case 'success': return `Записей: ${state.data.length}`;
    case 'error': return state.message;
  }
}
```

Такое объединение называют discriminated union (размеченное объединение). Оно позволяет представить допустимые состояния экрана без нескольких несогласованных флагов.

## Обобщения и ограничения

```ts
function byId<T extends { id: string }>(items: readonly T[], id: string): T | undefined {
  return items.find(item => item.id === id);
}
```

Обобщение (generic) сохраняет конкретный тип найденного элемента. Ограничение `extends` гарантирует поле `id`. Возможность отсутствия результата явно выражена в возвращаемом типе. `satisfies` проверяет соответствие выражения типу, сохраняя выведенный тип самого выражения, например при описании конфигурации маршрутов.

## Проверка внешних данных

```ts
type Product = { title: string; cents: number };

function isProduct(value: unknown): value is Product {
  return typeof value === 'object' && value !== null &&
    'title' in value && typeof value.title === 'string' &&
    'cents' in value && typeof value.cents === 'number' &&
    Number.isSafeInteger(value.cents) && value.cents >= 0;
}
```

Начинайте с `unknown`. Проверка `value is Product` помогает компилятору сузить тип, а за правильность самой проверки отвечает код функции. Для сложных схем удобно использовать валидатор данных. Приведение `as Product` не проверяет ответ сервера.

## Настройки и версии

- `strict` даёт более строгие проверки, в том числе `null`, `undefined` и переменной `catch`. `noUncheckedIndexedAccess` добавляет `undefined` при доступе по индексу, если наличие значения не известно.
- `target` влияет на преобразование синтаксиса, `lib` описывает доступные API, `module` и `moduleResolution` согласуются со сборщиком или Node.js. Наличие типа в `lib` не добавляет полифил. Проверку можно запускать отдельно через `tsc --noEmit`.
- TypeScript 4.9 добавил `satisfies`, серия 5.x принесла `const`-параметры типов, новую модель декораторов и `moduleResolution: "bundler"`. TypeScript 7.0 выпустил нативный `tsc` на Go. Интеграции, использующие прежний JavaScript Compiler API, нужно сверять с документацией миграции.

[TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) · [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)
