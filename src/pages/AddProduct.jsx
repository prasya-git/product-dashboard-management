import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

import ProductForm from "../components/ProductForm"

import {
    addProductAPI
} from "../services/apiService"


function AddProduct() {

    const navigate =
        useNavigate()


    const [
        productDetails,
        setProductDetails
    ] = useState({

        name: "",
        category: "",
        price: "",
        stock: "",
        rating: "",
        image: "",
        sales: 0

    })


    const handleSubmit = async () => {

        try {

            const productData = {

                ...productDetails,

                price:
                    Number(
                        productDetails.price
                    ),

                stock:
                    Number(
                        productDetails.stock
                    ),

                rating:
                    Number(
                        productDetails.rating
                    ),

                sales: 0

            }


            const response =
                await addProductAPI(
                    productData
                )


            if (response.status === 201) {

                toast.success(
                    "Product added successfully!"
                )

                setTimeout(() => {

                    navigate("/products")

                }, 800)

            }

        } catch (error) {

            console.log(error)

            toast.error(
                "Unable to add product"
            )

        }

    }


    return (

        <div
            className="container my-5"
            style={{
                minHeight: "75vh"
            }}
        >

            <div className="row justify-content-center">

                <div className="col-lg-8">

                    <div className="mb-4">

                        <h1 className="fw-bold text-primary">
                            Add Product
                        </h1>

                        <p className="text-muted">
                            Add a new product to your store.
                        </p>

                    </div>


                    <div className="card border-0 shadow-sm">

                        <div
                            className="card-header text-white fw-bold"
                            style={{
                                backgroundColor:
                                    "#1e3a8a"
                            }}
                        >
                            Product Information
                        </div>


                        <div className="card-body p-4">

                            <ProductForm

                                productDetails={
                                    productDetails
                                }

                                setProductDetails={
                                    setProductDetails
                                }

                                handleSubmit={
                                    handleSubmit
                                }

                            />

                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default AddProduct