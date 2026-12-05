<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Подсказка для преобразования](#подсказка-для-преобразования)
- [Методы по умолчанию](#методы-по-умолчанию)

<!-- END contents -->

# Преобразование объекта к примитиву

Когда операции нужен примитив, JavaScript использует внутренний алгоритм ToPrimitive. Например, он применяется при сложении и при преобразовании вычисляемого ключа свойства.

## Подсказка для преобразования

Сначала механизм проверяет `object[Symbol.toPrimitive]`. Когда метод есть, он получает подсказку `'string'`, `'number'` или `'default'` и должен вернуть примитив. Возврат объекта вызывает `TypeError`.

```js
const temperature = {
  celsius: 21,
  [Symbol.toPrimitive](hint) {
    return hint === 'string' ? `${this.celsius} °C` : this.celsius;
  },
};

console.log(String(temperature)); // '21 °C'
console.log(+temperature); // 21
```

## Методы по умолчанию

У обычного объекта при строковой подсказке движок пробует `toString`, затем `valueOf`. При числовой — сначала `valueOf`, затем `toString`. Методы, которые отсутствуют или возвращают объект, пропускаются. Если ни один не даёт примитив, операция выбрасывает `TypeError`. При подсказке `'default'` обычные объекты ведут себя как при числовой; у `Date` есть собственное правило.

Приведение к `boolean` не вызывает эти методы. Обычный объект является truthy даже при отсутствии свойств.

[Типы данных](types.md) · [Symbol.toPrimitive в MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive)
