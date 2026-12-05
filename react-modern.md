<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [React 18](#react-18)
- [React 19 и формы](#react-19-и-формы)
- [React 19.2, 19.3 и Compiler](#react-192-193-и-compiler)
- [Серверный рендеринг и Server Components](#серверный-рендеринг-и-server-components)

<!-- END contents -->

# React 18 и 19

React 18 добавил новые способы планирования рендера и обновил точку входа. React 19 расширил API форм, refs и чтения асинхронных данных. Хуки, чистый рендер и правила ключей остаются основой.

[Хронология версий React с 16.8](react-versions.md)

## React 18

- `createRoot` запускает клиентское приложение. `hydrateRoot` подключает React к HTML, подготовленному на сервере.
- Automatic batching группирует больше обновлений, в том числе в промисах и таймерах. Состояние внутри обработчика остаётся снимком одного рендера.
- Transition помечает обновление как менее срочное, например пересчёт тяжёлого списка при вводе. Значение самого управляемого поля должно обновляться сразу. `useDeferredValue` позволяет отложить обновление зависимого UI.
- `Suspense` показывает fallback при ожидании кода через `lazy` или данных из совместимого источника. Обычный запрос, начатый в `useEffect`, сам по себе границу не активирует.
- `useId` генерирует ID для связей в DOM, например `label` с `input`, при серверном и клиентском рендере. Для ключей нужны идентификаторы данных.

## React 19 и формы

`useActionState` хранит результат действия и состояние ожидания, `useFormStatus` сообщает статус родительской формы, а `useOptimistic` позволяет временно показать ожидаемый результат операции. Ошибки и фактический результат всё равно поступают из действия.

```jsx
import { useActionState } from 'react';

async function saveNote(_previous, formData) {
  const note = String(formData.get('note') ?? '').trim();
  if (!note) return { message: 'Введите текст' };

  try {
    const response = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ note }),
    });
    return { message: response.ok ? 'Сохранено' : 'Не удалось сохранить' };
  } catch {
    return { message: 'Ошибка соединения' };
  }
}

export function NoteForm() {
  const [state, action, pending] = useActionState(saveNote, { message: '' });
  return (
    <form action={action}>
      <label>Заметка <input name="note" required /></label>
      <button disabled={pending}>Сохранить</button>
      <p role="status">{state.message}</p>
    </form>
  );
}
```

Пример предполагает, что сервер реализует `/api/notes`. Успешное завершение action-функции сбрасывает неуправляемые поля формы. Если черновик должен сохраниться при ответе с ошибкой, храните текст в управляемом поле. При работе с серверной функцией сервер должен отдельно проверить данные и права.

## React 19.2, 19.3 и Compiler

- React 19.2 добавил `useEffectEvent` и `<Activity>`. `Activity` может скрывать часть интерфейса, сохраняя её состояние. При скрытии React очищает эффекты, при повторном показе запускает их снова.
- React 19.3 стабилизировал `<ViewTransition>` для переходов UI и refs для явных `<Fragment>`. Эти API требуют соответствующей версии React. Переход через `<ViewTransition>` зависит от поддержки браузерного View Transition API.
- React Compiler 1.0 оптимизирует компоненты и хуки при сборке, когда проект его подключает. Ручная мемоизация остаётся доступной для случаев, где она нужна.

## Серверный рендеринг и Server Components

SSR (server-side rendering) даёт HTML на сервере, после чего гидратация подключает клиентские компоненты к разметке. React Server Components выполняются в серверной среде и передают результат через протокол, который обслуживает фреймворк. В клиентских компонентах используются состояние, эффекты и события. Строка `'use client'` отмечает границу клиентского модульного дерева в совместимом фреймворке. Серверный компонент сам по себе не является обычной точкой входа Vite SPA.

[React 18](https://react.dev/blog/2022/03/29/react-v18) · [React 19](https://react.dev/blog/2024/12/05/react-19) · [React 19.2](https://react.dev/blog/2025/10/01/react-19-2) · [React 19.3](https://react.dev/blog/2026/09/09/react-19-3) · [React Compiler](https://react.dev/blog/2025/10/07/react-compiler-1)
