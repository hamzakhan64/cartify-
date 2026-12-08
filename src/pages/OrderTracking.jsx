import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { getOrder } from '../services/orderService'

const steps = ['pending', 'confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered']

function OrderTracking() {
    const { id } = useParams()
    const [order, setOrder] = useState(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getOrder(id)
            .then(setOrder)
            .catch(err => setError(err.response?.data?.message || 'Order not found'))
            .finally(() => setLoading(false))
    }, [id])

    const currentIndex = order ? (order.status === 'cancelled' ? -1 : steps.indexOf(order.status)) : -1
    const address = order?.shippingAddress
    const mapQuery = address ? [address.address, address.city, address.zip].filter(Boolean).join(', ') : ''

    return (
        <div className="min-h-screen flex flex-col bg-[#fafafa] font-sans">
            <Navbar />
            <main className="flex-1 max-w-[1320px] mx-auto w-full px-4 sm:px-6 py-8 sm:py-12">
                <Link to="/orders" className="mb-6 inline-flex text-sm font-bold text-gray-500 no-underline hover:text-black">← All orders</Link>
                {loading && <div className="h-80 animate-pulse rounded-3xl bg-gray-100" />}
                {error && <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-sm font-medium text-red-700">{error}</div>}

                {order && (
                    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
                        <div className="rounded-3xl border border-gray-100 bg-white p-5 sm:p-8">
                            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">Order tracking</p>
                                    <h1 className="mt-2 text-xl sm:text-2xl font-black text-gray-950">#{order._id.slice(-8).toUpperCase()}</h1>
                                </div>
                                <div className="text-left sm:text-right">
                                    <p className="text-xs text-gray-400">Expected delivery</p>
                                    <p className="font-bold text-gray-900">{order.estimatedDelivery ? new Date(order.estimatedDelivery).toLocaleDateString('en-PK') : 'To be confirmed'}</p>
                                </div>
                            </div>

                            {order.status === 'cancelled' ? (
                                <div className="rounded-2xl bg-red-50 p-5 text-sm font-bold text-red-700">This order has been cancelled.</div>
                            ) : (
                                <div className="relative grid grid-cols-3 gap-2 sm:grid-cols-6">
                                    {steps.map((step, index) => (
                                        <div key={step} className="relative text-center">
                                            {index < steps.length - 1 && (
                                                <div className={`absolute left-1/2 top-4 h-0.5 w-full ${index < currentIndex ? 'bg-green-500' : 'bg-gray-200'}`} />
                                            )}
                                            <div className={`relative mx-auto flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-black ${index <= currentIndex ? 'border-green-500 bg-green-500 text-white' : 'border-gray-200 bg-white text-gray-300'}`}>
                                                {index < currentIndex ? '✓' : index + 1}
                                            </div>
                                            <p className={`mt-3 text-[0.65rem] sm:text-xs font-bold leading-tight ${index <= currentIndex ? 'text-gray-900' : 'text-gray-400'}`}>
                                                {step.replaceAll('_', ' ')}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="mt-8 grid gap-3 sm:grid-cols-3">
                                <div className="rounded-2xl bg-gray-50 p-4">
                                    <p className="text-xs text-gray-400">Tracking number</p>
                                    <p className="mt-1 font-bold text-gray-900">{order.trackingNumber || 'Pending'}</p>
                                </div>
                                <div className="rounded-2xl bg-gray-50 p-4">
                                    <p className="text-xs text-gray-400">Courier</p>
                                    <p className="mt-1 font-bold text-gray-900">{order.courier || 'To be assigned'}</p>
                                </div>
                                <div className="rounded-2xl bg-gray-50 p-4">
                                    <p className="text-xs text-gray-400">Current location</p>
                                    <p className="mt-1 font-bold text-gray-900">{order.currentLocation || 'Preparing your order'}</p>
                                </div>
                            </div>

                            {mapQuery && (
                                <div className="mt-6 overflow-hidden rounded-2xl border border-gray-100">
                                    <iframe
                                        title="Delivery location"
                                        className="h-64 w-full border-0"
                                        loading="lazy"
                                        src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                                    />
                                </div>
                            )}
                        </div>

                        <aside className="h-fit rounded-3xl border border-gray-100 bg-white p-5 sm:p-6">
                            <h2 className="mb-5 text-lg font-black text-gray-950">Order summary</h2>
                            <div className="space-y-4">
                                {order.items?.map((item, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <div className="h-14 w-14 overflow-hidden rounded-xl bg-gray-50 p-1">
                                            {item.productId?.image && <img src={item.productId.image} alt="" className="h-full w-full object-contain" />}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-bold text-gray-900">{item.productId?.title || 'Product'}</p>
                                            <p className="text-xs text-gray-500">Qty {item.quantity}</p>
                                        </div>
                                        <p className="text-sm font-black text-gray-900">Rs.{(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-5 border-t border-gray-100 pt-5">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Total</span>
                                    <span className="text-lg font-black text-gray-950">Rs.{order.total.toLocaleString()}</span>
                                </div>
                                {address && (
                                    <p className="mt-4 rounded-2xl bg-gray-50 p-4 text-xs leading-relaxed text-gray-600">
                                        <span className="mb-1 block font-bold text-gray-900">Delivery address</span>
                                        {address.address}<br />{address.city} {address.zip}<br />{address.phone}
                                    </p>
                                )}
                            </div>
                        </aside>
                    </div>
                )}
            </main>
            <Footer />
        </div>
    )
}

export default OrderTracking
