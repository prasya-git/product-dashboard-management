import React from "react"
import {
  Routes,
  Route
} from "react-router-dom"
import "./App.css"
import Navbar from "./components/Navbar"
import Dashboard from "./pages/Dashboard"
import Products from "./pages/Products"
import AddProduct from "./pages/AddProduct"
import EditProduct from "./pages/EditProduct"
import ProductDetails from "./pages/ProductDetails"
import Orders from "./pages/Orders"
import {
  ToastContainer
} from "react-toastify"

import "react-toastify/dist/ReactToastify.css"

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <Dashboard />
          }
        />

        <Route
          path="/products"
          element={
            <Products />
          }
        />

        <Route
          path="/products/add"
          element={
            <AddProduct />
          }
        />

        <Route
          path="/products/edit/:id"
          element={
            <EditProduct />
          }
        />

        <Route
          path="/products/:id"
          element={
            <ProductDetails />
          }
        />

        <Route
          path="/orders"
          element={
            <Orders />
          }
        />

        <Route
          path="*"
          element={
            <div className="container text-center my-5">
              <div className="card border-0 shadow-sm p-5">
                <h1 className="display-3 fw-bold text-primary">
                  404
                </h1>
                <h3>
                  Page not found
                </h3>
                <p className="text-muted">
                  The page you are looking for does not exist.
                </p>
              </div>
            </div>
          }
        />
      </Routes>

      <ToastContainer
        position="top-center"
        theme="colored"
        autoClose={3000}
        hideProgressBar={true}
      />
    </>
  )
}

export default App