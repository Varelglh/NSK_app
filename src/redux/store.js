import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import rootSaga from "../store/sagas";

import authReducer from "./slice/authSlice";
import cameraReducer from "./slice/cameraSlice";
import userReducer from "./slice/userSlice"; 
import channelReducer from "./slice/channelSlice";
import reportLiveReducer from "./slice/reportLiveSlice";
import dashboardReducer from "./slice/dashboardSlice";
import reportPatrolReducer from "./slice/reportPatrolSlice";
import reportInvestigationReducer from "./slice/reportInvestigationSlice";
import patrolScheduleReducer from "./slice/patrolScheduleSlice";
import investigationReducer from "./slice/investigationSlice"; 
import liveMonitoringReducer from "./slice/liveMonitoringSlice";

import Layout from "../store/layout/reducer";
import forgetPassword from "../store/auth/forgetpwd/reducer";
import login from "../store/auth/login/reducer";
import profile from "../store/auth/profile/reducer";
import account from "../store/auth/register/reducer";

const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: {
    auth: authReducer,
    camera: cameraReducer,
    user: userReducer,
    channel: channelReducer,
    reportLive: reportLiveReducer,
    dashboard: dashboardReducer,
    reportPatrol: reportPatrolReducer,
    reportInvestigation: reportInvestigationReducer,
    patrolSchedule: patrolScheduleReducer,
    investigation: investigationReducer, 
    liveMonitoring: liveMonitoringReducer,
    Layout,
    forgetPassword,
    login,
    profile,
    account,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat(sagaMiddleware),
});


sagaMiddleware.run(rootSaga);

export default store;
