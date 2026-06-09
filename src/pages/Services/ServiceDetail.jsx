import React from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { services } from '../../data'
import { useApp } from '../../context/AppContext'

export default function ServiceDetail() {
  const { slug } = useParams()
  const { showToast } = useApp()
  const service = services.find(s => s.slug === slug)
  if (!service) return <Navigate to="/services" replace />

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: '14px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>
            <Link to="/" style={{ color: 'var(--text-muted)' }}>Home</Link>
            <span>/</span>
            <Link to="/services" style={{ color: 'var(--text-muted)' }}>Services</Link>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)' }}>{service.title}</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '24px' }}>
            <div>
              <div className="section-label">{service.category}</div>
              <h1 className="section-title">{service.title}</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>{service.short}</p>
            </div>
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px', minWidth: '200px' }}>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>Starting from</div>
              <div style={{ fontFamily: 'var(--font-condensed)', fontSize: '32px', fontWeight: 800, color: 'var(--orange)', lineHeight: 1, marginBottom: '12px' }}>₹{(service.priceFrom / 100).toFixed(0)}K</div>
              <Link to="/contact" onClick={() => showToast(`Quote request for ${service.title}`)} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Request Quote</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
            <div>
              <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '16px' }}>Overview</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '15px' }}>{service.description}</p>
            </div>
            <div className="card">
              <h4 style={{ fontWeight: 700, marginBottom: '12px', color: 'var(--orange)' }}>Key Capabilities</h4>
              {service.features.map(f => (
                <div key={f} style={{ display: 'flex', gap: '8px', marginBottom: '10px', fontSize: '13px' }}>
                  <span style={{ color: 'var(--orange)', flexShrink: 0 }}>✓</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
