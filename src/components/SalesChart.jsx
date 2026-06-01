import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function SalesChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const mockData = [
      { month: 'Jan', sales: 4000 },
      { month: 'Feb', sales: 5600 },
      { month: 'Mar', sales: 7200 },
      { month: 'Apr', sales: 4800 },
      { month: 'May', sales: 8900 },
      { month: 'Jun', sales: 6500 },
    ];
    setTimeout(() => {
      setData(mockData);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) return <div className="loading-text">Loading chart...</div>;

  return (
    <div className="chart-container">
      <h2>Monthly Sales</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
          <XAxis dataKey="month" stroke="#6C7A8E" />
          <YAxis stroke="#6C7A8E" />
          <Tooltip contentStyle={{ backgroundColor: '#FFF9F0', borderColor: '#E8A87C' }} />
          <Line type="monotone" dataKey="sales" stroke="#FF6B6B" strokeWidth={3} dot={{ fill: '#FF6B6B' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SalesChart;