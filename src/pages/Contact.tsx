import { useState, type FormEvent } from 'react'
import { CheckCircle2, Mail, MapPin } from 'lucide-react'
import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import { Container, Button, Reveal, Divider } from '../components/ui'
import { useSeo } from '../hooks/useSeo'

const specialties = ['Dental', 'Dermatology & Aesthetic', 'Hair Treatment', 'Physiotherapy', 'Marketing Agency', 'Other']

const inputClass =
  'w-full border border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-3 text-[0.92rem] text-[var(--color-ink)] outline-none transition-colors placeholder:text-[var(--color-ink-faint)] focus:border-[var(--color-signal)]'
const labelClass = 'mb-2 block text-[0.82rem] font-medium text-[var(--color-ink)]'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  useSeo({
    title: 'Book a Demo — Attribera',
    description: 'Book a demo of Attribera and see how your marketing spend connects to patients and revenue.',
    path: '/contact',
  })

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <Layout>
      <PageHero
        eyebrow="Book a Demo"
        title="See Your Marketing Funnel, Traced to Revenue."
        description="Tell us a little about your clinic. We'll walk you through Attribera in a 30-minute call, using examples from your specialty."
      />

      <section>
        <Container className="grid grid-cols-1 gap-14 py-16 md:py-20 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <h2 className="font-display text-[1.3rem] font-medium text-[var(--color-ink)]">What to expect</h2>
            <ul className="mt-6 flex flex-col gap-5">
              {[
                'A 30-minute walkthrough of the platform, using your specialty as the example.',
                'A look at what your own attribution funnel could show, once connected.',
                'A straightforward answer on pricing and rollout timeline — no obligation.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[var(--color-signal)]" />
                  <span className="text-[0.92rem] leading-relaxed text-[var(--color-ink-dim)]">{item}</span>
                </li>
              ))}
            </ul>

            <Divider className="my-8" />

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-[0.9rem] text-[var(--color-ink-dim)]">
                <Mail size={17} className="text-[var(--color-ink-faint)]" />
                hello@attribera.com
              </div>
              <div className="flex items-center gap-3 text-[0.9rem] text-[var(--color-ink-dim)]">
                <MapPin size={17} className="text-[var(--color-ink-faint)]" />
                Serving clinics across India
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="border border-[var(--color-line)] bg-[var(--color-paper)] p-7 md:p-9">
            {submitted ? (
              <div className="flex flex-col items-start gap-3 py-10">
                <CheckCircle2 size={28} className="text-[var(--color-signal)]" />
                <h3 className="font-display text-[1.3rem] font-medium text-[var(--color-ink)]">Request received.</h3>
                <p className="max-w-sm text-[0.92rem] leading-relaxed text-[var(--color-ink-dim)]">
                  We'll reach out within one business day to schedule your walkthrough.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="name">
                      Full name
                    </label>
                    <input id="name" name="name" type="text" required className={inputClass} placeholder="Dr. Ananya Rao" />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="clinic">
                      Clinic name
                    </label>
                    <input id="clinic" name="clinic" type="text" required className={inputClass} placeholder="Bright Smile Dental" />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="email">
                      Work email
                    </label>
                    <input id="email" name="email" type="email" required className={inputClass} placeholder="you@clinic.com" />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="phone">
                      Phone number
                    </label>
                    <input id="phone" name="phone" type="tel" required className={inputClass} placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div>
                  <label className={labelClass} htmlFor="specialty">
                    Specialty
                  </label>
                  <select id="specialty" name="specialty" required className={inputClass} defaultValue="">
                    <option value="" disabled>
                      Select your specialty
                    </option>
                    {specialties.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass} htmlFor="message">
                    Anything specific you want covered? (optional)
                  </label>
                  <textarea id="message" name="message" rows={3} className={inputClass} placeholder="e.g. we run Google and Meta, want to see lead recovery" />
                </div>

                <Button type="submit" size="lg" className="mt-2 w-full">
                  Book Your Attribera Demo
                </Button>
                <p className="text-center text-[0.78rem] text-[var(--color-ink-faint)]">
                  We'll only use these details to contact you about Attribera.
                </p>
              </form>
            )}
          </Reveal>
        </Container>
      </section>
    </Layout>
  )
}
