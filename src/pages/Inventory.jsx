import { useProductStore } from '../store/products'

export default function Inventory() {
  const products = useProductStore((s) => s.products)
  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-semibold">Inventory</h2>
      <div className="mt-4 overflow-x-auto bg-white border border-gray-100 rounded-xl shadow">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 py-2 text-sm font-medium text-gray-600">Product</th>
              <th className="text-left px-4 py-2 text-sm font-medium text-gray-600">Price</th>
              <th className="text-left px-4 py-2 text-sm font-medium text-gray-600">Quantity</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-gray-100">
                <td className="px-4 py-2">{p.name}</td>
                <td className="px-4 py-2">${p.price.toFixed(2)}</td>
                <td className="px-4 py-2">{p.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}


