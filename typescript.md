<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Типы и вывод типов](#типы-и-вывод-типов)
- [Интерфейсы](#интерфейсы)
- [Объекты, объединения и сужение типов](#объекты-объединения-и-сужение-типов)
- [Классы](#классы)
- [Классы и implements](#классы-и-implements)
- [Обобщения и ограничения](#обобщения-и-ограничения)
- [Проверка внешних данных](#проверка-внешних-данных)
- [Настройки и версии](#настройки-и-версии)

<!-- END contents -->

# TypeScript для фронтенда

TypeScript проверяет типы до запуска. В рантайме работают значения JavaScript. Ответ API, данные формы и содержимое `localStorage` необходимо проверять на границе приложения, если их форма влияет на корректность.

[Хронология TypeScript с 2020 года](typescript-versions.md)

## Типы и вывод типов

Аннотация `: Тип` задаёт допустимое значение переменной, параметра или результата функции. Если тип понятен из выражения, TypeScript обычно выводит его сам.

```ts
const title: string = 'Кружка';
let quantity = 2; // TypeScript выводит number
const inStock: boolean = quantity > 0;
const prices: number[] = [500, 1200];

function total(prices: number[]): number {
  return prices.reduce((sum, price) => sum + price, 0);
}
```

`type` даёт имя типу. Оператор `|` объединяет допустимые варианты, а строковый литерал задаёт одно конкретное значение. В кортеже тип элемента зависит от его позиции.

```ts
type ProductId = string | number;
type StockStatus = 'in-stock' | 'sold-out';
type CartLine = [productId: ProductId, quantity: number];

const line: CartLine = ['mug', 2];
const stockStatus: StockStatus = 'in-stock';
```

Тип `void` часто используют для функций, которые ничего не возвращают. Значение `unknown` нужно сузить перед использованием, а `any` отключает проверку операций с этим значением.

## Интерфейсы

`interface` описывает форму объекта, включая его свойства и методы. `?` обозначает необязательное свойство, а `readonly` запрещает присваивать полю новое значение через ссылку этого типа.

```ts
interface ProductSummary {
  readonly id: string;
  title: string;
  description?: string;
}

interface PricedProduct extends ProductSummary {
  priceInCents: number;
}

const mug: PricedProduct = {
  id: 'mug',
  title: 'Кружка',
  priceInCents: 500,
};
```

`PricedProduct` включает поля `ProductSummary` и добавляет цену. При `strictNullChecks` у `mug.description` тип `string | undefined`, потому что свойство может отсутствовать.

Для описания формы объекта подходят и `interface`, и `type`. Одноимённые декларации `interface` могут объединяться. Через `type` можно дать имя объединению, кортежу или условному типу.

## Объекты, объединения и сужение типов

Сужение типов (narrowing) позволяет TypeScript уточнить вариант по проверке во время выполнения. В этом примере каждый вариант объекта имеет своё литеральное значение `status`, поэтому внутри каждой ветки `switch` доступны поля этого варианта.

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

## Классы

TypeScript проверяет типы полей, аргументов конструктора и методов класса. Класс доступен во время выполнения как конструктор, а его имя в аннотации обозначает тип экземпляра.

```ts
class Counter {
  readonly label: string;
  private count = 0;

  constructor(label: string) {
    this.label = label;
  }

  increment(): number {
    this.count += 1;
    return this.count;
  }
}

const cartCounter: Counter = new Counter('Корзина');
cartCounter.increment(); // 1
```

Публичные поля и методы доступны снаружи класса. TypeScript разрешает обращаться к `private` только внутри класса, а к `protected` ещё и внутри классов-наследников. Для приватности во время выполнения в JavaScript есть поля с `#`, например `#count`.

[Поля, методы и наследование в JavaScript](classes.md)

## Классы и implements

`implements` проверяет, что экземпляры класса соответствуют интерфейсу. В примере компилятор проверяет, что у `MemoryCart` есть публичный метод `add` с совместимой сигнатурой. Тип параметра метода указывается в самом классе.

```ts
interface Cart {
  add(productId: string): void;
}

class MemoryCart implements Cart {
  private items: string[] = [];

  add(productId: string): void {
    this.items.push(productId);
  }
}

const cart: Cart = new MemoryCart();
cart.add('mug');
```

Если убрать `add` из `MemoryCart`, компилятор сообщит об ошибке в объявлении класса. `implements` действует при проверке типов. `extends` между классами передаёт наследнику поля и методы базового класса. Объект с подходящей формой тоже можно присвоить переменной типа `Cart`, даже если он создан обычным литералом.

## Обобщения и ограничения

Дженерик (обобщение) принимает один или несколько параметров типа. В `first<T>` один и тот же `T` связывает тип элемента массива с типом результата. Компилятор обычно выводит `T` из аргумента, а при необходимости его можно указать явно.

```ts
function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}

const firstPrice = first([500, 1200]); // number | undefined
const firstTitle = first(['Кружка', 'Тарелка']); // string | undefined
const empty = first<string>([]); // string | undefined
```

Ограничение `T extends { id: string }` позволяет обращаться к `id` внутри функции. При этом результат сохраняет конкретный тип элемента со всеми его полями. `undefined` учитывает случай, когда подходящего элемента нет.

```ts
function byId<T extends { id: string }>(
  items: readonly T[],
  id: string,
): T | undefined {
  return items.find(item => item.id === id);
}

const products = [{ id: 'mug', title: 'Кружка', priceInCents: 500 }];
const price = byId(products, 'mug')?.priceInCents; // number | undefined
```

Параметры типа можно объявлять и у интерфейсов, и у классов. В `MemoryStore<T>` один `T` задаёт тип элемента при записи и чтении. `implements Store<T>` проверяет оба метода.

```ts
interface Store<T> {
  set(id: string, value: T): void;
  get(id: string): T | undefined;
}

class MemoryStore<T> implements Store<T> {
  private values = new Map<string, T>();

  set(id: string, value: T): void {
    this.values.set(id, value);
  }

  get(id: string): T | undefined {
    return this.values.get(id);
  }
}

const stock = new MemoryStore<number>();
stock.set('mug', 2);
const remaining = stock.get('mug'); // number | undefined
```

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

- `satisfies` проверяет соответствие выражения типу, сохраняя выведенный тип самого выражения, например при описании конфигурации маршрутов.
- `strict` даёт более строгие проверки, в том числе `null`, `undefined` и переменной `catch`. `noUncheckedIndexedAccess` добавляет `undefined` при доступе по индексу, если наличие значения не известно.
- `target` влияет на преобразование синтаксиса, `lib` описывает доступные API, `module` и `moduleResolution` согласуются со сборщиком или Node.js. Наличие типа в `lib` не добавляет полифил. Проверку можно запускать отдельно через `tsc --noEmit`.
- TypeScript 4.9 добавил `satisfies`, серия 5.x принесла `const`-параметры типов, новую модель декораторов и `moduleResolution: "bundler"`. TypeScript 7.0 выпустил нативный `tsc` на Go. Интеграции, использующие прежний JavaScript Compiler API, нужно сверять с документацией миграции.

[Основные типы](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) · [Сужение типов](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [Классы](https://www.typescriptlang.org/docs/handbook/2/classes.html) · [Дженерики](https://www.typescriptlang.org/docs/handbook/2/generics.html) · [TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)
