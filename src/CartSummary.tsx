import React, { useContext, useState } from "react";
import { AppContext} from "./context";
import "./App.css";

const CartSummary: React.FC = () => {
  const { items, setItems } = useContext(AppContext);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptItems, setReceiptItems] = useState<any[]>([]);

  const purchasedItems = items.filter((i) => i.item_quantity > 0);
  const cartTotal = purchasedItems.reduce((sum, i) => sum + i.item_cost * i.item_quantity, 0);

  const clearCart = () => {
    setItems(items.map((i) => ({ ...i, item_quantity: 0 })));
  };

  const handleBuyNow = () => {
    if (purchasedItems.length === 0) {
      alert("Cart is empty.");
      return;
    }

    // snapshot for receipt
    setReceiptItems(purchasedItems.map((p) => ({ ...p })));

    // deduct stock and clear quantities
    const updated = items.map((i) => {
      const bought = purchasedItems.find((p) => p.item_name === i.item_name);
      if (bought) {
        return {
          ...i,
          stock: Math.max(i.stock - bought.item_quantity, 0),
          item_quantity: 0,
        };
      }
      return i;
    });

    setItems(updated);
    setShowReceipt(true);
  };

  const closeReceipt = () => {
    setShowReceipt(false);
    setReceiptItems([]);
  };

  return (
    <div className="cart-summary">
      <h2>Your Cart</h2>

      {purchasedItems.length === 0 ? (
        <p className="empty">No items in cart</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {purchasedItems.map((p) => (
              <tr key={p.item_name}>
                <td>{p.item_name}</td>
                <td>₱{p.item_cost.toFixed(2)}</td>
                <td>{p.item_quantity}</td>
                <td>₱{(p.item_cost * p.item_quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="cart-footer">
        <p className="cart-total">Total: ₱{cartTotal.toFixed(2)}</p>
        <div className="cart-buttons">
          <button className="btn-clear" onClick={clearCart} disabled={purchasedItems.length === 0}>
            Clear
          </button>
          <button className="btn-buy" onClick={handleBuyNow} disabled={purchasedItems.length === 0}>
            Buy Now
          </button>
        </div>
      </div>

      {showReceipt && (
        <div className="receipt-modal">
          <div className="receipt-card">
            <h3>🧾 Receipt</h3>
            <table className="receipt-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {receiptItems.map((r) => (
                  <tr key={r.item_name}>
                    <td>{r.item_name}</td>
                    <td>₱{r.item_cost.toFixed(2)}</td>
                    <td>{r.item_quantity}</td>
                    <td>₱{(r.item_cost * r.item_quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="receipt-total">
              <strong>Total:</strong> ₱{receiptItems.reduce((s, it) => s + it.item_cost * it.item_quantity, 0).toFixed(2)}
            </p>

            <div className="receipt-actions">
              <button className="btn-close" onClick={closeReceipt}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartSummary;
