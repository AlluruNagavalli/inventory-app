import { useProductStore } from '../../store/products'
import { useTransactionStore } from '../../store/transactions'
import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas'
import { useRef } from 'react'

export default function AdminDashboard() {
  const products = useProductStore((s) => s.products)
  const updateProduct = useProductStore((s) => s.updateProduct)
  const transactions = useTransactionStore((s) => s.transactions)
  const invoiceRef = useRef(null)

  const downloadInvoice = async (tx) => {
    // Render a quick invoice view for this tx
    const node = document.createElement('div')
    node.style.padding = '16px'
    node.style.width = '800px'
    node.innerHTML = `<h3>Invoice ${tx.id}</h3>
      <div>Date: ${new Date(tx.createdAt).toLocaleString()}</div>
      <div style="margin-top:8px">Items:</div>
      ${tx.items
        .map(
          ({ product, quantity }) => `
        <div style="display:flex;justify-content:space-between">
          <span>${product.name}</span>
          <span>x${quantity}</span>
          <span>$${(product.price * quantity).toFixed(2)}</span>
        </div>`
        )
        .join('')}
      <div style="display:flex;justify-content:space-between;margin-top:12px">
        <strong>Total</strong>
        <strong>$${tx.total.toFixed(2)}</strong>
      </div>`
    document.body.appendChild(node)
    const canvas = await html2canvas(node)
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const pageWidth = pdf.internal.pageSize.getWidth()
    const imgHeight = (canvas.height * pageWidth) / canvas.width
    pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, imgHeight)
    pdf.save(`invoice_${tx.id}.pdf`)
    document.body.removeChild(node)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
      <div className="grid gap-6 mt-4">
        <section className="bg-white border border-gray-100 rounded-xl p-4 shadow">
          <h3 className="text-lg font-medium">Products</h3>
          <div className="grid gap-3 mt-3">
            {products.map((p) => (
              <div key={p.id} className="grid grid-cols-[1fr_auto_auto] gap-3 items-center">
                <span>{p.name} (${p.price.toFixed(2)})</span>
                <input type="number" min={0} value={p.quantity} onChange={(e) => updateProduct(p.id, { quantity: parseInt(e.target.value || '0') })} className="w-24 rounded border-gray-300 focus:ring-indigo-500 focus:border-indigo-500" />
                <span className="text-sm text-gray-500">stock</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-gray-100 rounded-xl p-4 shadow">
          <h3 className="text-lg font-medium">Transactions</h3>
          {transactions.length === 0 ? (
            <div className="text-gray-600 mt-2">No transactions yet.</div>
          ) : (
            <div className="grid gap-3 mt-3">
              {transactions.map((tx) => (
                <div key={tx.id} className="grid grid-cols-[1fr_auto] gap-3 items-center">
                  <div>
                    <div className="font-medium">{tx.id} • {new Date(tx.createdAt).toLocaleString()}</div>
                    <div className="text-xs text-gray-500">{tx.items.length} items • ${tx.total.toFixed(2)}</div>
                  </div>
                  <button onClick={() => downloadInvoice(tx)} className="inline-flex items-center rounded-lg bg-indigo-600 text-white px-3 py-1.5 text-sm shadow hover:bg-indigo-700">Download Invoice</button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      <div ref={invoiceRef} className="hidden" />
    </div>
  )
}


