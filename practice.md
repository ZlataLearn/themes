<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Объекты](#объекты)
  - [Неглубокое копирование](#неглубокое-копирование)
  - [Глубокое копирование](#глубокое-копирование)
  - [Глубокая проверка эквивалентности](#глубокая-проверка-эквивалентности)
  - [`defineProperty`](#defineproperty)
- [Замыкания](#замыкания)
  - [Сумма двух чисел](#сумма-двух-чисел)
- [Контекст](#контекст)
  - [Список ключей объекта](#список-ключей-объекта)
- [Функции высшего порядка](#функции-высшего-порядка)
  - [Логгер](#логгер)
- [Конструкторы](#конструкторы)
  - [Счетчик](#счетчик)
  - [Счетчик + chaining](#счетчик--chaining)
- [Прототипы](#прототипы)
  - [toString объектов](#tostring-объектов)

<!-- END contents -->

# Практика

Практические задания по разным темам.

## Объекты

### Неглубокое копирование

Реализуйте функцию неглубокого копирования объектов. Она должна возвращать копию объекта, получая аргументом исходный объект. 

Пример использования:

```javascript
const object = {
  a: 'a',
  b: 'b',
  c: {
    ca: 'ca',
    cb: 'cb',
    cc: {
      key: 'value',
    }
  },
};
const newObject = copyObject(object);
console.log(newObject !== object); // true
console.log(newObject.c.cc !== object.c.cc); // false
console.log(newObject, object); // выведет одинаковые объекты
```

### Глубокое копирование

Реализуйте функцию глубокого копирования объектов. Она должна возвращать копию объекта, получая аргументом исходный объект. 

> Для этого упражнения ограничьтесь обычными объектами, массивами и примитивами без циклов. Проверьте `value !== null && typeof value === 'object'`, а массив определите через `Array.isArray`. В прикладном коде см. [ограничения `structuredClone`](objects.md#собственные-свойства-и-глубокое-копирование).

Пример использования:

```javascript
const object = {
  a: 'a',
  b: 'b',
  c: {
    ca: 'ca',
    cb: 'cb',
    cc: {
      key: 'value',
    }
  },
};
const newObject = copyObject(object);
console.log(newObject !== object); // true
console.log(newObject, object); // выведет одинаковые объекты
```

### Глубокая проверка эквивалентности

Реализуйте функцию проверки эквивалентности объектов. Она должна возвращать `true`, если два объекта одинаковые и `false` , если нет.

Пример использования:

```javascript
const object = { a: 'a' };
const otherObject = { a: 'a' };
console.log(isEqual(object, otherObject)); // true
```

### `defineProperty`

Есть объект `{ name: '', lastName: '' }`.

Добавьте свойство `fullName` этому объекту. При чтении оно должно соединять `name` и `lastName` (через пробел). При записи в него должно разбивать то, что записано, по пробелам и записывать в `name` и `lastName`.

> - Геттер и сеттер могут использовать `this`.
> - Строку можно разбить на массив методом `.split(divider)`

## Замыкания

### Сумма двух чисел

Реализуйте функцию, которая будет позволять складывать два числа в таком виде:

```javascript
sum(10)(30); // 40
```

## Контекст

### Список ключей объекта

Реализуйте функцию, которая для любого объекта (через контекст) будет отдавать массив с собственными перечисляемыми строковыми ключами:

```javascript
// Реализуйте getKeys перед вызовом.
const obj = { name: 'Dobby' };
getKeys.call(obj); // ['name']
```

## Функции высшего порядка

### Логгер

Реализуйте обёртку, которая логирует аргументы и результат синхронного вызова. Передайте исходный `this` через `Reflect.apply` и верните результат. Сравнение в примере рассчитано на простые объекты без циклов.

```javascript
const sum = withLogger((a, b, c) => {
  return a + b + c;
});

const s = sum(1, 2, 3);
/* 
  В лог попадет:
  Входные аргументы 1 2 3
  Результат 6
*/
console.log(s === 6); // true

// или

const objectsAreEqual = withLogger(function objectsAreEqual(left, right) {
  for (const key of Object.keys(left)) {
    if (!Object.hasOwn(right, key)) {
      return false;
    }
  }

  for (const key of Object.keys(right)) {
    if (!Object.hasOwn(left, key)) {
      return false;
    }

    const leftOne = left[key];
    const rightOne = right[key];

    if (leftOne !== rightOne) {
      if ([leftOne, rightOne].every(value => value !== null && typeof value === 'object')) {
        if (!objectsAreEqual(leftOne, rightOne)) {
          return false;
        }
      } else {
        return false;
      }
    }
  }

  return true;
});

const equal = objectsAreEqual(
  { a: 'a', b: false }, 
  { a: 'a', b: false }
);
/* 
  В лог попадет:
  Входные аргументы { a: 'a', b: false } { a: 'a', b: false }
  Результат true
*/
console.log(equal); // true
```

## Конструкторы

### Счетчик

Реализуйте конструктор `Counter`, который будет создавать объект, который можно будет использовать следующим образом:

```javascript
const counter = new Counter(); // или new Counter(10) для начального значения
counter.increment(); 
counter.increment();
counter.decrement();
console.log(counter.getValue()); // 1
counter.increment(100);
counter.decrement(4);
console.log(counter.getValue()); // 97
counter.reset();
console.log(counter.getValue()); // 0 или, если было, начальное значение
```

### Счетчик + chaining

Добавьте к счетчику из прошлого задания возможность чейнинга:

```javascript
const counter = new Counter(2);
counter.increment(10).decrement(5).getValue(); // 7
```

> Чейнинг должны поддерживать только методы кроме `getValue` 

## Прототипы

### toString объектов

Задайте собственный `toString` одному объекту или отдельному классу. Проверьте результат `String(value)`. Оставьте `Object.prototype` без изменений.
