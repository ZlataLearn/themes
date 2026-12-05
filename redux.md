<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Когда использовать Redux](#когда-использовать-redux)
- [Store, slice и подписка](#store-slice-и-подписка)
- [Middleware и асинхронность](#middleware-и-асинхронность)
- [RTK Query](#rtk-query)
- [Как читать старый код](#как-читать-старый-код)

<!-- END contents -->

# Redux и Redux Toolkit

Redux хранит общее состояние в store (хранилище). UI отправляет action (действие), store вызывает reducer (функцию обновления), а подписчики получают новое состояние. Redux Toolkit (RTK) — официальный способ писать Redux-приложения. React-Redux связывает Redux с React.

## Когда использовать Redux

Локальное состояние поля или открытого меню удобно держать рядом с компонентом. Контекст подходит для передачи темы, языка или зависимостей. Redux помогает, когда много частей приложения изменяют общие клиентские данные и нужно отслеживать действия, читать состояние по селекторам и централизовать правила обновления. Данные API относятся к серверному состоянию. Если нужен кэш запросов, подойдёт RTK Query или отдельный инструмент вроде TanStack Query.

## Store, slice и подписка

```jsx
import { configureStore, createSlice } from '@reduxjs/toolkit';
import { Provider, useDispatch, useSelector } from 'react-redux';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { count: 0 },
  reducers: {
    itemAdded(state) {
      state.count += 1;
    },
  },
});

const store = configureStore({ reducer: { cart: cartSlice.reducer } });

function Cart() {
  const count = useSelector(state => state.cart.count);
  const dispatch = useDispatch();
  return <button onClick={() => dispatch(cartSlice.actions.itemAdded())}>{count}</button>;
}

export function App() {
  return <Provider store={store}><Cart /></Provider>;
}
```

`createSlice` создаёт редьюсер и функции для создания действий. Внутри RTK запись `state.count += 1` меняет черновик Immer. RTK строит новый снимок с сохранением ссылок на неизменившиеся части. Редьюсер остаётся синхронным и чистым, а существующие данные нельзя мутировать вне Immer. `useSelector` по умолчанию сравнивает результаты через `===`. Для производных массивов и объектов может понадобиться мемоизированный селектор `createSelector`.

## Middleware и асинхронность

Middleware видит отправляемые действия до редьюсера. Thunk включён в `configureStore` по умолчанию. Thunk — функция с доступом к `dispatch` и `getState`. `createAsyncThunk` создаёт действия `pending`, `fulfilled` и `rejected` для пользовательского асинхронного процесса. Для реакции на действия и изменения состояния можно использовать listener middleware.

## RTK Query

`createApi` описывает транспорт, операции чтения и записи, ключи кэша и правила инвалидирования. После мутации запросы с затронутыми тегами могут обновиться. Аргументы запроса участвуют в ключе кэша, а несколько компонентов могут пользоваться одним результатом.

```js
import { configureStore } from '@reduxjs/toolkit';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api/' }),
  tagTypes: ['Products'],
  endpoints: build => ({
    getProducts: build.query({ query: () => 'products', providesTags: ['Products'] }),
    addProduct: build.mutation({
      query: product => ({ url: 'products', method: 'POST', body: product }),
      invalidatesTags: ['Products'],
    }),
  }),
});

export const { useGetProductsQuery, useAddProductMutation } = productsApi;
export const store = configureStore({
  reducer: { [productsApi.reducerPath]: productsApi.reducer },
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(productsApi.middleware),
});
```

В приложении этот store передаётся в `<Provider>`. Компонент читает `data`, `isLoading`, `isFetching` и `error` из `useGetProductsQuery()`. Для клиентского UI нет необходимости дублировать данные запроса в обычном slice.

## Как читать старый код

`createStore`, `combineReducers`, `connect(mapStateToProps, mapDispatchToProps)` и ручные константы действий всё ещё встречаются. `connect` поддерживается и полезен для классов. Для функций обычно подходят `useSelector` и `useDispatch`. В TypeScript типы `RootState` и `AppDispatch` выводятся из store, а типизированные хуки можно создать через `.withTypes()` в React-Redux 9.1 и новее.

[Redux Quick Start](https://redux.js.org/tutorials/quick-start) · [RTK Query](https://redux.js.org/toolkit/rtk-query/overview) · [React-Redux и TypeScript](https://react-redux.js.org/using-react-redux/usage-with-typescript)
