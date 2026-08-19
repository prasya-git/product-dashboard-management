import React from "react"
import { Link } from "react-router-dom"

function ProductTable({
    products = [],
    deleteProduct
}) {

    return (

        <div className="card border-0 shadow-sm">

            <div className="card-body p-0">

                <div className="table-responsive">

                    <table className="table table-hover align-middle mb-0">

                        <thead className="table-light">

                            <tr>

                                <th className="px-3 py-3">
                                    #
                                </th>

                                <th>
                                    Product
                                </th>

                                <th>
                                    Category
                                </th>

                                <th>
                                    Price
                                </th>

                                <th>
                                    Stock
                                </th>

                                <th>
                                    Rating
                                </th>

                                <th>
                                    Sales
                                </th>

                                <th>
                                    Actions
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {products.length > 0 ? (

                                products.map(
                                    (product, index) => (

                                        <tr
                                            key={product.id}
                                        >

                                            {/* Number */}

                                            <td className="px-3">
                                                {index + 1}
                                            </td>


                                            {/* Product */}

                                            <td>

                                                <Link
                                                    to={`/products/${product.id}`}
                                                    className="text-decoration-none fw-semibold text-dark"
                                                >
                                                    {product.name}
                                                </Link>

                                            </td>


                                            {/* Category */}

                                            <td>

                                                <span className="badge bg-light text-primary border border-primary">

                                                    {product.category}

                                                </span>

                                            </td>


                                            {/* Price */}

                                            <td className="fw-semibold">

                                                ₹
                                                {Number(
                                                    product.price
                                                ).toLocaleString(
                                                    "en-IN"
                                                )}

                                            </td>


                                            {/* Stock */}

                                            <td>

                                                {Number(
                                                    product.stock
                                                ) > 0 ? (

                                                    <span className="badge bg-success">
                                                        {product.stock}
                                                    </span>

                                                ) : (

                                                    <span className="badge bg-danger">
                                                        Out of Stock
                                                    </span>

                                                )}

                                            </td>


                                            {/* Rating */}

                                            <td>

                                                <span className="text-warning">
                                                    ★
                                                </span>

                                                {" "}

                                                {product.rating}

                                            </td>


                                            {/* Sales */}

                                            <td>

                                                <span className="badge bg-primary">

                                                    {Number(
                                                        product.sales || 0
                                                    )}

                                                </span>

                                            </td>


                                            {/* Actions */}

                                            <td>

                                                <div className="d-flex gap-2">

                                                    {/* View */}

                                                    <Link
                                                        to={`/products/${product.id}`}
                                                        className="btn btn-sm btn-outline-primary"
                                                    >
                                                        View
                                                    </Link>


                                                    {/* Edit */}

                                                    <Link
                                                        to={`/products/edit/${product.id}`}
                                                        className="btn btn-sm btn-outline-warning"
                                                    >
                                                        Edit
                                                    </Link>


                                                    {/* Delete */}

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            deleteProduct(
                                                                product.id
                                                            )
                                                        }
                                                        className="btn btn-sm btn-outline-danger"
                                                        title="Delete"
                                                    >
                                                        ×
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    )
                                )

                            ) : (

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="text-center py-5 text-muted"
                                    >
                                        No products found.
                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    )
}

export default ProductTable