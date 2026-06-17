import { useEffect, useState } from 'react';
import api, { getErrorMessage } from '../api';
import PageHeader from '../components/PageHeader';

const emptyStats = {
  total_products: 0,
  total_customers: 0,
  total_orders: 0,
  low_stock_products: [],
};

function DashboardPage() {
  const [stats, setStats] = useState(emptyStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadStats = async () => {
      try {
        setLoading(true);
        const response = await api.get('/dashboard');
        setStats(response.data);
        setError('');
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  return (
    <div className="page">
      <PageHeader
        title="Dashboard"
        description="A quick view of inventory health, customer count, and order activity."
      />

      {error ? <div className="alert error">{error}</div> : null}

      <div className="stats-grid">
        <div className="stat-card">
          <span>Total Products</span>
          <strong>{loading ? '...' : stats.total_products}</strong>
        </div>
        <div className="stat-card">
          <span>Total Customers</span>
          <strong>{loading ? '...' : stats.total_customers}</strong>
        </div>
        <div className="stat-card">
          <span>Total Orders</span>
          <strong>{loading ? '...' : stats.total_orders}</strong>
        </div>
        <div className="stat-card warning">
          <span>Low Stock Products</span>
          <strong>{loading ? '...' : stats.low_stock_products.length}</strong>
        </div>
      </div>

      <section className="card">
        <div className="section-header">
          <h3>Low Stock Products</h3>
          <p className="muted">Products with quantity in stock below 10.</p>
        </div>
        <div className="table-wrapper" aria-busy={loading}>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>SKU</th>
                <th>Price</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4" className="empty-state-cell">
                    Loading dashboard data...
                  </td>
                </tr>
              ) : stats.low_stock_products.length === 0 ? (
                <tr>
                  <td colSpan="4" className="empty-state-cell">
                    No low stock products.
                  </td>
                </tr>
              ) : (
                stats.low_stock_products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.sku}</td>
                    <td>${Number(product.price).toFixed(2)}</td>
                    <td>{product.quantity_in_stock}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
