import { useState } from "react";
import { createOrder } from "../api/orderApi";

export default function CreateOrder({ refresh }) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [items, setItems] = useState([]);

  const addItem = () => {
    setItems([...items, { garmentType: "", quantity: 1, price: 0 }]);
  };

  const handleChange = (i, field, value) => {
    const updated = [...items];
    updated[i][field] = value;
    setItems(updated);
  };

  const submit = async () => {
    if (!items.length) {
      alert("Add items first");
      return;
    }

    await createOrder({
      customerName,
      phone,
      orderItemsVo: items,
    });

    setCustomerName("");
    setPhone("");
    setItems([]);
    refresh();
  };

  return (
    <div className="card">
      <h4>Create Order</h4>

      <input
        placeholder="Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />

      <input
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      {items.map((item, i) => (
        <div key={i}>
          <input
            placeholder="Garment"
            onChange={(e) =>
              handleChange(i, "garmentType", e.target.value)
            }
          />
          <input
            type="number"
            placeholder="Qty"
            onChange={(e) =>
              handleChange(i, "quantity", e.target.value)
            }
          />
          <input
            type="number"
            placeholder="Price"
            onChange={(e) =>
              handleChange(i, "price", e.target.value)
            }
          />
        </div>
      ))}

      <button onClick={addItem}>Add Item</button>
      <button onClick={submit}>Submit</button>
    </div>
  );
}