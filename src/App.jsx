import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import StatsCards from './components/StatsCards';
import ProductList from './components/ProductList';
import SalesChart from './components/SalesChart';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<StatsCards />} />
          <Route path="products" element={<ProductList />} />
          <Route path="analytics" element={<SalesChart />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;