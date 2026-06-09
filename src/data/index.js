export const services = [
  {
    id: 'custom-fabrication',
    slug: 'custom-fabrication',
    icon: '',
    title: 'Custom Metal Fabrication',
    short: 'Precision parts from your blueprints — any shape, any scale.',
    description: 'Our custom metal fabrication service transforms raw materials into precision components. From initial design through final inspection, every piece is built to exact specifications using advanced manufacturing techniques.',
    features: ['Blueprint-to-part in 5–10 days', 'Tolerances down to ±0.001"', 'Carbon, stainless & alloy steel', 'Batch runs from 1 to 10,000+'],
    gallery: ['Steel plate cutting', 'Precision bending', 'Component assembly', 'Final QC inspection'],
    priceFrom: 2500,
    category: 'fabrication',
  },
  {
    id: 'structural-steel',
    slug: 'structural-steel',
    icon: '',
    title: 'Structural Steel',
    short: 'Heavy-duty steel frameworks built to outlast generations.',
    description: 'Engineered structural steel solutions for construction, industrial, and commercial applications. We design, fabricate, and deliver certified structural steel members and assemblies to site-ready standards.',
    features: ['AISC-certified fabrication', 'Beams, columns & trusses', 'Shop & field connections', 'Full NDT inspection'],
    gallery: ['Column fabrication', 'Truss assembly', 'Beam welding', 'Site delivery'],
    priceFrom: 15000,
    category: 'structural',
  },
  {
    id: 'cnc-machining',
    slug: 'cnc-machining',
    icon: '',
    title: 'CNC Machining',
    short: 'Computer-controlled precision for complex geometries.',
    description: 'State-of-the-art 5-axis CNC machining centers deliver complex geometries with repeatable accuracy. Our programmers work from your CAD files to produce parts that meet the most demanding engineering requirements.',
    features: ['5-axis CNC milling', 'CNC turning up to 24" dia', 'CAD/CAM programming', 'Aluminum, titanium, Inconel'],
    gallery: ['5-axis milling', 'CNC lathe work', 'Aerospace part', 'Tight tolerance inspection'],
    priceFrom: 800,
    category: 'machining',
  },
  {
    id: 'welding',
    slug: 'welding',
    icon: '',
    title: 'Welding Services',
    short: 'Certified welding for structural integrity you can trust.',
    description: 'AWS and ASME certified welding across all processes. Our coded welders work with ferrous and non-ferrous metals, producing welds certified for pressure vessels, structural applications, and critical safety components.',
    features: ['TIG, MIG, SMAW, FCAW', 'AWS D1.1 / ASME IX certified', 'Stainless & exotic alloys', 'Full radiographic testing'],
    gallery: ['TIG welding close-up', 'Structural weld', 'Pipe welding', 'X-ray inspection'],
    priceFrom: 1200,
    category: 'welding',
  },
  {
    id: 'laser-cutting',
    slug: 'laser-cutting',
    icon: '',
    title: 'Laser Cutting',
    short: 'Fiber laser precision — clean edges, zero distortion.',
    description: 'High-power fiber laser cutting delivers ultra-clean cuts on sheet metal and plate up to 1" thick. Automated nesting software maximizes material yield while our 24/7 cutting schedule ensures fast turnaround.',
    features: ['Up to 6kW fiber laser power', 'Sheet to 120" × 60"', 'Plate up to 1" thick', '48-hour standard turnaround'],
    gallery: ['Laser cutting sparks', 'Intricate cutout pattern', 'Stacked sheet cutting', 'Finished laser parts'],
    priceFrom: 350,
    category: 'cutting',
  },
  {
    id: 'surface-treatment',
    slug: 'surface-treatment',
    icon: '',
    title: 'Surface Treatment',
    short: 'Protect and finish your components to last.',
    description: 'Complete surface treatment capabilities including industrial painting, powder coating, galvanizing, and specialty coatings. Every treatment is applied to SSPC standards with full traceability documentation.',
    features: ['Powder coating (any RAL color)', 'Hot-dip galvanizing', 'Industrial epoxy painting', 'Zinc-rich primer systems'],
    gallery: ['Powder coating booth', 'Galvanizing bath', 'Spray painting', 'Finished coated parts'],
    priceFrom: 400,
    category: 'finishing',
  },
]

export const teamMembers = [
  { name: 'Arjun Nair', role: 'CEO & Co-Founder', bio: 'Mechanical engineer with 10 years in aerospace manufacturing. Previously at HAL Bengaluru. Founded ForgeTech to bring OEM-grade precision to India\'s growing industrial sector.', initials: 'AN' },
  { name: 'Priya Venkatesh', role: 'CTO & Co-Founder', bio: 'M.Tech in Manufacturing Systems from IISc. Leads all engineering operations and quality systems. Passionate about applying AI to shop-floor quality control.', initials: 'PV' },
  { name: 'Rahul Sharma', role: 'Head of Operations', bio: 'Lean manufacturing specialist with experience at Bosch India. Oversees production scheduling, vendor management, and on-time delivery performance.', initials: 'RS' },
  { name: 'Kavitha Reddy', role: 'Lead Engineer', bio: 'Structural engineer with 8 years in heavy fabrication. Manages all client-facing design reviews and engineering sign-offs for structural projects.', initials: 'KR' },
]

export const stats = [
  { value: 1, suffix: '+', label: 'Years in Operation' },
  { value: 4, suffix: '+', label: 'Projects Completed' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 12, suffix: 'k sqft', label: 'Facility Size' },
]

export const testimonials = [
  { name: 'Suresh Kumar', company: 'Tata Advanced Systems', text: 'ForgeTech delivered our titanium bracket assemblies on schedule with zero dimensional rejections. Exceptional quality for a young company.', rating: 5 },
  { name: 'Anita Desai', company: 'BHEL Bengaluru', text: 'Their CNC machining team held tolerances our previous vendors couldn\'t achieve. We\'ve already placed our second order with them.', rating: 5 },
  { name: 'Vikram Joshi', company: 'L&T Defence', text: 'Responsive, technically sharp, and completely transparent on timelines. ForgeTech is exactly what Indian manufacturing needs.', rating: 5 },
]

export const certifications = ['ISO 9001:2015', 'AWS D1.1 Structural Welding', 'AISC Fabricator Certification', 'ASME Section IX', 'SSPC QP1', 'AS/NZS 1665']

export const validateContactForm = (values) => {
  const errors = {}
  if (!values.name?.trim()) errors.name = 'Name is required'
  if (!values.email?.trim()) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email'
  if (!values.company?.trim()) errors.company = 'Company is required'
  if (!values.service) errors.service = 'Please select a service'
  if (!values.message?.trim()) errors.message = 'Message is required'
  else if (values.message.length < 20) errors.message = 'Message must be at least 20 characters'
  return errors
}

export const validateQuoteForm = (values) => {
  const errors = {}
  if (!values.client?.trim()) errors.client = 'Client name is required'
  if (!values.service) errors.service = 'Select a service'
  if (!values.amount || isNaN(values.amount) || +values.amount <= 0) errors.amount = 'Enter a valid amount'
  if (!values.deadline) errors.deadline = 'Deadline is required'
  if (!values.description?.trim()) errors.description = 'Description is required'
  return errors
}
