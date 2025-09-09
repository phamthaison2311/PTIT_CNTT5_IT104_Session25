import React from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";

export default function Home() {
  return (
    <>
      <Header></Header>
      <p>Đây là Home</p>
      <Link to="/about">Đường link dẫn đến trong About</Link>
      <br />
      <Link to="/contact">Đường link dẫn đến trang Contact</Link>
      <br />
      <Link to="/login">Login</Link>
      <br />
      <Link to="/register">Register</Link>
    </>
  );
}
