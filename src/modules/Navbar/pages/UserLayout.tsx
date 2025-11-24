import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router";
import { Role } from "../../../helpers/constants";

function UserLayout() {
  return (
    <>
      <Navbar role={Role.USER} />
      <div>
        <Outlet />
      </div>
    </>
  );
}

export default UserLayout;
