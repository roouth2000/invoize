import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Sales from "./pages/Sales";
import Order from "./pages/Order";
import Stock from "./pages/Stock";
import Brands from "./pages/Brands";
import Categories from "./pages/Categories";
import Settings from "./pages/Settings";

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Navigate to="home" replace />} />
              <Route path="home" element={<Home />} />
              <Route path="product" element={<Product />} />
              <Route path="sales" element={<Sales />} />
              <Route path="order" element={<Order />} />
              <Route path="product/stock" element={<Stock />} />
              <Route path="product/brands" element={<Brands />} />
              <Route path="product/categories" element={<Categories />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>

        </Router>
      </LanguageProvider>
    </ThemeProvider >
  );
}

export default App;
