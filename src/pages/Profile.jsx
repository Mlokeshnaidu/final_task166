import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function Profile() {
  const { state, dispatch, showToast } = useApp()
  const { user } = state
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: user.name, email: user.email, role: user.role })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    return errs
  }

  const save = () => {
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    dispatch({ type: 'UPDATE_USER', payload: { ...form, avatar: form.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) } })
    showToast('Profile updated!')
    setEditing(false)
    setErrors({})
  }

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <div className="section-label">Account</div>
          <h1 className="section-title">Profile</h1>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: '680px' }}>
          <div className="card" style={{ padding: '32px' }}>
            {/* Avatar + name */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
              <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--orange-dim)', border: '2px solid var(--orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 700, color: 'var(--orange)', flexShrink: 0 }}>{user.avatar}</div>
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 700 }}>{user.name}</h2>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{user.role} · {user.email}</div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid-4" style={{ marginBottom: '32px' }}>
              {[
                { label: 'Orders', value: state.orders.length },
                { label: 'Quotes', value: state.quotes.length },
                { label: 'Active', value: state.orders.filter(o => o.status === 'In Progress').length },
                { label: 'Years', value: 1 },
              ].map(({ label, value }) => (
                <div key={label} style={{ background: 'var(--bg-elevated)', borderRadius: '8px', padding: '14px', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-condensed)', fontSize: '26px', fontWeight: 800, color: 'var(--orange)' }}>{value}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Edit form */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontWeight: 700 }}>Personal Information</h3>
              {!editing
                ? <button className="btn btn-outline btn-sm" onClick={() => setEditing(true)}>Edit</button>
                : <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn btn-primary btn-sm" onClick={save}>Save</button>
                    <button className="btn btn-outline btn-sm" onClick={() => { setEditing(false); setErrors({}) }}>Cancel</button>
                  </div>
              }
            </div>

            {editing ? (
              <div className="grid-2">
                {[
                  { label: 'Full Name', key: 'name', type: 'text' },
                  { label: 'Email', key: 'email', type: 'email' },
                  { label: 'Role', key: 'role', type: 'text' },
                ].map(({ label, key, type }) => (
                  <div key={key} className="form-group">
                    <label className="form-label">{label}</label>
                    <input type={type} className={`form-input ${errors[key] ? 'error' : ''}`} value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
                    {errors[key] && <div className="form-error">{errors[key]}</div>}
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid-2">
                {[
                  { label: 'Full Name', value: user.name },
                  { label: 'Email', value: user.email },
                  { label: 'Role', value: user.role },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>{label}</div>
                    <div style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{value}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
