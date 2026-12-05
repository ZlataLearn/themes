<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Инициализация React-приложения](#инициализация-react-приложения)
- [Точка входа](#точка-входа)

<!-- END contents -->

# React

React — библиотека для построения интерфейсов из компонентов. Компонент описывает результат для текущих props, state и context. React вычисляет новое дерево и при необходимости обновляет DOM.

## Инициализация React-приложения

Для учебного клиентского приложения подходит Vite. Для полноценного продукта, которому нужны маршрутизация, серверный рендеринг и загрузка данных на сервере, можно выбрать React-фреймворк. Create React App находится в режиме поддержки существующих проектов и снят с рекомендации для новых.

```sh
npm create vite@latest react-notes -- --template react
cd react-notes
npm install
npm run dev
```

Эти команды создают отдельный проект для запуска примеров. Этот репозиторий состоит из Markdown-конспектов и генератора оглавления.

## Точка входа

```jsx
import { createRoot } from 'react-dom/client';

function App() {
  return <h1>Каталог</h1>;
}

createRoot(document.getElementById('root')).render(<App />);
```

Для серверной разметки используется `hydrateRoot`, а фреймворк обычно вызывает этот API сам. `ReactDOM.render` относится к старым приложениям и удалён в React 19. Разметка выше предполагает наличие `<div id="root"></div>`.

[Компоненты](react-components-1.md) · [Что появилось в React 18 и 19](react-modern.md) · [Создание приложения в документации React](https://react.dev/learn/creating-a-react-app)
