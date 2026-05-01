import { useState } from 'react'
import { Link } from 'react-router-dom'

const SESSION_KEY = 'noblesse_admin_session'
const ADMIN_EMAIL = 'tahaelgandi3@gmail.com'
const ADMIN_PASSWORD = 'Taha@elgand0'

const emptyHouseForm = {
  name: '',
  city: '',
  details: '',
  price: '',
  image: '',
}

const emptyCarForm = {
  name: '',
  city: '',
  details: '',
  price: '',
  image: '',
}

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('Could not read image file.'))

    reader.readAsDataURL(file)
  })

function AdminPage({ houses, cars, onAddHouse, onAddCar, onDeleteHouse, onDeleteCar }) {
  const [houseForm, setHouseForm] = useState(emptyHouseForm)
  const [carForm, setCarForm] = useState(emptyCarForm)
  const [housePreview, setHousePreview] = useState('')
  const [carPreview, setCarPreview] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [authError, setAuthError] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    if (typeof window === 'undefined') {
      return false
    }

    return sessionStorage.getItem(SESSION_KEY) === 'ok'
  })

  const updateHouseField = (event) => {
    const { name, value } = event.target
    setHouseForm((previous) => ({ ...previous, [name]: value }))
  }

  const updateCarField = (event) => {
    const { name, value } = event.target
    setCarForm((previous) => ({ ...previous, [name]: value }))
  }

  const updateLoginField = (event) => {
    const { name, value } = event.target

    setLoginForm((previous) => ({
      ...previous,
      [name]: value,
    }))

    setAuthError('')
  }

  const handleHouseImage = async (event) => {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    const image = await readFileAsDataUrl(file)
    setHouseForm((previous) => ({ ...previous, image }))
    setHousePreview(image)
  }

  const handleCarImage = async (event) => {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    const image = await readFileAsDataUrl(file)
    setCarForm((previous) => ({ ...previous, image }))
    setCarPreview(image)
  }

  const submitHouse = (event) => {
    event.preventDefault()
    onAddHouse(houseForm)
    setHouseForm(emptyHouseForm)
    setHousePreview('')
    setStatusMessage('House added successfully.')
  }

  const submitCar = (event) => {
    event.preventDefault()
    onAddCar(carForm)
    setCarForm(emptyCarForm)
    setCarPreview('')
    setStatusMessage('Car added successfully.')
  }

  const handleAdminLogin = (event) => {
    event.preventDefault()

    const emailIsValid = loginForm.email.trim().toLowerCase() === ADMIN_EMAIL
    const passwordIsValid = loginForm.password === ADMIN_PASSWORD

    if (!emailIsValid || !passwordIsValid) {
      setAuthError('Invalid email or password.')
      return
    }

    sessionStorage.setItem(SESSION_KEY, 'ok')
    setIsAuthenticated(true)
    setAuthError('')
  }

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY)
    setIsAuthenticated(false)
    setLoginForm({ email: '', password: '' })
  }

  if (!isAuthenticated) {
    return (
      <div className="site admin-login-page container-fluid px-3 px-lg-4 py-3 py-lg-4 d-flex flex-column min-vh-100">
        <header className="navbar px-0 mb-4">
          <div className="container-fluid px-0 d-flex justify-content-between align-items-center gap-2">
            <div>
              <p className="eyebrow mb-1">Noblesse Back Office</p>
              <h1 className="h3 section-title mb-0">Admin Login</h1>
            </div>
            <Link className="btn btn-outline-light rounded-pill px-4" to="/">
              Back to Website
            </Link>
          </div>
        </header>

        <main className="flex-grow-1 d-flex align-items-center justify-content-center py-4">
          <section className="card section-panel border-0 admin-auth-card w-100 mx-auto">
            <div className="card-body p-4 p-lg-5">
              <p className="eyebrow mb-2">Secure Access</p>
              <h2 className="section-title mb-3">Sign In to Admin Dashboard</h2>
              <form className="row g-3" onSubmit={handleAdminLogin}>
                <div className="col-12">
                  <label className="form-label text-light-emphasis" htmlFor="adminEmail">
                    Email
                  </label>
                  <input
                    id="adminEmail"
                    type="email"
                    name="email"
                    className="form-control form-control-lg"
                    value={loginForm.email}
                    onChange={updateLoginField}
                    required
                  />
                </div>
                <div className="col-12">
                  <label className="form-label text-light-emphasis" htmlFor="adminPassword">
                    Password
                  </label>
                  <input
                    id="adminPassword"
                    type="password"
                    name="password"
                    className="form-control form-control-lg"
                    value={loginForm.password}
                    onChange={updateLoginField}
                    required
                  />
                </div>
                {authError ? <p className="mb-0 text-danger">{authError}</p> : null}
                <div className="col-12 d-flex gap-2 flex-wrap">
                  <button type="submit" className="btn btn-warning fw-semibold rounded-pill px-4">
                    Login
                  </button>
                </div>
                
              </form>
            </div>
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="site container-fluid px-3 px-lg-4 py-3 py-lg-4 d-flex flex-column min-vh-100">
      <header className="navbar px-0 mb-4">
        <div className="container-fluid px-0 d-flex justify-content-between align-items-center gap-2 flex-wrap">
          <div>
            <p className="eyebrow mb-1">Noblesse Back Office</p>
            <h1 className="h3 section-title mb-0">Admin Dashboard</h1>
          </div>
          <div className="d-flex gap-2 flex-wrap">
            <Link className="btn btn-outline-light rounded-pill px-4" to="/">
              Back to Website
            </Link>
            <button type="button" className="btn btn-outline-warning rounded-pill px-4" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow-1">
        <section className="card section-panel border-0 mb-4">
          <div className="card-body p-3 p-lg-4">
            <p className="eyebrow mb-2">Add House</p>
            <h2 className="section-title mb-3">New House Listing</h2>
            <form className="row g-3" onSubmit={submitHouse}>
              <div className="col-12 col-md-6">
                <label className="form-label text-light-emphasis" htmlFor="houseName">
                  House name
                </label>
                <input
                  id="houseName"
                  className="form-control form-control-lg"
                  name="name"
                  value={houseForm.name}
                  onChange={updateHouseField}
                  required
                />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label text-light-emphasis" htmlFor="houseCity">
                  City
                </label>
                <input
                  id="houseCity"
                  className="form-control form-control-lg"
                  name="city"
                  value={houseForm.city}
                  onChange={updateHouseField}
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label text-light-emphasis" htmlFor="houseDetails">
                  Details
                </label>
                <textarea
                  id="houseDetails"
                  className="form-control"
                  rows="3"
                  name="details"
                  value={houseForm.details}
                  onChange={updateHouseField}
                  required
                ></textarea>
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label text-light-emphasis" htmlFor="housePrice">
                  Price
                </label>
                <input
                  id="housePrice"
                  className="form-control form-control-lg"
                  name="price"
                  value={houseForm.price}
                  onChange={updateHouseField}
                  required
                />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label text-light-emphasis" htmlFor="houseImage">
                  House image
                </label>
                <input
                  id="houseImage"
                  className="form-control"
                  type="file"
                  accept="image/*"
                  onChange={handleHouseImage}
                  required
                />
              </div>
              {housePreview ? (
                <div className="col-12">
                  <img src={housePreview} alt="House preview" className="admin-preview rounded-3" />
                </div>
              ) : null}
              <div className="col-12">
                <button type="submit" className="btn btn-warning fw-semibold rounded-pill px-4">
                  Add House
                </button>
              </div>
            </form>
          </div>
        </section>

        <section className="card section-panel border-0 mb-4">
          <div className="card-body p-3 p-lg-4">
            <p className="eyebrow mb-2">Add Car</p>
            <h2 className="section-title mb-3">New Car Listing</h2>
            <form className="row g-3" onSubmit={submitCar}>
              <div className="col-12 col-md-6">
                <label className="form-label text-light-emphasis" htmlFor="carName">
                  Car name
                </label>
                <input
                  id="carName"
                  className="form-control form-control-lg"
                  name="name"
                  value={carForm.name}
                  onChange={updateCarField}
                  required
                />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label text-light-emphasis" htmlFor="carCity">
                  City
                </label>
                <input
                  id="carCity"
                  className="form-control form-control-lg"
                  name="city"
                  value={carForm.city}
                  onChange={updateCarField}
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label text-light-emphasis" htmlFor="carDetails">
                  Details
                </label>
                <textarea
                  id="carDetails"
                  className="form-control"
                  rows="3"
                  name="details"
                  value={carForm.details}
                  onChange={updateCarField}
                  required
                ></textarea>
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label text-light-emphasis" htmlFor="carPrice">
                  Price
                </label>
                <input
                  id="carPrice"
                  className="form-control form-control-lg"
                  name="price"
                  value={carForm.price}
                  onChange={updateCarField}
                  required
                />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label text-light-emphasis" htmlFor="carImage">
                  Car image
                </label>
                <input
                  id="carImage"
                  className="form-control"
                  type="file"
                  accept="image/*"
                  onChange={handleCarImage}
                  required
                />
              </div>
              {carPreview ? (
                <div className="col-12">
                  <img src={carPreview} alt="Car preview" className="admin-preview rounded-3" />
                </div>
              ) : null}
              <div className="col-12">
                <button type="submit" className="btn btn-warning fw-semibold rounded-pill px-4">
                  Add Car
                </button>
              </div>
            </form>
          </div>
        </section>

        {statusMessage ? <p className="small text-success-emphasis mb-4">{statusMessage}</p> : null}

        <section className="card section-panel border-0 mb-4">
          <div className="card-body p-3 p-lg-4">
            <h2 className="section-title mb-3">Current Houses ({houses.length})</h2>
            <div className="row g-3">
              {houses.map((house) => (
                <div key={house.id} className="col-12 col-lg-4">
                  <article className="card listing-card h-100">
                    {house.image ? (
                      <img src={house.image} className="listing-image card-img-top" alt={house.name} />
                    ) : null}
                    <div className="card-body d-flex flex-column gap-2">
                      <h3 className="h6 mb-0">{house.name}</h3>
                      <p className="mb-0">{house.city}</p>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger mt-auto"
                        onClick={() => onDeleteHouse(house.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="card section-panel border-0">
          <div className="card-body p-3 p-lg-4">
            <h2 className="section-title mb-3">Current Cars ({cars.length})</h2>
            <div className="row g-3">
              {cars.map((car) => (
                <div key={car.id} className="col-12 col-lg-4">
                  <article className="card listing-card h-100">
                    {car.image ? (
                      <img src={car.image} className="listing-image card-img-top" alt={car.name} />
                    ) : null}
                    <div className="card-body d-flex flex-column gap-2">
                      <h3 className="h6 mb-0">{car.name}</h3>
                      <p className="mb-0">{car.city}</p>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger mt-auto"
                        onClick={() => onDeleteCar(car.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default AdminPage
