import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', background: '#0d0d0d' }}>
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
          <p style={{ color: 'var(--orange)', fontSize: '13px', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px' }}>Est. 2025 — Bengaluru, India</p>
          <h1 style={{ fontFamily: 'var(--font-condensed)', fontSize: 'clamp(42px, 7vw, 80px)', fontWeight: 800, lineHeight: 1, marginBottom: '20px' }}>
            ForgeTech<br /><span style={{ color: 'var(--orange)' }}>Industrial Fabrication</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', maxWidth: '420px', marginBottom: '32px' }}>
            Precision metal fabrication for aerospace, defence, and industry.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link to="/contact" className="btn btn-primary">Get a Quote</Link>
            <Link to="/services" className="btn btn-outline">Services</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '32px' }}>What We Do</h2>
          <div className="grid-3">
            {[
              { title: 'CNC Machining', desc: 'High-precision parts to tight tolerances.' },
              { title: 'Structural Steel', desc: 'Fabrication for industrial and commercial projects.' },
              { title: 'Welding', desc: 'ASME-coded welding for critical applications.' },
              { title: 'Laser Cutting', desc: 'Fast, accurate cutting in any material.' },
              { title: 'Custom Fabrication', desc: 'One-off and production runs, any complexity.' },
              { title: 'Quality Inspection', desc: 'Full dimensional and material certification.' },
            ].map(s => (
              <div key={s.title} className="card">
                <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '4px' }}>{s.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--orange)', padding: '48px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: '#fff', fontWeight: 800, fontSize: '22px', marginBottom: '8px' }}>Ready to start a project?</h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '14px', marginBottom: '20px' }}>We respond within 24 hours.</p>
          <Link to="/contact" style={{ background: '#fff', color: 'var(--orange)', padding: '10px 24px', borderRadius: '4px', fontWeight: 700, fontSize: '14px' }}>Contact Us</Link>
        </div>
      </section>
    </div>
  )
}
