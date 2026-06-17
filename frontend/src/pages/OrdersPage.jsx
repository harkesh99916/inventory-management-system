import { useEffect, useMemo, useState } from 'react';
import api, { getErrorMessage } from '../api';
import PageHeader from '../components/PageHeader';

const emptyItem = { product_id: '', quantity: 1 };

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [customerId, setCustomerId] = useState('');
  const [items, setItems] = useState([emptyItem]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [loadingDetailsId, setLoadingDetailsId] = useState(null);
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      const [ordersResponse, customersResponse, productsResponse] = await Promise.all([
        api.get('/orders'),
        api.get('/customers'),
        api.get('/products'),
      ]);

      setOrders(ordersResponse.data);
      setCustomers(customersResponse.data);
      setProducts(productsResponse.data);
      setError('');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addItem = () => {
    setItems((current) => [...current, emptyItem]);
  };

  const updateItem = (index, field, value) => {
    setItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    );
  };

  const removeItem = (index) => {
    setItems((current) => current.filter((_, itemIndex) => itemIndex !== index));
  };

  const resetForm = () => {
    setCustomerId('');
    setItems([emptyItem]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) {
      return;
    }
    setSubmitting(true);

    const payload = {
      customer_id: Number(customerId),
      items: items.map((item) => ({
        product_id: Number(item.product_id),
        quantity: Number(item.quantity),
      })),
    };

    try {
      const response = await api.post('/orders', payload);
      resetForm();
      setSelectedOrder(response.data);
      await loadData();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleViewDetails = async (orderId) => {
    if (loadingDetailsId !== null) {
      return;
    }

    try {
      setLoadingDetailsId(orderId);
      const response = await api.get(`/orders/${orderId}`);
      setSelectedOrder(response.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoadingDetailsId(null);
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (deletingId) {
      return;
    }

    const confirmed = window.confirm('Are you sure you want to delete this order?');
    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(orderId);
      await api.delete(`/orders/${orderId}`);
      if (selectedOrder?.id === orderId) {
        setSelectedOrder(null);
      }
      await loadData();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  };

  const estimatedTotal = useMemo(() => {
    return items.reduce((sum, item) => {
      const product = products.find((entry) => entry.id === Number(item.product_id));
      if (!product) {
        return sum;
      }
      return sum + Number(product.price) * Number(item.quantity || 0);
    }, 0);
  }, [items, products]);

  return (
    <div className="page">
      <PageHeader
        title="Orders"
        description="Create orders with stock validation, view order history, and inspect item-level details."
      />

      {error ? <div className="alert error">{error}</div> : null}

      <div className="two-column orders-layout">
        <section className="card order-form-card">
          <div className="section-header">
            <h3>Create Order</h3>
          </div>

          <form className="form-grid" onSubmit={handleSubmit}>
            <label>
              Customer
              <select value={customerId} onChange={(event) => setCustomerId(event.target.value)} required>
                <option value="">Select Customer</option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.full_name} ({customer.email})
                  </option>
                ))}
              </select>
            </label>

            <div className="order-items">
              {items.map((item, index) => (
                <div key={`${index}-${item.product_id}`} className="order-item-row">
                  <label>
                    Product
                    <select
                      value={item.product_id}
                      onChange={(event) => updateItem(index, 'product_id', event.target.value)}
                      required
                    >
                      <option value="">Select Product</option>
                      {products.map((product) => (
                        <option key={product.id} value={product.id}>
                          {product.name} ({product.sku}) - Stock: {product.quantity_in_stock}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Quantity
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={item.quantity}
                      onChange={(event) => updateItem(index, 'quantity', event.target.value)}
                      required
                    />
                  </label>
                  <button
                    type="button"
                    className="danger"
                    onClick={() => removeItem(index)}
                    disabled={items.length === 1}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="form-actions">
              <button type="button" className="secondary" onClick={addItem} disabled={submitting || deletingId !== null || loadingDetailsId !== null}>
                Add Item
              </button>
              <button type="submit" disabled={submitting || deletingId !== null || loadingDetailsId !== null}>
                {submitting ? 'Creating Order...' : 'Submit Order'}
              </button>
            </div>

            <p className="muted">Estimated total: ${estimatedTotal.toFixed(2)}</p>
          </form>
        </section>

        <section className="card list-card order-list-card">
          <div className="section-header">
            <h3>Orders</h3>
          </div>
          <div className="table-wrapper list-scroll-area" aria-busy={loading}>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="empty-state-cell">
                      Loading orders...
                    </td>
                  </tr>
                ) : orders.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-state-cell">
                      No orders found.
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.customer.full_name}</td>
                      <td>${Number(order.total_amount).toFixed(2)}</td>
                      <td>{new Date(order.created_at).toLocaleString()}</td>
                      <td>
                        <div className="inline-actions">
                          <button
                            type="button"
                            className="secondary"
                            onClick={() => handleViewDetails(order.id)}
                            disabled={submitting || deletingId !== null || loadingDetailsId !== null}
                          >
                            {loadingDetailsId === order.id ? 'Loading Details...' : 'View Details'}
                          </button>
                          <button
                            type="button"
                            className="danger"
                            onClick={() => handleDeleteOrder(order.id)}
                            disabled={submitting || deletingId !== null || loadingDetailsId !== null}
                          >
                            {deletingId === order.id ? 'Deleting...' : 'Delete'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="card">
        <div className="section-header">
          <h3>Order Details</h3>
        </div>
        {loadingDetailsId !== null ? (
          <p className="muted">Loading order details...</p>
        ) : !selectedOrder ? (
          <p className="muted">Select an order to inspect its customer, timestamps, and line items.</p>
        ) : (
          <div className="order-details">
            <div className="detail-grid order-summary-grid">
              <div className="detail-card">
                <span className="detail-label">Order ID</span>
                <strong className="detail-value">#{selectedOrder.id}</strong>
              </div>
              <div className="detail-card">
                <span className="detail-label">Customer</span>
                <strong className="detail-value">{selectedOrder.customer.full_name}</strong>
              </div>
              <div className="detail-card">
                <span className="detail-label">Email</span>
                <strong className="detail-value">{selectedOrder.customer.email}</strong>
              </div>
              <div className="detail-card">
                <span className="detail-label">Total</span>
                <strong className="detail-value">${Number(selectedOrder.total_amount).toFixed(2)}</strong>
              </div>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>SKU</th>
                    <th>Quantity</th>
                    <th>Unit Price</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrder.items.map((item) => (
                    <tr key={item.id}>
                      <td>{item.product.name}</td>
                      <td>{item.product.sku}</td>
                      <td>{item.quantity}</td>
                      <td>${Number(item.unit_price).toFixed(2)}</td>
                      <td>${Number(item.subtotal).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default OrdersPage;
