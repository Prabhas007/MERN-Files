import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import React from 'react';
import Home from "./Pages/Home";
import About from "./Pages/About";
import Product from "./Pages/Product";
import Feedback from "./Pages/Feedback";
import ProductDisplayId from "./Pages/ProductIdDisplay";

export default function RoutingAll() {
  return (
    <Router>
      <>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/product">Product</Link>
          <Link to="/feedback">Feedback</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/Product" element={<Product/>}/>
          <Route path="/product/:id" element={<ProductDisplayId />} />
          <Route path="/feedback" element={<Feedback />} />
        </Routes>
      </>
    </Router>
  );
}
