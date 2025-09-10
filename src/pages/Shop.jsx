import { useProductStore } from '../store/products'
import { useCartStore } from '../store/cart'
import { useToastStore } from '../store/toast'

export default function Shop() {
  const products = useProductStore((s) => s.products)
  const addToCart = useCartStore((s) => s.addToCart)
  const toast = useToastStore((s) => s.addToast)

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-semibold">Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mt-4">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden">
            <img src={p.image} alt={p.name} className="w-full h-40 object-cover" />
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div className="font-semibold">{p.name}</div>
                <div className="text-gray-700">${p.price.toFixed(2)}</div>
              </div>
              <div className="text-xs text-gray-500">In stock: {p.quantity}</div>
              <button disabled={p.quantity <= 0} className={`mt-3 w-full inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-medium shadow ${p.quantity > 0 ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`} onClick={() => { addToCart(p); toast(`${p.name} added to cart`); }}>
                {p.quantity > 0 ? 'Add to Cart' : 'Out of stock'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


