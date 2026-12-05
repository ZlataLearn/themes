<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Поля, методы и аксессоры](#поля-методы-и-аксессоры)
- [Наследование и super](#наследование-и-super)

<!-- END contents -->

# Классы JavaScript

`class` описывает конструктор, его методы и поля. Публичные методы экземпляра объявлены на прототипе, публичные поля создаются на экземплярах. Статические методы и поля принадлежат самому классу.

## Поля, методы и аксессоры

```js
class Counter {
  static create() {
    return new Counter();
  }

  #count = 0;

  get value() {
    return this.#count;
  }

  increment() {
    this.#count += 1;
  }
}

const counter = Counter.create();
counter.increment();
console.log(counter.value); // 1
```

Приватное поле `#count` доступно только коду соответствующего класса. Поля `#name`, публичные поля и статические блоки стандартизованы в ES2022. `get` и `set` задают поведение при чтении и записи свойства. Стрелочная функция, записанная в поле экземпляра, создаётся отдельно для каждого экземпляра и захватывает `this`.

## Наследование и super

```js
class Animal {
  constructor(name) {
    this.name = name;
  }

  describe() {
    return this.name;
  }
}

class Cat extends Animal {
  constructor(name, indoor) {
    super(name);
    this.indoor = indoor;
  }

  describe() {
    return `Кот: ${super.describe()}`;
  }
}

const cat = new Cat('Dobby', true);
console.log(cat.describe()); // 'Кот: Dobby'
console.log(cat instanceof Animal); // true
```

В конструкторе наследника `super()` выполняют до обращения к `this`. `super.describe()` вызывает родительский метод для текущего экземпляра. При использовании класса его тело выполняется в строгом режиме. Объявление класса подчиняется TDZ, а сам класс вызывают через `new`.

[Конструкторы](constructors.md) · [Прототипы](prototype.md) · [Классы в MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)
