import React, {
    useCallback,
    useEffect,
    useMemo,
    useState
} from "react"

import {
    getAllOrdersAPI,
    getAllProductsAPI
} from "../services/apiService"

import { Bar } from "react-chartjs-2"

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
} from "chart.js"

import { toast } from "react-toastify"


ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
)


function Dashboard() {

    const [
        products,
        setProducts
    ] = useState([])


    const [
        orders,
        setOrders
    ] = useState([])


    const [
        loading,
        setLoading
    ] = useState(true)


    const [
        error,
        setError
    ] = useState("")


    const getDashboardData =
        useCallback(
            async () => {

                try {

                    setLoading(true)
                    setError("")

                    const productResult =
                        await getAllProductsAPI()

                    const orderResult =
                        await getAllOrdersAPI()


                    setProducts(
                        productResult.data || []
                    )

                    setOrders(
                        orderResult.data || []
                    )

                } catch (error) {

                    console.log(error)

                    setError(
                        "Unable to load dashboard data"
                    )

                    toast.error(
                        "Unable to load dashboard data"
                    )

                } finally {

                    setLoading(false)

                }

            },
            []
        )


    useEffect(() => {

        getDashboardData()

    }, [getDashboardData])


    const totalRevenue =
        useMemo(
            () =>
                orders.reduce(
                    (total, order) =>
                        total +
                        Number(
                            order.total || 0
                        ),
                    0
                ),
            [orders]
        )


    const outOfStock =
        useMemo(
            () =>
                products.filter(
                    product =>
                        Number(
                            product.stock || 0
                        ) === 0
                ).length,
            [products]
        )


    const topProducts =
        useMemo(
            () =>
                [...products]
                    .sort(
                        (a, b) =>
                            Number(
                                b.sales || 0
                            ) -
                            Number(
                                a.sales || 0
                            )
                    )
                    .slice(0, 5),
            [products]
        )


    const chartData = {

        labels:
            topProducts.map(
                product =>
                    product.name
            ),

        datasets: [

            {
                label: "Sales",

                data:
                    topProducts.map(
                        product =>
                            Number(
                                product.sales ||
                                0
                            )
                    ),

                backgroundColor:
                    "#4f46e5",

                borderColor:
                    "#1e3a8a",

                borderWidth: 1,

                barThickness: 50
            }

        ]

    }


    const chartOptions = {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {
                display: true
            },

            tooltip: {
                enabled: true
            }

        },

        scales: {

            x: {

                grid: {
                    display: false
                }

            },

            y: {

                beginAtZero: true,

                ticks: {
                    precision: 0
                }

            }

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
                        Loading dashboard...
                    </p>

                </div>

            </div>
        )
    }


    if (error) {

        return (

            <div className="container my-5">

                <div className="alert alert-danger">

                    {error}

                    <button
                        className="btn btn-danger btn-sm ms-3"
                        onClick={
                            getDashboardData
                        }
                    >
                        Retry
                    </button>

                </div>

            </div>
        )
    }


    return (

        <div className="container my-5">


            {/* Header */}

            <div className="mb-4">

                <h1 className="fw-bold text-primary mb-1">
                    Dashboard
                </h1>

                <p className="text-muted">
                    Overview of your store performance.
                </p>

            </div>


            {/* Cards */}

            <div className="row g-4">


                <div className="col-md-6 col-lg-3">

                    <div
                        className="card border-0 shadow-sm h-100 text-white"
                        style={{
                            background:
                                "linear-gradient(135deg, #1e3a8a, #3b82f6)"
                        }}
                    >

                        <div className="card-body">

                            <p className="mb-2 opacity-75">
                                Total Products
                            </p>

                            <h2 className="fw-bold">
                                {products.length}
                            </h2>

                        </div>

                    </div>

                </div>


                <div className="col-md-6 col-lg-3">

                    <div
                        className="card border-0 shadow-sm h-100 text-white"
                        style={{
                            background:
                                "linear-gradient(135deg, #4338ca, #6366f1)"
                        }}
                    >

                        <div className="card-body">

                            <p className="mb-2 opacity-75">
                                Total Orders
                            </p>

                            <h2 className="fw-bold">
                                {orders.length}
                            </h2>

                        </div>

                    </div>

                </div>


                <div className="col-md-6 col-lg-3">

                    <div
                        className="card border-0 shadow-sm h-100 text-white"
                        style={{
                            background:
                                "linear-gradient(135deg, #047857, #10b981)"
                        }}
                    >

                        <div className="card-body">

                            <p className="mb-2 opacity-75">
                                Total Revenue
                            </p>

                            <h2 className="fw-bold">

                                ₹
                                {totalRevenue.toLocaleString(
                                    "en-IN"
                                )}

                            </h2>

                        </div>

                    </div>

                </div>


                <div className="col-md-6 col-lg-3">

                    <div
                        className="card border-0 shadow-sm h-100 text-white"
                        style={{
                            background:
                                "linear-gradient(135deg, #b91c1c, #ef4444)"
                        }}
                    >

                        <div className="card-body">

                            <p className="mb-2 opacity-75">
                                Out Of Stock
                            </p>

                            <h2 className="fw-bold">
                                {outOfStock}
                            </h2>

                        </div>

                    </div>

                </div>

            </div>


            {/* Chart + Top Products */}

            <div className="row g-4 mt-2">


                {/* Chart */}

                <div className="col-lg-8">

                    <div className="card border-0 shadow-sm h-100">

                        <div className="card-body">

                            <h4 className="fw-bold mb-4">
                                Top 5 Products Based on Sales
                            </h4>


                            {topProducts.length > 0

                                ?

                                <div
                                    style={{
                                        height:
                                            "380px"
                                    }}
                                >

                                    <Bar
                                        data={
                                            chartData
                                        }
                                        options={
                                            chartOptions
                                        }
                                    />

                                </div>

                                :

                                <div className="text-center text-muted py-5">
                                    No product data available.
                                </div>

                            }

                        </div>

                    </div>

                </div>


                {/* Top Products */}

                <div className="col-lg-4">

                    <div className="card border-0 shadow-sm h-100">

                        <div className="card-body">

                            <h4 className="fw-bold mb-3">
                                Top Products
                            </h4>


                            {topProducts.length > 0

                                ?

                                topProducts.map(
                                    (
                                        product,
                                        index
                                    ) => (

                                        <div
                                            key={
                                                product.id
                                            }
                                            className="d-flex justify-content-between align-items-center border-bottom py-3"
                                        >

                                            <div>

                                                <span className="badge bg-primary me-2">
                                                    {index + 1}
                                                </span>

                                                <span>
                                                    {
                                                        product.name
                                                    }
                                                </span>

                                            </div>


                                            <strong className="text-primary">

                                                {Number(
                                                    product.sales ||
                                                    0
                                                )}

                                            </strong>

                                        </div>

                                    )
                                )

                                :

                                <p className="text-muted">
                                    No products available.
                                </p>

                            }

                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Dashboard