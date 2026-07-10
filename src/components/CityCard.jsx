import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Spinner } from 'react-bootstrap'

const API_KEY = import.meta.env.VITE_WEATHER_KEY

function CityCard({ città }) {
  const [meteo, setMeteo] = useState(null)
  const [errore, setErrore] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const getMeteo = async () => {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${città}&appid=${API_KEY}&units=metric&lang=it`
        )
        if (!response.ok) throw new Error(`Città "${città}" non trovata`)
        const data = await response.json()
        setMeteo(data)
      } catch (error) {
        console.log(error)
        setErrore(error.message)
      }
    }

    getMeteo()
  }, [città])

  return (
    <Card
      onClick={() => navigate(`/details/${città}`)}
      style={{ cursor: 'pointer' }}
      className="h-100 text-center"
    >
      <Card.Body>
        <Card.Title>{città}</Card.Title>
        {errore ? (
          <p className="text-danger mb-0">{errore}</p>
        ) : meteo ? (
          <>
            <img
              src={`https://openweathermap.org/img/wn/${meteo.weather[0].icon}@2x.png`}
              alt={meteo.weather[0].description}
            />
            <h3>{Math.round(meteo.main.temp)}°C</h3>
            <p className="text-capitalize mb-0">{meteo.weather[0].description}</p>
          </>
        ) : (
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Caricamento...</span>
          </Spinner>
        )}
      </Card.Body>
    </Card>
  )
}

export default CityCard