import { useEffect, useState } from 'react';
import api, { getErrorMessage } from '../api';
import PageHeader from '../components/PageHeader';

const initialForm = {
  name: '',
  sku: '',
  price: '',
  quantity_in_stock: '',
};

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/products');
      setProducts(response.data);
      setError('');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) {
      return;
    }
    setSubmitting(true);

    const payload = {
      ...form,
      price: Number(form.price),
      quantity_in_stock: Number(form.quantity_in_stock),
    };

    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
      } else {
        await api.post('/products', payload);
      }
      resetForm();
      await loadProducts();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      sku: product.sku,
      price: product.price,
      quantity_in_stock: product.quantity_in_stock,
    });
  };

  const handleDelete = async (productId) => {
    if (deletingId) {
      return;
    }

    const confirmed = window.confirm('Are you sure you want to delete this product?');
    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(productId);
      await api.delete(`/products/${productId}`);
      if (editingId === productId) {
        resetForm();
      }
      await loadProducts();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="page">
      <PageHeader
        title="Products"
        description="Add, update, and remove products while keeping stock and SKU data clean."
      />

      {error ? <div className="alert error">{error}</div> : null}

      <div className="two-column">
        <section className="card">
          <div className="section-header">
            <h3>{editingId ? 'Edit Product' : 'Add Product'}</h3>
          </div>
          <form className="form-grid" onSubmit={handleSubmit}>
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label>
              SKU
              <input name="sku" value={form.sku} onChange={handleChange} required />
            </label>
            <label>
              Price
              <input
                name="price"
                type="number"
                min="0.01"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Quantity In Stock
              <input
                name="quantity_in_stock"
                type="number"
                min="0"
                step="1"
                value={form.quantity_in_stock}
                onChange={handleChange}
                required
              />
            </label>
            <div className="form-actions">
              <button type="submit" disabled={submitting || deletingId !== null}>
                {submitting ? (editingId ? 'Updating...' : 'Creating...') : editingId ? 'Update Product' : 'Add Product'}
              </button>
              {editingId ? (
                <button type="button" className="secondary" onClick={resetForm} disabled={submitting || deletingId !== null}>
                  Cancel
                </button>
              ) : null}
            </div>
          </form>
        </section>

        <section className="card list-card">
          <div className="section-header">
            <h3>Product List</h3>
          </div>
          <div className="table-wrapper list-scroll-area" aria-busy={loading}>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>SKU</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="empty-state-cell">
                      Loading products...
                    </td>
                  </tr>
                ) : products.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-state-cell">
                      No products found.
                    </td>
                  </tr>
                ) : (
                  products.map((product) => (
                    <tr key={product.id}>
                      <td>{product.name}</td>
                      <td>{product.sku}</td>
                      <td>${Number(product.price).toFixed(2)}</td>
                      <td>{product.quantity_in_stock}</td>
                      <td>
                        <div className="inline-actions">
                          <button
                            type="button"
                            className="secondary"
                            onClick={() => startEdit(product)}
                            disabled={submitting || deletingId !== null}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="danger"
                            onClick={() => handleDelete(product.id)}
                            disabled={submitting || deletingId !== null}
                          >
                            {deletingId === product.id ? 'Deleting...' : 'Delete'}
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
    </div>
  );
}

export default ProductsPage;
