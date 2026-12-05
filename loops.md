<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [while и do while](#while-и-do-while)
- [for со счётчиком](#for-со-счётчиком)
- [for in, for of и for await of](#for-in-for-of-и-for-await-of)
- [break и continue](#break-и-continue)

<!-- END contents -->

# Циклы

Цикл выполняет тело несколько раз. Условие, счётчик или перебираемая коллекция определяют, как перейти к следующей итерации и когда остановиться.

## while и do while

`while` проверяет условие перед каждой итерацией. `do...while` сначала выполняет тело и поэтому делает хотя бы одну итерацию.

```js
let attempts = 0;
do {
  attempts += 1;
} while (attempts < 3);
console.log(attempts); // 3
```

## for со счётчиком

Инициализация запускается один раз, условие проверяется перед каждой итерацией, а выражение шага выполняется после тела.

```js
for (let index = 0; index < 3; index += 1) {
  console.log(index); // 0, 1, 2
}
```

С `let` у каждой итерации своя привязка. Это важно, если колбек сохраняет значение через [замыкание](closure.md).

## for in, for of и for await of

`for...in` перечисляет строковые имена перечисляемых свойств, в том числе унаследованные. `for...of` берёт значения [iterable](iterators.md), например массива, строки или `Set`. Для собственных перечисляемых пар объекта используйте `Object.entries`.

```js
const product = { name: 'Чай', price: 2 };
for (const [key, value] of Object.entries(product)) {
  console.log(key, value);
}
```

`for await...of` ожидает очередной результат асинхронного iterable, например сообщения из потока.

## break и continue

`break` выходит из цикла, а `continue` пропускает оставшуюся часть текущей итерации. Для операций над массивом выбирайте между циклом и [методами массива](array_useful_methods.md) по ожидаемому результату и необходимости прерывать работу.
