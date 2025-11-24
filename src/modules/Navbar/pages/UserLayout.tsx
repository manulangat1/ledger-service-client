import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router";

function UserLayout() {
  return (
    <>
      <Navbar role="user" />
      <div>
        <Outlet />
      </div>
    </>
  );
}

export default UserLayout;
