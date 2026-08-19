import React from "react"
import { Link } from "react-router-dom"
import { FaStore } from "react-icons/fa"

function Navbar() {

    return (
        <nav
            className="navbar navbar-expand-lg navbar-dark shadow-sm"
            style={{
                background:
                    "linear-gradient(135deg, #1e3a8a, #4f46e5)"
            }}
        >

            <div className="container">

                <Link
                    to="/"
                    className="navbar-brand fw-bold d-flex align-items-center"
                >
                    <FaStore className="me-2" />
                    SHOPSY
                </Link>

                <div className="navbar-nav ms-auto">

                    <Link
                        to="/"
                        className="nav-link px-3"
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/products"
                        className="nav-link px-3"
                    >
                        Products
                    </Link>

                    <Link
                        to="/products/add"
                        className="nav-link px-3"
                    >
                        Add Product
                    </Link>

                    <Link
                        to="/orders"
                        className="nav-link px-3"
                    >
                        Orders
                    </Link>

                </div>

            </div>

        </nav>
    )
}

export default Navbar