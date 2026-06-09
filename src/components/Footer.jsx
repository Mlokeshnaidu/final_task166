import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', padding: '32px 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ fontFamily: 'var(--font-condensed)', fontWeight: 800, fontSize: '18px', letterSpacing: '1px' }}>FORGETECH</div>
        <div style={{ display: 'flex', gap: '24px' }}>
          {[['Home', '/'], ['About', '/about'], ['Projects', '/projects'], ['Services', '/services'], ['Contact', '/contact']].map(([label, path]) => (
            <Link key={path} to={path} style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{label}</Link>
          ))}
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          +91 93454 91405 · lokesh2001.in · Bengaluru, India
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', width: '100%' }}>© 2025 ForgeTech · Lokesh</p>
      </div>
    </footer>
  )
}
