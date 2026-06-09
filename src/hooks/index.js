import { useState, useEffect, useRef } from 'react'

// Custom hook: fetch data from API
export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!url) return
    setLoading(true)
    setError(null)
    fetch(url)
      .then(r => { if (!r.ok) throw new Error('Failed to fetch'); return r.json() })
      .then(d => { setData(d); setLoading(false) })
      .catch(e => { setError(e.message); setLoading(false) })
  }, [url])

  return { data, loading, error }
}

// Custom hook: form validation
export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues(prev => ({ ...prev, [name]: value }))
    if (touched[name] && validate) {
      const errs = validate({ ...values, [name]: value })
      setErrors(prev => ({ ...prev, [name]: errs[name] }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    if (validate) {
      const errs = validate(values)
      setErrors(prev => ({ ...prev, [name]: errs[name] }))
    }
  }

  const handleSubmit = (onSubmit) => async (e) => {
    e.preventDefault()
    const allTouched = Object.keys(initialValues).reduce((acc, k) => ({ ...acc, [k]: true }), {})
    setTouched(allTouched)
    if (validate) {
      const errs = validate(values)
      setErrors(errs)
      if (Object.values(errs).some(Boolean)) return
    }
    setIsSubmitting(true)
    await onSubmit(values)
    setIsSubmitting(false)
  }

  const reset = () => { setValues(initialValues); setErrors({}); setTouched({}) }

  return { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit, reset, setValues }
}

// Custom hook: intersection observer for scroll animations
export function useInView(threshold = 0.1) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); obs.disconnect() }
    }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return { ref, inView }
}

// Custom hook: local storage
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial }
    catch { return initial }
  })
  const set = (v) => { setValue(v); localStorage.setItem(key, JSON.stringify(v)) }
  return [value, set]
}

// Custom hook: counter animation
export function useCountUp(target, duration = 1500) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)

  const start = () => {
    if (started) return
    setStarted(true)
    const start = Date.now()
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }

  return { count, start }
}

// Custom hook: debounce
export function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}
