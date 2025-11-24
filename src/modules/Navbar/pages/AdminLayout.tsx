import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router";

function AdminLayout() {
  return (
    <>
      <Navbar role="admin" />
      <div>
        <Outlet />
      </div>
    </>
  );
}

export default AdminLayout;
