import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services/index'
import ServiceDetail from './pages/Services/ServiceDetail'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'

function NotFound() {
  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div>
        <div style={{ fontFamily: 'var(--font-condensed)', fontSize: '120px', fontWeight: 800, color: 'var(--orange)', opacity: 0.3, lineHeight: 1 }}>404</div>
        <h2 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '12px' }}>Page Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '28px' }}>The page you're looking for doesn't exist or has been moved.</p>
        <a href="/" className="btn btn-primary">Back to Home</a>
      </div>
    </div>
  )
}

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '72px' }}>
        {children}
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            {/* Nested routes for services */}
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  )
}
