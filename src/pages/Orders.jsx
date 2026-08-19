import React, {
    useEffect,
    useMemo,
    useState
} from "react"
import {
    getAllOrdersAPI,
    getOrderAPI
} from "../services/apiService"
import { toast } from "react-toastify"
import { FaEye } from "react-icons/fa"


function Orders() {

    const [
        orders,
        setOrders
    ] = useState([])


    const [
        searchKey,
        setSearchKey
    ] = useState("")


    const [
        status,
        setStatus
    ] = useState("")


    const [
        sortDate,
        setSortDate
    ] = useState("")


    const [
        selectedOrder,
        setSelectedOrder
    ] = useState(null)


    const [
        loading,
        setLoading
    ] = useState(true)


    const getOrders = async () => {
        try {
            setLoading(true)
            const response =
                await getAllOrdersAPI()


            if (
                response.status === 200
            ) {
                setOrders(
                    response.data || []
                )

            }

        } catch (error) {
            toast.error(
                "Unable to fetch orders"
            )

        } finally {
            setLoading(false)

        }

    }

    useEffect(() => {

        getOrders()

    }, [])


    const filteredOrders =
        useMemo(() => {

            let result =
                orders.filter(
                    order =>

                        String(
                            order.customer || ""
                        )
                            .toLowerCase()
                            .includes(
                                searchKey
                                    .toLowerCase()
                            )
                )


            if (status) {
                result =
                    result.filter(
                        order =>
                            order.status ===
                            status
                    )

            }


            if (sortDate === "new") {
                result.sort(
                    (a, b) =>
                        new Date(b.date) -
                        new Date(a.date)
                )

            }


            if (sortDate === "old") {
                result.sort(
                    (a, b) =>
                        new Date(a.date) -
                        new Date(b.date)
                )
            }
            return result

        }, [
            orders,
            searchKey,
            status,
            sortDate
        ])


    const viewOrder =
        async (id) => {
            try {
                const response =
                    await getOrderAPI(id)

                if (
                    response.status === 200
                ) {
                    setSelectedOrder(
                        response.data
                    )

                }

            } catch (error) {
                toast.error(
                    "Unable to get order details"
                )

            }

        }


    const totalOrderAmount =
        orders.reduce(
            (total, order) =>
                total +
                Number(
                    order.total || 0
                ),
            0
        )


    if (loading) {
        return (
            <div className="container my-5">
                <div className="text-center py-5">
                    <div
                        className="spinner-border text-primary"
                        role="status"
                    />

                    <p className="mt-3 text-muted">
                        Loading orders...
                    </p>
                </div>
            </div>
        )
    }


    return (

        <div className="container my-5">


            {}

            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
                <div>

                    <h1 className="fw-bold text-primary mb-1">
                        Orders
                    </h1>

                    <p className="text-muted mb-0">
                        View and manage customer orders.
                    </p>

                </div>


                <div className="card border-0 shadow-sm mt-3 mt-md-0">
                    <div className="card-body py-2 px-4">
                        <small className="text-muted">
                            Total Order Amount
                        </small>
                        <h5 className="text-primary fw-bold mb-0">
                            ₹
                            {totalOrderAmount.toLocaleString(
                                "en-IN"
                            )}

                        </h5>
                    </div>
                </div>
            </div>

            {}

            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-md-5">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search by customer name"
                                value={searchKey}
                                onChange={(e) =>
                                    setSearchKey(
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <div className="col-md-3">
                            <select
                                className="form-select"
                                value={status}
                                onChange={(e) =>
                                    setStatus(
                                        e.target.value
                                    )
                                }
                            >

                                <option value="">
                                    All Status
                                </option>

                                <option value="Delivered">
                                    Delivered
                                </option>

                                <option value="Pending">
                                    Pending
                                </option>

                                <option value="Shipped">
                                    Shipped
                                </option>

                                <option value="Cancelled">
                                    Cancelled
                                </option>

                            </select>

                        </div>

                        <div className="col-md-4">
                            <select
                                className="form-select"
                                value={sortDate}
                                onChange={(e) =>
                                    setSortDate(
                                        e.target.value
                                    )
                                }
                            >

                                <option value="">
                                    Sort By Date
                                </option>

                                <option value="new">
                                    Newest First
                                </option>

                                <option value="old">
                                    Oldest First
                                </option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>


            {}

            <div className="card border-0 shadow-sm">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">

                            <thead
                                style={{
                                    backgroundColor:
                                        "#1e3a8a",
                                    color: "white"
                                }}
                            >

                                <tr>
                                    <th className="px-3 py-3">
                                        #
                                    </th>

                                    <th>
                                        Customer
                                    </th>

                                    <th>
                                        Date
                                    </th>

                                    <th>
                                        Status
                                    </th>

                                    <th>
                                        Items
                                    </th>

                                    <th>
                                        Total
                                    </th>
                                    <th>
                                        View
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredOrders.length > 0
                                    ?
                                    filteredOrders.map(
                                        (
                                            order,
                                            index
                                        ) => (

                                            <tr
                                                key={
                                                    order.id
                                                }
                                            >

                                                <td className="px-3">
                                                    {index + 1}
                                                </td>

                                                <td className="fw-semibold">
                                                    {order.customer}
                                                </td>

                                                <td>
                                                    {order.date}
                                                </td>

                                                <td>
                                                    <span
                                                        className={
                                                            order.status ===
                                                                "Delivered"
                                                                ?
                                                                "badge bg-success"
                                                                :
                                                                order.status ===
                                                                    "Cancelled"
                                                                    ?
                                                                    "badge bg-danger"
                                                                    :
                                                                    order.status ===
                                                                        "Shipped"
                                                                        ?
                                                                        "badge bg-primary"
                                                                        :
                                                                        "badge bg-warning text-dark"
                                                        }
                                                    >
                                                        {
                                                            order.status
                                                        }
                                                    </span>
                                                </td>
                                                <td>
                                                    {order.items}
                                                </td>
                                                <td className="fw-semibold">
                                                    ₹
                                                    {Number(
                                                        order.total ||
                                                        0
                                                    ).toLocaleString(
                                                        "en-IN"
                                                    )}
                                                </td>
                                                <td>
                                                    <button
                                                        className="btn btn-sm btn-outline-primary"
                                                        onClick={() =>
                                                            viewOrder(
                                                                order.id
                                                            )
                                                        }
                                                    >
                                                        <FaEye />
                                                    </button>
                                                </td>
                                            </tr>
                                        )
                                    )
                                    :
                                    <tr>
                                        <td
                                            colSpan="7"
                                            className="text-center py-5 text-muted"
                                        >
                                            No orders found.
                                        </td>
                                    </tr>
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>


            { }
            {selectedOrder && (
                <div className="card border-0 shadow-sm mt-4">
                    <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                        <h5 className="mb-0">
                            Order Details
                        </h5>

                        <button
                            className="btn btn-sm btn-light"
                            onClick={() =>
                                setSelectedOrder(
                                    null
                                )
                            }
                        >
                            Close
                        </button>
                    </div>

                    <div className="card-body">
                        <div className="row">
                            <div className="col-md-6">
                                <p>
                                    <strong>
                                        Order ID:
                                    </strong>{" "}
                                    {selectedOrder.id}
                                </p>

                                <p>
                                    <strong>
                                        Customer:
                                    </strong>{" "}
                                    {selectedOrder.customer}
                                </p>

                                <p>
                                    <strong>
                                        Date:
                                    </strong>{" "}
                                    {selectedOrder.date}
                                </p>
                            </div>

                            <div className="col-md-6">
                                <p>
                                    <strong>
                                        Status:
                                    </strong>{" "}
                                    <span className="badge bg-primary">
                                        {selectedOrder.status}
                                    </span>
                                </p>

                                <p>
                                    <strong>
                                        Items:
                                    </strong>{" "}
                                    {selectedOrder.items}
                                </p>
                                <h4 className="text-primary">
                                    Total: ₹
                                    {Number(
                                        selectedOrder.total ||
                                        0
                                    ).toLocaleString(
                                        "en-IN"
                                    )}
                                </h4>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Orders