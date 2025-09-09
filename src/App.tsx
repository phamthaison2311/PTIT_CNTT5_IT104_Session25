import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import routers from './routers/router'
export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {routers.map((route, idx) => (
          <Route key={idx} path={route.path} element={route.element} />
        ))}
        </Routes>
      </BrowserRouter>
    </>
  );
}

// có dùng có foder components và pages 