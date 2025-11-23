export function CheckoutPanel() {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold">Checkout (simulation)</h3>
      <p className="mt-2 text-sm text-gray-600">Build orders from QR menu with modifiers and upsells.</p>
      <div className="mt-3 flex justify-between text-sm">
        <span>Subtotal</span>
        <span>€41.00</span>
      </div>
      <div className="flex justify-between text-sm text-gray-600">
        <span>Service</span>
        <span>€4.10</span>
      </div>
      <div className="mt-2 flex justify-between text-base font-semibold">
        <span>Total</span>
        <span>€45.10</span>
      </div>
      <button className="mt-4 w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white">Place order</button>
    </div>
  );
}
