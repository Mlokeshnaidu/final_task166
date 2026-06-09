import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: { name: 'Alex Carter', role: 'Project Manager', email: 'alex.carter@forgetech.com', avatar: 'AC' },
  quotes: JSON.parse(localStorage.getItem('ft_quotes') || '[]'),
  orders: JSON.parse(localStorage.getItem('ft_orders') || JSON.stringify([
    { id: 'ORD-001', client: 'Tata Advanced Systems', service: 'CNC Machining', status: 'Completed', amount: 6800000, date: '2025-07-10', deadline: '2025-08-20' },
    { id: 'ORD-002', client: 'Infosys Campus Facilities', service: 'Structural Steel', status: 'Completed', amount: 4200000, date: '2025-09-05', deadline: '2025-10-15' },
    { id: 'ORD-003', client: 'L&T Defence', service: 'CNC Machining', status: 'In Progress', amount: 9500000, date: '2026-01-12', deadline: '2026-04-30' },
    { id: 'ORD-004', client: 'BHEL Bengaluru', service: 'Welding Services', status: 'In Progress', amount: 3100000, date: '2026-02-18', deadline: '2026-05-10' },
  ])),
  toast: null,
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_QUOTE': {
      const quotes = [...state.quotes, { ...action.payload, id: `QT-${Date.now()}`, date: new Date().toISOString().split('T')[0] }]
      localStorage.setItem('ft_quotes', JSON.stringify(quotes))
      return { ...state, quotes }
    }
    case 'DELETE_QUOTE': {
      const quotes = state.quotes.filter(q => q.id !== action.payload)
      localStorage.setItem('ft_quotes', JSON.stringify(quotes))
      return { ...state, quotes }
    }
    case 'ADD_ORDER': {
      const orders = [...state.orders, { ...action.payload, id: `ORD-${String(state.orders.length + 1).padStart(3,'0')}`, date: new Date().toISOString().split('T')[0] }]
      localStorage.setItem('ft_orders', JSON.stringify(orders))
      return { ...state, orders }
    }
    case 'UPDATE_ORDER': {
      const orders = state.orders.map(o => o.id === action.payload.id ? { ...o, ...action.payload } : o)
      localStorage.setItem('ft_orders', JSON.stringify(orders))
      return { ...state, orders }
    }
    case 'DELETE_ORDER': {
      const orders = state.orders.filter(o => o.id !== action.payload)
      localStorage.setItem('ft_orders', JSON.stringify(orders))
      return { ...state, orders }
    }
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } }
    case 'SET_TOAST':
      return { ...state, toast: action.payload }
    case 'CLEAR_TOAST':
      return { ...state, toast: null }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    if (state.toast) {
      const t = setTimeout(() => dispatch({ type: 'CLEAR_TOAST' }), 3000)
      return () => clearTimeout(t)
    }
  }, [state.toast])

  const showToast = (message, type = 'success') => dispatch({ type: 'SET_TOAST', payload: { message, type } })

  return (
    <AppContext.Provider value={{ state, dispatch, showToast }}>
      {children}
      {state.toast && (
        <div className={`toast ${state.toast.type}`}>
          {state.toast.type === 'success' ? '✓' : '✕'} {state.toast.message}
        </div>
      )}
    </AppContext.Provider>
  )
}

export function useApp() { return useContext(AppContext) }
