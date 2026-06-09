import React from 'react'

const projects = [
  { id: 1, title: 'Aerospace Bracket Assembly', client: 'Tata Advanced Systems', value: '₹68L', year: 2025, desc: '320 titanium brackets machined to tight tolerance for a commercial aerospace program.' },
  { id: 2, title: 'Structural Steel Mezzanine', client: 'Infosys Campus Facilities', value: '₹42L', year: 2025, desc: 'Multi-level mezzanine for an IT campus warehouse in Electronic City, Bengaluru.' },
  { id: 3, title: 'Defence Vehicle Panels', client: 'L&T Defence', value: '₹95L', year: 2026, desc: 'High-hardness steel panels for a light armoured vehicle program with full certification.' },
  { id: 4, title: 'Industrial Pipe Manifold', client: 'BHEL Bengaluru', value: '₹31L', year: 2026, desc: 'ASME-coded stainless steel manifold for a power plant auxiliary system.' },
]

export default function Projects() {
  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1 className="section-title">Projects</h1>
          <p className="section-subtitle">4 completed projects since 2025.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {projects.map(p => (
              <div key={p.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{p.client}</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{p.year}</span>
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '8px' }}>{p.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '12px' }}>{p.desc}</p>
                <div style={{ fontWeight: 700, color: 'var(--orange)' }}>{p.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
