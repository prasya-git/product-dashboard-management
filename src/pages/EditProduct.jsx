import React, {
    useEffect,
    useState
} from "react"
import {
    useNavigate,
    useParams
} from "react-router-dom"
import { toast } from "react-toastify"
import ProductForm from "../components/ProductForm"
import {
    editProductAPI,
    getProductAPI
} from "../services/apiService"

function EditProduct() {
    const { id } = useParams()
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

    const [
        loading,
        setLoading
    ] = useState(true)

    const getProductDetails =
        async () => {
            try {
                const response =
                    await getProductAPI(id)

                if (
                    response.status === 200
                ) {
                    setProductDetails(
                        response.data
                    )

                }

            } catch (error) {
                toast.error(
                    "Unable to get product details"
                )

            } finally {

                setLoading(false)
            }

        }


    useEffect(() => {
        getProductDetails()

    }, [id])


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
                sales:
                    Number(
                        productDetails.sales || 0
                    )

            }


            const response =
                await editProductAPI(
                    id,
                    productData
                )


            if (
                response.status === 200
            ) {

                toast.success(
                    "Product updated successfully!"
                )

                setTimeout(() => {

                    navigate("/products")

                }, 800)

            }

        } catch (error) {

            toast.error(
                "Unable to update product"
            )

        }

    }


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


    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <div className="mb-4">
                        <h1 className="fw-bold text-primary">
                            Edit Product
                        </h1>
                        <p className="text-muted">
                            Update the product information.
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
                            Edit Product Information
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

export default EditProduct