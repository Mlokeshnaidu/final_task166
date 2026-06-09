import React from 'react'

export default function About() {
  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1 className="section-title">About Us</h1>
          <p className="section-subtitle">Founded in 2025 in Bengaluru, India.</p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: '640px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px' }}>Who We Are</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '32px' }}>
            ForgeTech is a Bengaluru-based precision fabrication startup. We serve aerospace, defence, and industrial clients with fast turnaround and zero-compromise quality.
          </p>

          <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px' }}>Our Team</h2>
          <div className="grid-2">
            {[
              { name: 'Arjun Nair', role: 'CEO & Co-Founder' },
              { name: 'Priya Venkatesh', role: 'CTO & Co-Founder' },
              { name: 'Rahul Sharma', role: 'Head of Operations' },
              { name: 'Kavitha Reddy', role: 'Lead Engineer' },
            ].map(m => (
              <div key={m.name} className="card" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--orange-dim)', border: '2px solid var(--orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 700, color: 'var(--orange)', flexShrink: 0 }}>
                  {m.name.split(' ').map(w => w[0]).join('')}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '14px' }}>{m.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
