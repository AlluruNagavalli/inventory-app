import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cart'

export default function Cart() {
  const items = useCartStore((s) => s.items)
  const setQuantity = useCartStore((s) => s.setQuantity)
  const removeFromCart = useCartStore((s) => s.removeFromCart)
  const total = useCartStore((s) => s.total)()

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-semibold">Your Cart</h2>
      {items.length === 0 ? (
        <p className="mt-4 text-gray-600">Cart is empty. <Link to="/shop" className="text-indigo-600 hover:underline">Go shopping</Link></p>
      ) : (
        <>
          <div className="grid gap-3 mt-4">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="grid grid-cols-[80px_1fr_auto_auto] gap-3 items-center bg-white border border-gray-100 rounded-xl p-3 shadow">
                <img src={product.image} alt={product.name} className="w-20 h-16 object-cover rounded" />
                <div>
                  <div className="font-medium">{product.name}</div>
                  <div className="text-xs text-gray-500">${product.price.toFixed(2)}</div>
                </div>
                <input type="number" min={1} value={quantity} onChange={(e) => setQuantity(product.id, parseInt(e.target.value || '1'))} className="w-20 rounded border-gray-300 focus:ring-indigo-500 focus:border-indigo-500" />
                <button onClick={() => removeFromCart(product.id)} className="inline-flex items-center rounded-lg bg-rose-600 text-white px-3 py-1.5 text-sm shadow hover:bg-rose-700">Remove</button>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-6">
            <strong className="text-lg">Total: ${total.toFixed(2)}</strong>
            <Link to="/checkout" className="inline-flex items-center rounded-lg bg-indigo-600 text-white px-4 py-2 text-sm font-medium shadow hover:bg-indigo-700">Proceed to Checkout</Link>
          </div>
        </>
      )}
    </div>
  )
}


