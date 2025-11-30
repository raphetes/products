import React from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Header from "./Header";
import Produtos from "./Produtos";
import Contato from "./Contato";
import "./App.css";
import Produto from "./Produto";
import N404 from "./N404";
import Head from "./Head";
import Footer from "./Footer";

const App = () => {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="" element={<Produtos />}></Route>
          <Route path="contato" element={<Contato />}></Route>
          <Route path="produtos/:id" element={<Produto />}></Route>
          <Route path="*" element={<N404 />}></Route>
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;
