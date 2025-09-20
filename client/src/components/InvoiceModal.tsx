export default function InvoiceModal({
  open, onClose, invoice,
}: { open: boolean; onClose: () => void; invoice?: any }) {
  if (!open || !invoice) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
        <h2 className="text-xl font-semibold mb-2">{invoice.vendorName}</h2>
        <p className="text-sm text-gray-600 mb-1">{invoice.description}</p>
        <div className="text-sm text-gray-700 space-y-1 mb-4">
          <p><b>Amount:</b> {invoice.amount}</p>
          <p><b>Due:</b> {new Date(invoice.dueDate).toLocaleDateString()}</p>
          <p><b>Status:</b> {invoice.paid ? "Paid" : "Open"}</p>
        </div>
        <button onClick={onClose} className="px-4 py-2 rounded bg-black text-white">Close</button>
      </div>
    </div>
  );
}
