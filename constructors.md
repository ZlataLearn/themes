<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Как работает new](#как-работает-new)
- [Как устроено наследование функций](#как-устроено-наследование-функций)

<!-- END contents -->

# Конструкторы JavaScript

Оператор `new` может вызывать обычные функции-конструкторы и классы. Стрелочные функции, методы в короткой записи и асинхронные функции через `new` не вызываются.

## Как работает new

Для обычной функции `new` создаёт объект и передаёт его в `this`. Если `Constructor.prototype` — объект, он становится прототипом экземпляра. Если функция возвращает объект, результатом выражения становится этот объект. Возвращённый примитив игнорируется.

```js
function Animal(species, age) {
  this.species = species;
  this.age = age;
}

Animal.prototype.grow = function () {
  this.age += 1;
};

const dobby = new Animal('cat', 4);
dobby.grow();
console.log(dobby.age); // 5
console.log(dobby instanceof Animal); // true
```

`instanceof` обычно проверяет, встречается ли текущий `Animal.prototype` в цепочке прототипов объекта. Существующие экземпляры сохранят старый прототип, если заменить `Animal.prototype` целиком. Метод проверки можно переопределить через `Symbol.hasInstance`, а для массивов из разных окон надёжнее `Array.isArray`.

## Как устроено наследование функций

```js
function Cat(age) {
  Animal.call(this, 'cat', age);
}

Cat.prototype = Object.create(Animal.prototype, {
  constructor: { value: Cat, writable: true, configurable: true },
});
```

`Animal.call` инициализирует свойства, а `Object.create` выстраивает цепочку методов. Для нового объектно-ориентированного кода можно использовать `class Cat extends Animal` с `super('cat', age)`. Для части задач достаточно фабрики, которая возвращает объект.

[Прототипное наследование](prototype.md) · [Классы](classes.md) · [new в MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new)
