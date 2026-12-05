<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Создание и цепочки](#создание-и-цепочки)
- [Композиция](#композиция)
- [Работа со старым callback API](#работа-со-старым-callback-api)

<!-- END contents -->

# Промисы

`Promise` представляет будущий результат. Есть три состояния: `pending`, `fulfilled` и `rejected`. После перехода в `fulfilled` или `rejected` состояние уже не меняется. Если вызвать `resolve` с другим промисом, внешний промис примет его будущий результат и до этого может оставаться `pending`.

## Создание и цепочки

```js
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

wait(10)
  .then(() => 'готово')
  .then(result => console.log(result));
```

Executor в `new Promise(executor)` вызывается синхронно. Обработчики `then`, `catch` и `finally` планируются как микрозадачи. `then` возвращает новый промис. Возвращённое из обработчика значение становится его результатом, исключение отклоняет его, а возвращённый промис позволяет цепочке дождаться следующей операции.

`catch` обрабатывает отклонение и может восстановить цепочку, вернув значение. `finally` выполняет очистку при обоих исходах и обычно пропускает прежний результат или причину ошибки дальше. Если `finally` сам выбрасывает ошибку или возвращает отклонённый промис, причина меняется.

## Композиция

| Метод | Итог |
| --- | --- |
| `Promise.all(iterable)` | Все успешные результаты в исходном порядке или первое отклонение |
| `Promise.allSettled(iterable)` | Все исходы с полем `status`, в исходном порядке |
| `Promise.any(iterable)` | Первый успех или `AggregateError`, если успешных результатов нет |
| `Promise.race(iterable)` | Первый завершившийся исход; пустой iterable оставляет промис в `pending` |

Методы принимают [итерируемые значения](iterators.md), в том числе [генераторы](generators.md). Они наблюдают за результатами уже запущенной работы. Отклонение `Promise.all` не отменяет остальные операции. Отмену поддерживает исходный API, например `fetch` через `AbortSignal`.

## Работа со старым callback API

```js
function readText(readFile, filename) {
  return new Promise((resolve, reject) => {
    readFile(filename, 'utf8', (error, text) => {
      if (error) reject(error);
      else resolve(text);
    });
  });
}
```

Такое преобразование называют промисификацией. В Node.js для файлов обычно сразу импортируют `readFile` из `node:fs/promises`. Если результат и функции разрешения нужны в разных местах, `Promise.withResolvers()` возвращает `{ promise, resolve, reject }`. Для вызова функции с единым промис-интерфейсом, включая синхронный `throw`, существует `Promise.try(fn)`. Перед использованием новых API проверьте целевые среды.

[Асинхронные функции](async_async_fn.md) · [Обработка ошибок](errors.md) · [Справочник Promise в MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
