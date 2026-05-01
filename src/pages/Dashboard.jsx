import { useEffect, useState } from "react";
import { getDashboard, getOrders } from "../api/orderApi";

import StatsCards from "../components/StatsCards";
import CreateOrder from "../components/CreateOrder";
import OrdersList from "../components/OrdersList";

export default function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [orders, setOrders] = useState([]);

  const loadData = async () => {
    try {
      const d = await getDashboard();
      const o = await getOrders();

      setDashboard(d.data);
      setOrders(o.data);
    } catch (e) {
      console.error("API ERROR:", e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container">
  <div className="title">Dashboard Overview</div>

  <StatsCards data={dashboard} />

  <div className="grid">
    <CreateOrder refresh={loadData} />
    <OrdersList orders={orders} refresh={loadData} />
  </div>
</div>
  );
}