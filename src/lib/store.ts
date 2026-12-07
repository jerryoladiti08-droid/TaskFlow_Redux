import { combineReducers, configureStore } from "@reduxjs/toolkit";
import tasksReducer from "./features/tasks/tasksSlice";
import { api } from './querypostSlice'

const rootReducer = combineReducers({
  tasks: tasksReducer,
  [api.reducerPath]: api.reducer,
});


export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
        middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(api.middleware),

  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = AppStore["dispatch"];
