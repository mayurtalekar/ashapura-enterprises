import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaCheckCircle } from 'react-icons/fa'
import PageBanner from '../../components/common/PageBanner/PageBanner'
import Button from '../../components/common/Button/Button'
import Reveal from '../../components/common/Reveal'
import usePageTitle from '../../hooks/usePageTitle'
import siteConfig from '../../data/siteConfig'
import { contact } from '../../data/pageContent'
import './Contact.css'

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const mobileRe = /^[6-9]\d{9}$/

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your full name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!emailRe.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  const digits = v.mobile.replace(/[\s-]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '')
  if (!v.mobile.trim()) e.mobile = 'Please enter your mobile number.'
  else if (!mobileRe.test(digits)) e.mobile = 'Enter a valid 10-digit Indian mobile number.'
  if (!v.interest) e.interest = 'Please select what you are interested in.'
  return e
}

export default function Contact() {
  usePageTitle('Contact Us')
  const [params] = useSearchParams()

  const interestParam = params.get('interest')
  const locationParam = params.get('location')
  const initial = {
    name: '',
    email: '',
    mobile: '',
    interest: contact.interests.some((i) => i.value === interestParam) ? interestParam : '',
    location: contact.locations.find((l) => l.toLowerCase() === (locationParam || '').toLowerCase()) || '',
    message: '',
  }

  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSuccess(false)
    setFailed(false)
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    setLoading(true)
    try {
      if (!siteConfig.formEmail) throw new Error('No form email set in siteConfig.formEmail')
      const res = await fetch(`https://formsubmit.co/ajax/${siteConfig.formEmail}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New website inquiry from ${values.name.trim()}`,
          _template: 'table',
          _captcha: 'false',
          _replyto: values.email.trim(),
          'Full Name': values.name.trim(),
          'Email': values.email.trim(),
          'Mobile': values.mobile.trim(),
          'Interested In': contact.interests.find((i) => i.value === values.interest)?.label ?? values.interest,
          'Preferred Location': values.location || '-',
          'Message': values.message.trim() || '-',
          'Sent From': window.location.href,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || data.success === 'false' || data.success === false) throw new Error(data.message || `Status ${res.status}`)
      setSuccess(true)
      setValues({ ...initial, interest: '', location: '' })
    } catch (err) {
      console.error('Contact form failed:', err)
      setFailed(true)
    } finally {
      setLoading(false)
    }
  }

  const tel = `tel:${siteConfig.phone.replace(/\s/g, '')}`
  const infoCards = [
    { icon: FaPhoneAlt, title: 'Phone', value: siteConfig.phone, href: tel },
    { icon: FaEnvelope, title: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: FaMapMarkerAlt, title: 'Address', value: siteConfig.address },
    { icon: FaClock, title: 'Working Hours', value: siteConfig.workingHours },
  ]

  const field = (name, label, props = {}, required = false) => (
    <div className={`form-group ${errors[name] ? 'has-error' : ''}`}>
      <label htmlFor={name}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      <input id={name} name={name} value={values[name]} onChange={handleChange}
        aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined} {...props} />
      {errors[name] && <span id={`${name}-err`} className="form-error" role="alert">{errors[name]}</span>}
    </div>
  )

  return (
    <>
      <PageBanner {...contact.banner} breadcrumbs={[{ label: 'Contact Us' }]} />

      <section className="section">
        <div className="container">
          <Reveal className="contact-intro">
            {contact.intro.map((p) => <p key={p}>{p}</p>)}
          </Reveal>

          <div className="contact-layout">
            <Reveal className="contact-info">
              {infoCards.map(({ icon: Icon, title, value, href }) => (
                <div key={title} className="info-card">
                  <div className="info-card__icon"><Icon aria-hidden="true" /></div>
                  <div>
                    <h3>{title}</h3>
                    {href ? <a href={href}>{value}</a> : <p>{value}</p>}
                  </div>
                </div>
              ))}
            </Reveal>

            <Reveal delay={120} className="contact-form-wrap">
              <h2>{contact.formHeading}</h2>
              {success && (
                <div className="form-success" role="status">
                  <FaCheckCircle aria-hidden="true" />
                  <span>Thank you! Your inquiry has been submitted. Our team will get back to you shortly.</span>
                </div>
              )}
              {failed && (
                <p className="form-error" role="alert">
                  Sorry, we could not send your inquiry. Please call us on <a href={tel}>{siteConfig.phone}</a> or try again.
                </p>
              )}
              <form onSubmit={handleSubmit} noValidate>
                {field('name', 'Full Name', { type: 'text', autoComplete: 'name' }, true)}
                <div className="form-row">
                  {field('email', 'Email Address', { type: 'email', autoComplete: 'email' }, true)}
                  {field('mobile', 'Mobile Number', { type: 'tel', autoComplete: 'tel', inputMode: 'numeric', placeholder: '10-digit mobile number' }, true)}
                </div>
                <div className="form-row">
                  <div className={`form-group ${errors.interest ? 'has-error' : ''}`}>
                    <label htmlFor="interest">Interested In <span aria-hidden="true">*</span></label>
                    <select id="interest" name="interest" value={values.interest} onChange={handleChange} aria-invalid={!!errors.interest}>
                      <option value="">Select an option</option>
                      {contact.interests.map((i) => <option key={i.value} value={i.value}>{i.label}</option>)}
                    </select>
                    {errors.interest && <span className="form-error" role="alert">{errors.interest}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="location">Preferred Location</label>
                    <select id="location" name="location" value={values.location} onChange={handleChange}>
                      <option value="">Select a location</option>
                      {contact.locations.map((l) => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea id="message" name="message" rows="5" value={values.message} onChange={handleChange} />
                </div>
                <Button type="submit" disabled={loading}>{loading ? 'Submitting…' : 'Submit Inquiry'}</Button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="contact-map" aria-label="Our location">
        {/* TODO: replace siteConfig.mapEmbedUrl with the exact Google Maps embed URL */}
        <iframe title="Maa Ashapura Group location – Dombivli East" src={siteConfig.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </section>

      <section className="section section--dark biz-band">
        <Reveal className="container biz-band__inner">
          <h2>{contact.band.heading}</h2>
          <p>{contact.band.text}</p>
          <Button href={tel}>{contact.band.buttonLabel}</Button>
        </Reveal>
      </section>
    </>
  )
}
