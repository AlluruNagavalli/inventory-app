import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 text-center">
      <h1 className="text-4xl font-bold">Welcome to Our Store</h1>
      <p className="mt-3 text-gray-600">Shop the latest products with a smooth checkout experience.</p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <Link to="/shop" className="inline-flex items-center rounded-lg bg-indigo-600 text-white px-5 py-2.5 text-sm font-medium shadow hover:bg-indigo-700">Browse Products</Link>
        <Link to="/cart" className="inline-flex items-center rounded-lg bg-gray-900 text-white px-5 py-2.5 text-sm font-medium shadow hover:bg-black">View Cart</Link>
      </div>
    </div>
  )
}


