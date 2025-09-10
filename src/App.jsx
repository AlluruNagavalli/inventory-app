import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import AuthTabs from "./pages/auth/AuthTabs.jsx";
import Shop from "./pages/Shop.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import Toaster from "./components/Toaster.jsx";

const App = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (progress < 100) {
      const interval = setInterval(() => {
        setProgress((p) => p + 1);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [progress]);

  return (
    <>
      <Toaster />
      <Routes>
        <Route
          path="/"
          element={
            <div className="relative h-20 w-full bg-amber-400 rounded-lg overflow-hidden">
              <div
                className="h-20 relative z-10 bg-blue-500 transition-all duration-200 ease-linear"
                style={{ width: `${progress}%` }}
              >
                <span className="absolute left-2 top-1/2 -translate-y-1/2 font-bold">
                  {progress}%
                </span>
              </div>
            </div>
          }
        />
        <Route path="/auth" element={<AuthTabs />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </>
  );
};

export default App;