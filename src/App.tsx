import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

const Home = lazy(() => import('./pages/Home'))
const Product = lazy(() => import('./pages/Product'))
const Solutions = lazy(() => import('./pages/Solutions'))
const Dental = lazy(() => import('./pages/Dental'))
const Dermatology = lazy(() => import('./pages/Dermatology'))
const Agencies = lazy(() => import('./pages/Agencies'))
const Pricing = lazy(() => import('./pages/Pricing'))
const Integrations = lazy(() => import('./pages/Integrations'))
const Resources = lazy(() => import('./pages/Resources'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Privacy = lazy(() => import('./pages/legal/Privacy'))
const Terms = lazy(() => import('./pages/legal/Terms'))
const DataProcessing = lazy(() => import('./pages/legal/DataProcessing'))
const Security = lazy(() => import('./pages/legal/Security'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[var(--color-paper)]" />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/solutions/dental" element={<Dental />} />
        <Route path="/solutions/dermatology" element={<Dermatology />} />
        <Route path="/solutions/agencies" element={<Agencies />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/integrations" element={<Integrations />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/legal/privacy" element={<Privacy />} />
        <Route path="/legal/terms" element={<Terms />} />
        <Route path="/legal/data-processing" element={<DataProcessing />} />
        <Route path="/legal/security" element={<Security />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}
