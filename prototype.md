<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Создание и чтение прототипа](#создание-и-чтение-прототипа)
- [Собственные и унаследованные свойства](#собственные-и-унаследованные-свойства)

<!-- END contents -->

# Прототипное наследование

При чтении свойства JavaScript сначала ищет его в самом объекте. Если собственного свойства нет, поиск продолжается по цепочке прототипов до `null`. Прототип содержит общие данные и методы, доступные нескольким объектам.

## Создание и чтение прототипа

```js
const common = { format() { return this.name.toUpperCase(); } };
const item = Object.create(common);
item.name = 'чай';

console.log(Object.getPrototypeOf(item) === common); // true
console.log(item.format()); // 'ЧАЙ'
console.log(Object.hasOwn(item, 'format')); // false
console.log('format' in item); // true
```

Свойство `Constructor.prototype` участвует в создании экземпляров через `new`. Сам прототип экземпляра доступен через `Object.getPrototypeOf`. У объектов может не быть прототипа, например после `Object.create(null)`. Исторический аксессор `__proto__` существует ради совместимости. При создании нового объекта с заданным прототипом используйте `Object.create`.

## Собственные и унаследованные свойства

Используйте `Object.hasOwn(object, key)`, чтобы проверить только собственное свойство. Для старых сред эквивалентная проверка — `Object.prototype.hasOwnProperty.call(object, key)`. Вызов `object.hasOwnProperty` зависит от прототипа и одноимённых свойств самого объекта.

Запись через `object.key` обычно создаёт или обновляет собственное свойство. Унаследованный сеттер может перехватить запись, а унаследованное свойство только для чтения способно её заблокировать.

[Конструкторы](constructors.md) · [Классы](classes.md) · [Цепочка прототипов в MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain)
