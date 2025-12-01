// src/layout/Layout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/global.css";

export default function Layout() {
  return (
    <div className="app-root">
      <Navbar />
      <main>
        {/* This renders the nested routes like Home, About, Contact */}
        <Outlet />
      </main>
    </div>
  );
}
