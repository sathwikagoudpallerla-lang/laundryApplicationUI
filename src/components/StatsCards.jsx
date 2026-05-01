export default function StatsCards({ data }) {
  if (!data) return <p>Loading dashboard...</p>;

  return (
    <div className="cards">
      <div className="card">
        <h4>Total Orders</h4>
        <p>{data.totalOrders}</p>
      </div>

      <div className="card">
        <h4>Total Revenue</h4>
        <p>₹ {data.totalRevenue}</p>
      </div>

      <div className="card">
        <h4>Status</h4>
        <p>Received: {data.statusData?.RECEIVED || 0}</p>
        <p>Delivered: {data.statusData?.DELIVERED || 0}</p>
      </div>
    </div>
  );
}