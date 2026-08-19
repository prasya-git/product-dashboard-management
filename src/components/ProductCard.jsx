import React from "react"
import { Link } from "react-router-dom"
import { FaStar } from "react-icons/fa"

function ProductCard({
    product
}) {

    return (

        <div className="card h-100 border-0 shadow-sm">

            <img
                src={product.image}
                className="card-img-top"
                style={{
                    height: "220px",
                    objectFit: "cover"
                }}
                alt={product.name}
            />


            <div className="card-body">

                <span className="badge bg-primary mb-2">
                    {product.category}
                </span>

                <h5 className="card-title fw-bold">
                    {product.name}
                </h5>


                <h5 className="text-primary fw-bold">

                    ₹
                    {Number(
                        product.price
                    ).toLocaleString("en-IN")}

                </h5>


                <p className="mb-2">

                    Stock:

                    {Number(product.stock) > 0
                        ?
                        <span className="badge bg-success ms-2">
                            {product.stock}
                        </span>
                        :
                        <span className="badge bg-danger ms-2">
                            Out of Stock
                        </span>
                    }

                </p>


                <p className="mb-3">

                    <FaStar className="text-warning me-1" />

                    <strong>
                        {product.rating}
                    </strong>

                </p>


                <Link
                    to={`/products/${product.id}`}
                    className="btn btn-primary w-100"
                >
                    View Details
                </Link>

            </div>

        </div>
    )
}

export default ProductCard