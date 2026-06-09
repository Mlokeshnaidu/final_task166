import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useForm } from '../hooks'
import { validateQuoteForm, services } from '../data'

function StatusBadge({ status }) {
  const map = { 'Completed': 'badge-success', 'In Progress': 'badge-orange', 'Pending': 'badge-warning', 'Cancelled': 'badge-danger' }
  return <span className={`badge ${map[status] || 'badge-steel'}`}>{status}</span>
}

export default function Dashboard() {
  const { state, dispatch, showToast } = useApp()
  const [tab, setTab] = useState('orders')
  const [showQuoteForm, setShowQuoteForm] = useState(false)
  const [editOrder, setEditOrder] = useState(null)

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit, reset } = useForm(
    { client: '', service: '', amount: '', deadline: '', description: '' },
    validateQuoteForm
  )

  const onAddQuote = async (vals) => {
    await new Promise(r => setTimeout(r, 400))
    dispatch({ type: 'ADD_QUOTE', payload: { ...vals, status: 'Draft', amount: Number(vals.amount) } })
    showToast('Quote created!')
    reset()
    setShowQuoteForm(false)
  }

  const totalRevenue = state.orders.filter(o => o.status === 'Completed').reduce((s, o) => s + (o.amount || 0), 0)

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <div className="section-label">Operations</div>
          <h1 className="section-title">Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage orders and quotes.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* KPIs */}
          <div className="grid-4" style={{ marginBottom: '36px' }}>
            {[
              { label: 'Total Orders', value: state.orders.length },
              { label: 'Active', value: state.orders.filter(o => o.status === 'In Progress').length },
              { label: 'Pending', value: state.orders.filter(o => o.status === 'Pending').length },
              { label: 'Revenue', value: `₹${(totalRevenue / 100000).toFixed(1)}L` },
            ].map(({ label, value }) => (
              <div key={label} className="stat-card">
                <div className="stat-number">{value}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', marginBottom: '28px' }}>
            {['orders', 'quotes'].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{ padding: '10px 24px', background: 'none', border: 'none', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', color: tab === t ? 'var(--orange)' : 'var(--text-secondary)', borderBottom: `2px solid ${tab === t ? 'var(--orange)' : 'transparent'}`, cursor: 'pointer', marginBottom: '-1px' }}>
                {t === 'orders' ? `Orders (${state.orders.length})` : `Quotes (${state.quotes.length})`}
              </button>
            ))}
          </div>

          {/* Orders */}
          {tab === 'orders' && (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>ID</th><th>Client</th><th>Service</th><th>Status</th><th>Amount</th><th>Deadline</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {state.orders.map(order => (
                    <tr key={order.id}>
                      <td style={{ fontFamily: 'monospace', color: 'var(--orange)' }}>{order.id}</td>
                      <td style={{ fontWeight: 500 }}>{order.client}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{order.service}</td>
                      <td><StatusBadge status={order.status} /></td>
                      <td style={{ fontWeight: 600 }}>₹{(order.amount / 100000).toFixed(1)}L</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{order.deadline}</td>
                      <td>
                        <button className="btn btn-danger btn-sm" onClick={() => { if (confirm('Delete?')) { dispatch({ type: 'DELETE_ORDER', payload: order.id }); showToast('Order removed', 'error') } }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Quotes */}
          {tab === 'quotes' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
                <button className="btn btn-primary" onClick={() => setShowQuoteForm(!showQuoteForm)}>
                  {showQuoteForm ? 'Cancel' : '+ New Quote'}
                </button>
              </div>

              {showQuoteForm && (
                <div className="card" style={{ marginBottom: '28px', padding: '28px' }}>
                  <h3 style={{ fontWeight: 700, marginBottom: '20px' }}>New Quote</h3>
                  <form onSubmit={handleSubmit(onAddQuote)} noValidate>
                    <div className="grid-2">
                      <div className="form-group">
                        <label className="form-label">Client *</label>
                        <input name="client" className={`form-input ${touched.client && errors.client ? 'error' : ''}`} placeholder="Company Name" value={values.client} onChange={handleChange} onBlur={handleBlur} />
                        {touched.client && errors.client && <div className="form-error">{errors.client}</div>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">Service *</label>
                        <select name="service" className={`form-select ${touched.service && errors.service ? 'error' : ''}`} value={values.service} onChange={handleChange} onBlur={handleBlur}>
                          <option value="">Select...</option>
                          {services.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                        </select>
                        {touched.service && errors.service && <div className="form-error">{errors.service}</div>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">Amount (₹) *</label>
                        <input name="amount" type="number" className={`form-input ${touched.amount && errors.amount ? 'error' : ''}`} placeholder="500000" value={values.amount} onChange={handleChange} onBlur={handleBlur} />
                        {touched.amount && errors.amount && <div className="form-error">{errors.amount}</div>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">Deadline *</label>
                        <input name="deadline" type="date" className={`form-input ${touched.deadline && errors.deadline ? 'error' : ''}`} value={values.deadline} onChange={handleChange} onBlur={handleBlur} />
                        {touched.deadline && errors.deadline && <div className="form-error">{errors.deadline}</div>}
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Description *</label>
                      <textarea name="description" className={`form-input ${touched.description && errors.description ? 'error' : ''}`} placeholder="Project scope..." value={values.description} onChange={handleChange} onBlur={handleBlur} />
                      {touched.description && errors.description && <div className="form-error">{errors.description}</div>}
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? 'Creating...' : 'Create Quote'}</button>
                  </form>
                </div>
              )}

              {state.quotes.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
                  <div style={{ fontWeight: 600 }}>No quotes yet. Create one above.</div>
                </div>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr><th>ID</th><th>Client</th><th>Service</th><th>Amount</th><th>Deadline</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                      {state.quotes.map(q => (
                        <tr key={q.id}>
                          <td style={{ fontFamily: 'monospace', color: 'var(--orange)' }}>{q.id}</td>
                          <td style={{ fontWeight: 500 }}>{q.client}</td>
                          <td style={{ color: 'var(--text-secondary)' }}>{q.service}</td>
                          <td style={{ fontWeight: 600 }}>₹{Number(q.amount).toLocaleString()}</td>
                          <td style={{ color: 'var(--text-secondary)' }}>{q.deadline}</td>
                          <td><button className="btn btn-danger btn-sm" onClick={() => { dispatch({ type: 'DELETE_QUOTE', payload: q.id }); showToast('Quote deleted', 'error') }}>Delete</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
