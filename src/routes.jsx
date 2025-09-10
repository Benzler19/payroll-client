// routes.jsx
import React from "react";
const routes = [
  // { key: 'smarth-pole', name: "smarth-pole",path:'/smarth-pole', component: React.lazy(() => import("./views/smarth-pole")),},
  { path: '/', key: 'หน้าหลัก', name: "หน้าหลัก", exact: true, component: React.lazy(() => import("./views/pages/dashboard")),},
  { key: 'employee', name: "employee",path:'/employee', component: React.lazy(() => import("./views/employee")),},
  // { path: '/', key: 'หน้าหลัก', name: "หน้าหลัก", exact: true, component: React.lazy(() => import("./views/dashboard")),},
];
export default routes;