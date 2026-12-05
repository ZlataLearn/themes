<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Вызов метода и обычный вызов](#вызов-метода-и-обычный-вызов)
- [call, apply и bind](#call-apply-и-bind)
- [Лексический this](#лексический-this)
- [Задание из исходного конспекта](#задание-из-исходного-конспекта)

<!-- END contents -->

# Значение this

В обычной функции значение `this` определяется способом вызова. В стрелочной — оно берётся из внешнего окружения, где создана функция.

## Вызов метода и обычный вызов

```js
'use strict';

const order = {
  id: 8,
  getId() { return this?.id; },
};

console.log(order.getId()); // 8
const getId = order.getId;
console.log(getId()); // undefined
```

При `order.getId()` объект слева от точки становится `this`. Если извлечь метод и вызвать его как обычную функцию, в строгом режиме `this` равен `undefined`, в нестрогом — `globalThis`. В ES-модуле верхнеуровневый `this` равен `undefined`.

## call, apply и bind

```js
'use strict';

function describe(prefix, suffix) {
  return `${prefix}${this.id}${suffix}`;
}

const order = { id: 8 };
console.log(describe.call(order, '#', '!')); // '#8!'
console.log(describe.apply(order, ['#', '!'])); // '#8!'
const label = describe.bind(order, '#');
console.log(label('!')); // '#8!'
```

`call` перечисляет аргументы, `apply` принимает массивоподобный объект. `bind` возвращает новую функцию, может заранее привязать аргументы и полезен при передаче метода как колбека. Если обычную связанную функцию можно использовать как [конструктор](constructors.md), `new` создаст свой `this` и проигнорирует закреплённый.

## Лексический this

Стрелка читает `this` из окружающей области. `call`, `apply` и `bind` не заменяют его. В [классовом компоненте](react-components-classes.md) стрелочное поле может сохранять ссылку на экземпляр для обработчика события.

## Задание из исходного конспекта

Что будет в `answers`, если код выполняется в классическом браузерном скрипте без строгого режима?

```js
const other = { name: 'other' };
const object = {
  arrow: () => this,
  method() { return this; },
};
const boundArrow = object.arrow.bind(object);
const boundMethod = object.method.bind(object);
const answers = [
  object.arrow(), object.arrow.call(other),
  object.method(), object.method.call(other),
  boundArrow(), boundArrow.call(other),
  boundMethod(), boundMethod.call(other),
];
```

[Строгий режим](strict_mode.md) · [this в MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)
