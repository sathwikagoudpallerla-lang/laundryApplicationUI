import { updateStatus } from "../api/orderApi";

export default function OrdersList({ orders = [], refresh }) {
  const changeStatus = async (id, status) => {
    await updateStatus(id, status);
    refresh();
  };

  return (
    <div className="card">
      <h4>Orders</h4>

      {orders.length === 0 && <p>No orders</p>}

      {orders.map((o) => (
        <div key={o.id} className="order">
          <b>#{o.id}</b> - {o.customerName}
          <div>Status: {o.status}</div>
          <div>₹ {o.totalAmount}</div>

          <button onClick={() => changeStatus(o.id, "PROCESSING")}>
            PROCESSING
          </button>
          <button onClick={() => changeStatus(o.id, "READY")}>
            READY
          </button>
          <button onClick={() => changeStatus(o.id, "DELIVERED")}>
            DELIVERED
          </button>
        </div>
      ))}
    </div>
  );
}