import { useEffect, useState } from 'react';
import api, { getErrorMessage } from '../api';
import PageHeader from '../components/PageHeader';

const initialForm = {
  full_name: '',
  email: '',
  phone: '',
};

function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  const loadCustomers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/customers');
      setCustomers(response.data);
      setError('');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) {
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/customers', form);
      setForm(initialForm);
      await loadCustomers();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (customerId) => {
    if (deletingId) {
      return;
    }

    const confirmed = window.confirm('Are you sure you want to delete this customer?');
    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(customerId);
      await api.delete(`/customers/${customerId}`);
      await loadCustomers();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="page">
      <PageHeader
        title="Customers"
        description="Capture customers and keep order ownership tied to unique email addresses."
      />

      {error ? <div className="alert error">{error}</div> : null}

      <div className="two-column">
        <section className="card">
          <div className="section-header">
            <h3>Add Customer</h3>
          </div>
          <form className="form-grid" onSubmit={handleSubmit}>
            <label>
              Full Name
              <input name="full_name" value={form.full_name} onChange={handleChange} required />
            </label>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={handleChange} required />
            </label>
            <label>
              Phone
              <input name="phone" value={form.phone} onChange={handleChange} required />
            </label>
            <div className="form-actions">
              <button type="submit" disabled={submitting || deletingId !== null}>
                {submitting ? 'Creating...' : 'Add Customer'}
              </button>
            </div>
          </form>
        </section>

        <section className="card list-card">
          <div className="section-header">
            <h3>Customer List</h3>
          </div>
          <div className="table-wrapper list-scroll-area" aria-busy={loading}>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="4" className="empty-state-cell">
                      Loading customers...
                    </td>
                  </tr>
                ) : customers.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="empty-state-cell">
                      No customers found.
                    </td>
                  </tr>
                ) : (
                  customers.map((customer) => (
                    <tr key={customer.id}>
                      <td>{customer.full_name}</td>
                      <td>{customer.email}</td>
                      <td>{customer.phone}</td>
                      <td>
                        <button
                          type="button"
                          className="danger"
                          onClick={() => handleDelete(customer.id)}
                          disabled={submitting || deletingId !== null}
                        >
                          {deletingId === customer.id ? 'Deleting...' : 'Delete'}
                        </button>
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

export default CustomersPage;
