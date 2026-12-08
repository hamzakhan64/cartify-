import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { getUserOrders } from '../services/orderService'

const statusStyles = {
    pending: 'bg-amber-50 text-amber-700 border-amber-100',
    confirmed: 'bg-blue-50 text-blue-700 border-blue-100',
    processing: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    shipped: 'bg-violet-50 text-violet-700 border-violet-100',
    out_for_delivery: 'bg-orange-50 text-orange-700 border-orange-100',
    delivered: 'bg-green-50 text-green-700 border-green-100',
    cancelled: 'bg-red-50 text-red-700 border-red-100'
}

function Orders() {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        getUserOrders()
            .then(setOrders)
            .catch(() => setError('Could not load your orders.'))
            .finally(() => setLoading(false))
    }, [])

    return (
        <div className="min-h-screen flex flex-col bg-[#fafafa] font-sans">
            <Navbar />
            <main className="flex-1 max-w-[1320px] mx-auto w-full px-4 sm:px-6 py-8 sm:py-12">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Account</p>
                        <h1 className="text-2xl sm:text-3xl font-black text-gray-950">My orders</h1>
                    </div>
                    <Link to="/products" className="text-sm font-bold text-gray-600 no-underline hover:text-black">Shop more →</Link>
                </div>

                {loading && <div className="h-40 rounded-2xl bg-gray-100 animate-pulse" />}
                {error && <div className="rounded-2xl border border-red-100 bg-red-50 p-5 text-sm text-red-700">{error}</div>}

                {!loading && !error && orders.length === 0 && (
                    <div className="rounded-3xl border border-gray-100 bg-white py-16 text-center">
                        <p className="mb-2 text-lg font-black text-gray-900">No orders yet</p>
                        <p className="mb-6 text-sm text-gray-500">Your order history will appear here.</p>
                        <Link to="/products" className="inline-block rounded-full bg-black px-6 py-3 text-sm font-bold text-white no-underline">Start shopping</Link>
                    </div>
                )}

                <div className="space-y-4">
                    {orders.map(order => (
                        <article key={order._id} className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <p className="text-xs text-gray-400">Order</p>
                                    <p className="font-mono text-sm font-bold text-gray-900">#{order._id.slice(-8).toUpperCase()}</p>
                                    <p className="mt-1 text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString('en-PK', { dateStyle: 'medium' })}</p>
                                </div>
                                <span className={`inline-flex w-fit rounded-full border px-3 py-1 text-xs font-bold capitalize ${statusStyles[order.status] || statusStyles.pending}`}>
                                    {order.status.replaceAll('_', ' ')}
                                </span>
                                <div className="sm:text-right">
                                    <p className="text-xs text-gray-400">Total</p>
                                    <p className="text-lg font-black text-gray-950">Rs.{order.total.toLocaleString()}</p>
                                </div>
                                <Link to={`/track/${order._id}`} className="rounded-full border border-gray-200 px-5 py-2.5 text-center text-sm font-bold text-gray-900 no-underline hover:border-black">
                                    Track order
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Orders
