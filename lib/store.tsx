import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./feature/CounterSlice";

export const store = configureStore({
  reducer: counterReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type appDispatch = typeof store.dispatch;
