import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import rootSaga from "../store/sagas";

import authReducer from "./slice/authSlice";

//front
import Layout from "../store/layout/reducer";

//Auth
import forgetPassword from "../store/auth/forgetpwd/reducer";
import login from "../store/auth/login/reducer";
import profile from "../store/auth/profile/reducer";
import account from "../store/auth/register/reducer";

const sagaMiddleware = createSagaMiddleware();
const store = configureStore({
  reducer: {
    auth: authReducer,
    Layout,
    forgetPassword,
    login,
    profile,
    account,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export default store;
