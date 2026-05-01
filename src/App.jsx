import { Navigate, Route, Routes } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './App.css'
import HomePage from './pages/HomePage'
import AdminPage from './pages/AdminPage'

const STORAGE_KEYS = {
  houses: 'noblesse_houses',
  cars: 'noblesse_cars',
}

const defaultHouses = [
  {
    id: 'house-1',
    name: 'Penthouse Majorelle',
    city: 'Marrakech',
    details: '4 suites, rooftop pool, Atlas view',
    price: '8,900,000 MAD',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'house-2',
    name: 'Oceanfront Villa Anfa',
    city: 'Casablanca',
    details: '5 bedrooms, private spa, direct sea access',
    price: '12,500,000 MAD',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'house-3',
    name: 'Garden Residence Souissi',
    city: 'Rabat',
    details: '3 bedrooms, smart home, landscaped garden',
    price: '6,200,000 MAD',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  },
]

const defaultCars = [
  {
    id: 'car-1',
    name: 'Range Rover Autobiography',
    city: 'Casablanca',
    details: '2024 model, black edition, 0 km',
    price: '1,950,000 MAD',
    image:
      'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'car-2',
    name: 'Mercedes-Benz S-Class',
    city: 'Rabat',
    details: 'AMG package, panoramic roof, premium interior',
    price: '1,780,000 MAD',
    image:
      'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=1200&q=80',
  },
]

const parseStorage = (value, fallback) => {
  if (!value) {
    return fallback
  }

  try {
    const parsed = JSON.parse(value)
    return Array.isArray(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}

const createId = (prefix) => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function App() {
  const [houses, setHouses] = useState(defaultHouses)
  const [cars, setCars] = useState(defaultCars)

  useEffect(() => {
    const storedHouses = parseStorage(
      localStorage.getItem(STORAGE_KEYS.houses),
      defaultHouses,
    )
    const storedCars = parseStorage(
      localStorage.getItem(STORAGE_KEYS.cars),
      defaultCars,
    )

    setHouses(storedHouses)
    setCars(storedCars)
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.houses, JSON.stringify(houses))
  }, [houses])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cars, JSON.stringify(cars))
  }, [cars])

  const addHouse = (house) => {
    setHouses((previous) => [
      {
        ...house,
        id: createId('house'),
      },
      ...previous,
    ])
  }

  const addCar = (car) => {
    setCars((previous) => [
      {
        ...car,
        id: createId('car'),
      },
      ...previous,
    ])
  }

  const deleteHouse = (houseId) => {
    setHouses((previous) => previous.filter((house) => house.id !== houseId))
  }

  const deleteCar = (carId) => {
    setCars((previous) => previous.filter((car) => car.id !== carId))
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage houses={houses} cars={cars} />} />
      <Route
        path="/admin"
        element={
          <AdminPage
            houses={houses}
            cars={cars}
            onAddHouse={addHouse}
            onAddCar={addCar}
            onDeleteHouse={deleteHouse}
            onDeleteCar={deleteCar}
          />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App

