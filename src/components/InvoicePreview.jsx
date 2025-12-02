import { Download, Printer } from 'lucide-react';

function InvoicePreview({
  invoiceData,
  calculateSubtotal,
  calculateTax,
  calculateTotal
}) {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 print:shadow-none">
      <div className="flex justify-between items-center mb-6 print:hidden">
        <h2 className="text-2xl font-bold text-gray-800">Invoice Preview</h2>
        <div className="flex gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <Printer size={18} />
            Print
          </button>
          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download size={18} />
            Download PDF
          </button>
        </div>
      </div>

      <div id="invoice-content" className="print:p-8">
        <div className="border-b-2 border-gray-300 pb-6 mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">INVOICE</h1>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-600">Invoice Number</p>
              <p className="text-lg font-semibold text-gray-900">{invoiceData.invoiceNumber || '-'}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Invoice Date</p>
              <p className="text-lg font-semibold text-gray-900">
                {invoiceData.invoiceDate ? new Date(invoiceData.invoiceDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                }) : '-'}
              </p>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">Bill To:</h3>
          <div className="text-gray-900">
            <p className="text-xl font-semibold mb-1">{invoiceData.clientName || 'Client Name'}</p>
            <p className="text-sm whitespace-pre-line">{invoiceData.clientAddress || 'Client Address'}</p>
            {invoiceData.clientEmail && (
              <p className="text-sm mt-1">Email: {invoiceData.clientEmail}</p>
            )}
            {invoiceData.clientPhone && (
              <p className="text-sm">Phone: {invoiceData.clientPhone}</p>
            )}
          </div>
        </div>

        <div className="mb-8">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700 uppercase">
                  Description
                </th>
                <th className="text-right py-3 px-2 text-sm font-semibold text-gray-700 uppercase w-20">
                  Qty
                </th>
                <th className="text-right py-3 px-2 text-sm font-semibold text-gray-700 uppercase w-24">
                  Rate
                </th>
                <th className="text-right py-3 px-2 text-sm font-semibold text-gray-700 uppercase w-28">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {invoiceData.items.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-8 text-gray-500">
                    No items added
                  </td>
                </tr>
              ) : (
                invoiceData.items.map((item, index) => (
                  <tr key={item.id} className="border-b border-gray-200">
                    <td className="py-3 px-2 text-gray-900">
                      {item.description || `Item ${index + 1}`}
                    </td>
                    <td className="py-3 px-2 text-right text-gray-900">{item.quantity}</td>
                    <td className="py-3 px-2 text-right text-gray-900">
                      ${item.rate.toFixed(2)}
                    </td>
                    <td className="py-3 px-2 text-right text-gray-900 font-semibold">
                      ${item.amount.toFixed(2)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end mb-8">
          <div className="w-64">
            <div className="flex justify-between py-2 text-gray-700">
              <span>Subtotal:</span>
              <span className="font-semibold">${calculateSubtotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2 text-gray-700">
              <span>Tax ({invoiceData.taxRate}%):</span>
              <span className="font-semibold">${calculateTax().toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-3 border-t-2 border-gray-300 text-lg font-bold text-gray-900">
              <span>Total:</span>
              <span>${calculateTotal().toFixed(2)}</span>
            </div>
          </div>
        </div>

        {invoiceData.notes && (
          <div className="border-t border-gray-300 pt-6">
            <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">Notes:</h3>
            <p className="text-sm text-gray-700 whitespace-pre-line">{invoiceData.notes}</p>
          </div>
        )}

        <div className="text-center mt-12 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600">Thank you for your business!</p>
        </div>
      </div>
    </div>
  );
}

export default InvoicePreview;
