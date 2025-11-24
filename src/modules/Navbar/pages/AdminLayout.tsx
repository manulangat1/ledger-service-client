import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router";
import { Role } from "../../../helpers/constants";

function AdminLayout() {
  return (
    <>
      <Navbar role={Role.ADMIN} />
      <div>
        <Outlet />
      </div>
    </>
  );
}

export default AdminLayout;
