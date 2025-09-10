import { useNavigate } from 'react-router-dom'
import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas'
import { useCartStore } from '../store/cart'
import { useAuthStore } from '../store/auth'
import { useProductStore } from '../store/products'
import { useTransactionStore } from '../store/transactions'
import { useRef } from 'react'

export default function Checkout() {
  const navigate = useNavigate()
  const { items, clearCart, total } = useCartStore()
  const user = useAuthStore((s) => s.user)
  const decrementStock = useProductStore((s) => s.decrementStock)
  const createTransaction = useTransactionStore((s) => s.createTransaction)
  const invoiceRef = useRef(null)

  const handlePlaceOrder = async () => {
    if (!items.length) return
    items.forEach(({ product, quantity }) => decrementStock(product.id, quantity))
    const orderTotal = total()
    const tx = createTransaction({ userId: user.id, items, total: orderTotal })

    await generatePdf(tx)
    clearCart()
    navigate('/shop')
  }

  const generatePdf = async (tx) => {
    const node = invoiceRef.current
    const canvas = await html2canvas(node)
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()
    const imgProps = { width: pageWidth, height: (canvas.height * pageWidth) / canvas.width }
    let heightLeft = imgProps.height
    let position = 0
    pdf.addImage(imgData, 'PNG', 0, position, imgProps.width, imgProps.height)
    heightLeft -= pageHeight
    while (heightLeft > 0) {
      position = heightLeft - imgProps.height
      pdf.addPage()
      pdf.addImage(imgData, 'PNG', 0, position, imgProps.width, imgProps.height)
      heightLeft -= pageHeight
    }
    pdf.save(`invoice_${tx.id}.pdf`)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-semibold">Checkout</h2>
      <div ref={invoiceRef} className="bg-white border border-gray-100 rounded-xl p-4 mt-4 shadow">
        <h3 className="text-lg font-medium">Invoice</h3>
        <div className="text-sm text-gray-600">Customer: {user?.name}</div>
        <div className="mt-3 space-y-2">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="grid grid-cols-[1fr_auto_auto] gap-2 text-sm">
              <span>{product.name}</span>
              <span>x{quantity}</span>
              <span>${(product.price * quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-4">
          <strong>Total</strong>
          <strong>${total().toFixed(2)}</strong>
        </div>
      </div>
      <button disabled={!items.length} onClick={handlePlaceOrder} className={`mt-4 inline-flex items-center rounded-lg px-4 py-2 text-sm font-medium shadow ${items.length ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}>
        Place order & Download Invoice
      </button>
    </div>
  )
}


