<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Преобразование коллекции](#преобразование-коллекции)
- [Функция, которая возвращает функцию](#функция-которая-возвращает-функцию)

<!-- END contents -->

# Функции высшего порядка

Функция высшего порядка (higher-order function) принимает функцию, возвращает её или делает и то и другое. Колбек (callback) — функция, переданная другой функции. Колбек может выполняться синхронно, как в `map`.

## Преобразование коллекции

```js
const products = [{ title: 'Чай', inStock: true }, { title: 'Кофе', inStock: false }];
const available = products.filter(product => product.inStock).map(product => product.title);
console.log(available); // ['Чай']
```

`filter` вызывает предикат для элементов, `map` строит массив результатов преобразования. Сами методы относятся к функциям высшего порядка. Вызов `parseInt` принимает второй аргумент — основание, поэтому для преобразования массива строк передавайте `value => Number.parseInt(value, 10)`.

## Функция, которая возвращает функцию

```js
const greaterThan = minimum => value => value > minimum;
console.log([1, 4, 9].filter(greaterThan(3))); // [4, 9]
```

Внутренняя функция использует `minimum` через [замыкание](closure.md). На этом же принципе строятся обёртки для логирования, `debounce` и частичное применение аргументов. В React надо учитывать, что очередное создание функции даёт новую ссылку. Значение этого различия разбирается в [useCallback](react-useCallback.md).

[MDN о функциях](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)
