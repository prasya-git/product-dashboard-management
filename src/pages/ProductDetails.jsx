import React, {
    useEffect,
    useState
} from "react"

import {
    Link,
    useParams
} from "react-router-dom"

import { FaStar } from "react-icons/fa"
import { toast } from "react-toastify"

import {
    getProductAPI
} from "../services/apiService"


function ProductDetails() {

    const { id } =
        useParams()


    const [
        product,
        setProduct
    ] = useState(null)


    const [
        loading,
        setLoading
    ] = useState(true)


    useEffect(() => {

        const getProductDetails =
            async () => {

                try {

                    const response =
                        await getProductAPI(
                            id
                        )


                    if (
                        response.status === 200
                    ) {

                        setProduct(
                            response.data
                        )

                    }

                } catch (error) {

                    toast.error(
                        "Unable to get product"
                    )

                } finally {

                    setLoading(false)

                }

            }


        getProductDetails()

    }, [id])


    if (loading) {

        return (

            <div className="container my-5">

                <div className="text-center py-5">

                    <div
                        className="spinner-border text-primary"
                        role="status"
                    />

                    <p className="mt-3 text-muted">
                        Loading product...
                    </p>

                </div>

            </div>
        )
    }


    if (!product) {

        return (

            <div className="container my-5">

                <div className="alert alert-danger">
                    Product not found.
                </div>

            </div>
        )
    }


    return (

        <div className="container my-5">

            <div className="row justify-content-center">

                <div className="col-lg-10">

                    <div className="card border-0 shadow-sm overflow-hidden">

                        <div className="row g-0">


                            {/* Image */}

                            <div className="col-md-6">

                                <img
                                    src={product.image}
                                    className="img-fluid w-100"
                                    style={{
                                        height: "450px",
                                        objectFit: "cover"
                                    }}
                                    alt={product.name}
                                />

                            </div>


                            {/* Details */}

                            <div className="col-md-6">

                                <div className="card-body p-4 p-lg-5">

                                    <span className="badge bg-primary mb-3">
                                        {product.category}
                                    </span>


                                    <h2 className="fw-bold">
                                        {product.name}
                                    </h2>


                                    <h3 className="text-primary fw-bold mt-3">

                                        ₹
                                        {Number(
                                            product.price
                                        ).toLocaleString(
                                            "en-IN"
                                        )}

                                    </h3>


                                    <hr className="my-4" />


                                    <div className="mb-3">

                                        <strong>
                                            Stock:
                                        </strong>{" "}

                                        {Number(
                                            product.stock
                                        ) > 0

                                            ?

                                            <span className="badge bg-success">
                                                {product.stock}
                                            </span>

                                            :

                                            <span className="badge bg-danger">
                                                Out of Stock
                                            </span>

                                        }

                                    </div>


                                    <div className="mb-3">

                                        <strong>
                                            Rating:
                                        </strong>{" "}

                                        <FaStar className="text-warning" />

                                        {" "}

                                        {product.rating}

                                    </div>


                                    <div className="mb-4">

                                        <strong>
                                            Total Sales:
                                        </strong>{" "}

                                        <span className="badge bg-primary">

                                            {Number(
                                                product.sales ||
                                                0
                                            )}

                                        </span>

                                    </div>


                                    <div className="d-flex gap-2">

                                        <Link
                                            to={`/products/edit/${product.id}`}
                                            className="btn btn-primary"
                                        >
                                            Edit Product
                                        </Link>


                                        <Link
                                            to="/products"
                                            className="btn btn-outline-secondary"
                                        >
                                            Back
                                        </Link>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default ProductDetails