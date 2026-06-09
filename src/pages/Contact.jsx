import React from 'react'
import { useForm } from '../hooks'
import { validateContactForm } from '../data'
import { useApp } from '../context/AppContext'

export default function Contact() {
  const { showToast } = useApp()
  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit, reset } = useForm(
    { name: '', email: '', message: '' },
    (v) => {
      const e = {}
      if (!v.name.trim()) e.name = 'Required'
      if (!v.email.trim()) e.email = 'Required'
      if (!v.message.trim()) e.message = 'Required'
      return e
    }
  )

  const onSubmit = async () => {
    await new Promise(r => setTimeout(r, 600))
    showToast('Message sent!', 'success')
    reset()
  }

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1 className="section-title">Contact</h1>
          <p className="section-subtitle">Get in touch — we reply within one business day.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '48px' }}>

            <div>
              <h3 style={{ fontWeight: 700, marginBottom: '20px' }}>Our Details</h3>
              {[
                { label: 'Contact', value: 'Lokesh' },
                { label: 'Phone', value: '+91 93454 91405' },
                { label: 'Email', value: 'lokesh2001.in' },
                { label: 'Location', value: 'Bengaluru, India' },
              ].map(({ label, value }) => (
                <div key={label} style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '2px' }}>{label}</div>
                  <div style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{value}</div>
                </div>
              ))}
            </div>

            <div className="card" style={{ padding: '28px' }}>
              <h3 style={{ fontWeight: 700, marginBottom: '20px' }}>Send a Message</h3>
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="form-group">
                  <label className="form-label">Name *</label>
                  <input name="name" className={`form-input ${touched.name && errors.name ? 'error' : ''}`} value={values.name} onChange={handleChange} onBlur={handleBlur} />
                  {touched.name && errors.name && <div className="form-error">{errors.name}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input name="email" type="email" className={`form-input ${touched.email && errors.email ? 'error' : ''}`} value={values.email} onChange={handleChange} onBlur={handleBlur} />
                  {touched.email && errors.email && <div className="form-error">{errors.email}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea name="message" className={`form-input ${touched.message && errors.message ? 'error' : ''}`} value={values.message} onChange={handleChange} onBlur={handleBlur} style={{ minHeight: '100px' }} />
                  {touched.message && errors.message && <div className="form-error">{errors.message}</div>}
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
