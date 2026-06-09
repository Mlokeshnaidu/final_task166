import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { services } from '../../data'
import { Outlet } from 'react-router-dom'

export default function Services() {
  const location = useLocation()
  const isRoot = location.pathname === '/services'
  if (!isRoot) return <Outlet />

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <div className="section-label">What We Offer</div>
          <h1 className="section-title">Our Services</h1>
          <p className="section-subtitle">Six integrated capabilities, all under one roof in Bengaluru.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {services.map(service => (
              <Link key={service.id} to={`/services/${service.slug}`} className="card" style={{ textDecoration: 'none', display: 'block' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <span className="badge badge-orange">{service.category}</span>
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>{service.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>{service.short}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Starting from</div>
                  <div style={{ fontFamily: 'var(--font-condensed)', fontSize: '20px', fontWeight: 800, color: 'var(--orange)' }}>₹{(service.priceFrom / 100).toFixed(0)}K</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
