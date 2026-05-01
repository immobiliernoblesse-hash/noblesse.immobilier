import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/noblesse-logo.png'

const metrics = [
  { label: 'Prime properties', value: '120+' },
  { label: 'Client satisfaction', value: '98%' },
  { label: 'Avg. closing time', value: '21 days' },
]

const services = [
  {
    title: 'Acquisition Strategy',
    text: 'Data-backed property selection for high-yield and long-term value.',
  },
  {
    title: 'Luxury Rentals',
    text: 'Premium tenant matching and full-service property management.',
  },
  {
    title: 'Sell With Noblesse',
    text: 'Cinematic marketing and concierge negotiation for top market value.',
  },
]

const whatsappNumber = '212660974174'

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  interestType: 'house',
  selectedItem: '',
  city: '',
  budget: '',
  message: '',
}

function HomePage({ houses, cars }) {
  const [formData, setFormData] = useState(initialForm)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const heroAnimatedRefs = useRef([])

  useEffect(() => {
    const elements = heroAnimatedRefs.current.filter(Boolean)

    if (!elements.length) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target

          if (entry.isIntersecting) {
            target.classList.remove('hero-in-view')
            void target.offsetWidth
            target.classList.add('hero-in-view')
          } else {
            target.classList.remove('hero-in-view')
          }
        })
      },
      {
        threshold: 0.35,
      },
    )

    elements.forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll('.reveal-card'))

    if (!cards.length) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target

          if (entry.isIntersecting) {
            target.classList.remove('in-view')
            void target.offsetWidth
            target.classList.add('in-view')
          } else {
            target.classList.remove('in-view')
          }
        })
      },
      {
        threshold: 0.2,
      },
    )

    cards.forEach((card) => observer.observe(card))

    return () => {
      observer.disconnect()
    }
  }, [houses, cars])

  const availableItems = useMemo(() => {
    if (formData.interestType === 'car') {
      return cars
    }

    return houses
  }, [cars, houses, formData.interestType])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => {
      if (name === 'interestType') {
        return {
          ...previous,
          interestType: value,
          selectedItem: '',
        }
      }

      return {
        ...previous,
        [name]: value,
      }
    })

    setIsSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const selectedLabel = formData.selectedItem || 'Not selected'
    const lines = [
      'Hello Noblesse Immobilier, I would like more details.',
      '',
      `Name: ${formData.fullName}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Interest: ${formData.interestType}`,
      `Selected ${formData.interestType}: ${selectedLabel}`,
      `Preferred city: ${formData.city}`,
      `Budget: ${formData.budget}`,
      `Message: ${formData.message}`,
    ]

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`

    window.open(url, '_blank', 'noopener,noreferrer')
    setIsSubmitted(true)
  }

  return (
    <div className="site container-fluid px-3 px-lg-4 py-3 py-lg-4 d-flex flex-column min-vh-100">
      <header className="navbar navbar-expand-lg px-0 mb-4">
        <div className="container-fluid px-0">
          <a className="navbar-brand d-flex align-items-center gap-2" href="#top">
            <span className="brand-mark" aria-hidden="true">
              N
            </span>
            <span>
              <span className="brand-title d-block">Noblesse Immobilier</span>
              <span className="brand-sub d-block">Luxury Real Estate</span>
            </span>
          </a>
          <div className="d-flex flex-wrap gap-2">
            <a className="btn btn-outline-warning rounded-pill px-4" href="#contact-form">
              Contact Team
            </a>
            <Link className="btn btn-outline-light rounded-pill px-4" to="/admin">
              Admin Page
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow-1" id="top">
        <section className="hero card border-0 mb-4 overflow-hidden">
          <div className="card-body p-3 p-lg-4">
            <div className="row g-4 align-items-center">
              <div className="col-lg-7">
                <p
                  ref={(element) => {
                    heroAnimatedRefs.current[0] = element
                  }}
                  className="eyebrow mb-2 hero-fade hero-fade-eyebrow"
                >
                  Exclusive Homes in Morocco
                </p>
                <h1
                  ref={(element) => {
                    heroAnimatedRefs.current[1] = element
                  }}
                  className="display-4 hero-title mb-3 hero-fade hero-fade-title"
                >
                  Beyond Living, It&apos;s Noblesse.
                </h1>
                <p
                  ref={(element) => {
                    heroAnimatedRefs.current[2] = element
                  }}
                  className="lead hero-text mb-4 hero-fade hero-fade-info"
                >
                  We curate exceptional residences, investment opportunities, and
                  bespoke property experiences for clients who value elegance,
                  discretion, and long-term growth.
                </p>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <a className="btn btn-warning fw-semibold rounded-pill px-4" href="#houses">
                    Discover Houses
                  </a>
                  <a className="btn btn-outline-light rounded-pill px-4" href="#cars">
                    Explore Cars
                  </a>
                </div>
                <div className="row g-2">
                  {metrics.map((item, index) => (
                    <div key={item.label} className="col-12 col-md-4">
                      <article
                        className="card metric-card h-100 reveal-card"
                        style={{ '--reveal-delay': `${index * 0.12}s` }}
                      >
                        <div className="card-body py-3 px-3">
                          <p className="metric-value mb-1">{item.value}</p>
                          <p className="metric-label mb-0">{item.label}</p>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-lg-5">
                <div
                  ref={(element) => {
                    heroAnimatedRefs.current[3] = element
                  }}
                  className="logo-panel card border-0 hero-fade hero-fade-logo"
                >
                  <div className="card-body p-2 p-md-3">
                    <img
                      src={logo}
                      className="img-fluid rounded-4 hero-logo"
                      alt="Noblesse Immobilier logo"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="houses" className="card section-panel border-0 mb-4">
          <div className="card-body p-3 p-lg-4">
            <p className="eyebrow mb-2">Real Estate</p>
            <h2 className="section-title mb-3">Available Houses</h2>
            <div className="row g-3">
              {houses.map((house, index) => (
                <div key={house.id} className="col-12 col-lg-4">
                  <article
                    className="card listing-card h-100 reveal-card"
                    style={{ '--reveal-delay': `${index * 0.1}s` }}
                  >
                    {house.image ? (
                      <img src={house.image} className="listing-image card-img-top" alt={house.name} />
                    ) : null}
                    <div className="card-body">
                      <p className="listing-city mb-2">{house.city}</p>
                      <h3 className="h5 mb-2">{house.name}</h3>
                      <p className="mb-2">{house.details}</p>
                      <p className="listing-price mb-0">{house.price}</p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="cars" className="card section-panel border-0 mb-4">
          <div className="card-body p-3 p-lg-4">
            <p className="eyebrow mb-2">Prestige Mobility</p>
            <h2 className="section-title mb-3">Luxury Cars</h2>
            <div className="row g-3">
              {cars.map((car, index) => (
                <div key={car.id} className="col-12 col-lg-4">
                  <article
                    className="card listing-card h-100 reveal-card"
                    style={{ '--reveal-delay': `${index * 0.1}s` }}
                  >
                    {car.image ? (
                      <img src={car.image} className="listing-image card-img-top" alt={car.name} />
                    ) : null}
                    <div className="card-body">
                      <p className="listing-city mb-2">{car.city}</p>
                      <h3 className="h5 mb-2">{car.name}</h3>
                      <p className="mb-2">{car.details}</p>
                      <p className="listing-price mb-0">{car.price}</p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="card section-panel border-0 mb-4" id="contact-form">
          <div className="card-body p-3 p-lg-4">
            <p className="eyebrow mb-2">Contact Team</p>
            <h2 className="section-title mb-4">Send Your Request on WhatsApp</h2>
            <form className="row g-3" onSubmit={handleSubmit}>
              <div className="col-12 col-md-6">
                <label htmlFor="fullName" className="form-label text-light-emphasis">
                  Full name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  className="form-control form-control-lg"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="phone" className="form-label text-light-emphasis">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  className="form-control form-control-lg"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="email" className="form-label text-light-emphasis">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  className="form-control form-control-lg"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="interestType" className="form-label text-light-emphasis">
                  Interested in
                </label>
                <select
                  id="interestType"
                  name="interestType"
                  className="form-select form-select-lg"
                  value={formData.interestType}
                  onChange={handleChange}
                >
                  <option value="house">House</option>
                  <option value="car">Car</option>
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="selectedItem" className="form-label text-light-emphasis">
                  Select option
                </label>
                <select
                  id="selectedItem"
                  name="selectedItem"
                  className="form-select form-select-lg"
                  value={formData.selectedItem}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select one...</option>
                  {availableItems.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name} - {item.city}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="city" className="form-label text-light-emphasis">
                  Preferred city
                </label>
                <input
                  id="city"
                  name="city"
                  className="form-control form-control-lg"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12">
                <label htmlFor="budget" className="form-label text-light-emphasis">
                  Budget
                </label>
                <input
                  id="budget"
                  name="budget"
                  className="form-control form-control-lg"
                  value={formData.budget}
                  onChange={handleChange}
                  placeholder="Example: 3,000,000 MAD"
                  required
                />
              </div>

              <div className="col-12">
                <label htmlFor="message" className="form-label text-light-emphasis">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="form-control"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="col-12 d-flex flex-wrap gap-2 align-items-center">
                <button type="submit" className="btn btn-warning fw-semibold rounded-pill px-4">
                  Send on WhatsApp
                </button>
                {isSubmitted ? (
                  <span className="small text-success-emphasis">
                    WhatsApp opened with your full request.
                  </span>
                ) : null}
              </div>
            </form>
          </div>
        </section>

        <section className="card section-panel border-0" id="services">
          <div className="card-body p-3 p-lg-4">
            <p className="eyebrow mb-2">What We Offer</p>
            <h2 className="section-title mb-3">End-to-End Real Estate Services</h2>
            <div className="row g-3">
              {services.map((service, index) => (
                <div key={service.title} className="col-12 col-lg-4">
                  <article
                    className="card service-card h-100 reveal-card"
                    style={{ '--reveal-delay': `${index * 0.12}s` }}
                  >
                    <div className="card-body">
                      <h3 className="h5 mb-2">{service.title}</h3>
                      <p className="mb-0">{service.text}</p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer d-flex flex-column flex-md-row justify-content-between gap-2 mt-4 pt-3">
        <p className="mb-0">Noblesse Immobilier</p>
        <p className="mb-0">noblesse.immobilier@gmail.com | +212 6 60 97 41 74</p>
      </footer>
    </div>
  )
}

export default HomePage
