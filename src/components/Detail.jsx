import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Container, Row, Col, Spinner } from 'react-bootstrap'
import TodayCard from './TodayCard'
import NextDayCard from './NextDayCard'

const API_KEY = import.meta.env.VITE_WEATHER_KEY

function Detail() {
  const { city } = useParams()
  const [meteo, setMeteo] = useState(null)
  const [giorni, setGiorni] = useState([])
  const [errore, setErrore] = useState(null)

  useEffect(() => {
    const getMeteo = async () => {
      setMeteo(null)
      setGiorni([])
      setErrore(null)
      try {
        const resAttuale = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=it`
        )
        if (!resAttuale.ok) {
          if (resAttuale.status === 401) {
            throw new Error('Chiave API non valida o non ancora attivata')
          }
          if (resAttuale.status === 404) {
            throw new Error(`Città "${city}" non trovata`)
          }
          throw new Error(`Errore ${resAttuale.status} nella richiesta`)
        }
        const dataAttuale = await resAttuale.json()
        setMeteo(dataAttuale)

        const cronologia = JSON.parse(localStorage.getItem('cronologia')) || []
        const aggiornata = [
          city,
          ...cronologia.filter((c) => c.toLowerCase() !== city.toLowerCase()),
        ]
        localStorage.setItem('cronologia', JSON.stringify(aggiornata))

        const resForecast = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=it`
        )
        const dataForecast = await resForecast.json()

        const perGiorno = dataForecast.list.filter((item) =>
          item.dt_txt.includes('12:00:00')
        )
        setGiorni(perGiorno)
      } catch (error) {
        console.log(error)
        setErrore(error.message)
      }
    }

    getMeteo()
  }, [city])

  if (errore) {
    return (
      <Container className="my-4">
        <p className="text-danger">{errore}</p>
      </Container>
    )
  }

  if (!meteo) {
    return (
      <Container className="my-4 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Caricamento...</span>
        </Spinner>
      </Container>
    )
  }

  return (
    <Container className="my-4">
      <TodayCard meteo={meteo} />

      <Row xs={2} md={5} className="g-3">
        {giorni.map((giorno) => (
          <Col key={giorno.dt}>
            <NextDayCard giorno={giorno} />
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default Detail