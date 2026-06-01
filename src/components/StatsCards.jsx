import { useState, useEffect } from 'react';

function StatsCards() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalRevenue: 0,
    pendingOrders: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data (or you can fetch from your JSON server later)
    setTimeout(() => {
      setStats({
        totalProducts: 8,
        totalRevenue: 3245,
        pendingOrders: 12
      });
      setLoading(false);
    }, 500);
  }, []);

  if (loading) return <div className="loading-text">Loading dashboard...</div>;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <h3>Total Products</h3>
        <div className="stat-number">{stats.totalProducts}</div>
      </div>
      <div className="stat-card">
        <h3>Total Revenue</h3>
        <div className="stat-number">${stats.totalRevenue}</div>
      </div>
      <div className="stat-card">
        <h3>Pending Orders</h3>
        <div className="stat-number">{stats.pendingOrders}</div>
      </div>
    </div>
  );
}

export default StatsCards;