import { Navigate } from "react-router-dom";
import Dashboard from "../Pages/Dashboard/Index";
import Login from "../Pages/Authentication/Login";
import ForgetPasswordPage from "../Pages/Authentication/ForgetPassword";
import Logout from "../Pages/Authentication/Logout";
import Register from "../Pages/Authentication/Register";
import UserProfile from "../Pages/Authentication/user-profile";
import LiveMonitoring from "../Pages/LiveMonitoring";
import PatrolSchedule from "../Pages/PatrolSchedule";
import Investigation from "../Pages/Investigation";
import ReportInvestigation from "../Pages/ReportInvestigation";
import ReportLiveMonitoring from "../Pages/ReportLiveMonitoring";
import ReportPatrolSchedule from "../Pages/ReportPatrolSchedule";
import CCTV from "../Pages/CCTV";
import Channel from "../Pages/Channel";
import UserManagement from "../Pages/User";

const authProtectedRoutes = [
  // dashboard
  { path: "/dashboard", component: <Dashboard /> },
  { path: "/liveMonitoring", component: <LiveMonitoring /> },
  { path: "/patrolSchedule", component: <PatrolSchedule /> },
  { path: "/investigation", component: <Investigation /> },
  { path: "/reportInvestigation", component: <ReportInvestigation /> },
  { path: "/reportLiveMonitoring", component: <ReportLiveMonitoring /> },
  { path: "/reportPatrolSchedule", component: <ReportPatrolSchedule /> },
  { path: "/cctv", component: <CCTV /> },
  { path: "/channel", component: <Channel /> },
  { path: "/user", component: <UserManagement /> },

  { path: "/userprofile", component: <UserProfile /> },

  {
    path: "/",
    exact: true,
    component: <Navigate to="/dashboard" />,
  },
];

const publicRoutes = [
  // Authentication Page
  { path: "/logout", component: <Logout /> },
  { path: "/login", component: <Login /> },
  { path: "/forgot-password", component: <ForgetPasswordPage /> },
  { path: "/register", component: <Register /> },
];

export { authProtectedRoutes, publicRoutes };
