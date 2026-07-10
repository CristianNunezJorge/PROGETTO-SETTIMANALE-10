import { Card } from 'react-bootstrap'

function TodayCard({ meteo }) {
  return (
    <Card className="mb-4">
      <Card.Body className="text-center">
        <Card.Title as="h2">
          {meteo.name}, {meteo.sys.country}
        </Card.Title>
        <p className="text-capitalize text-muted mb-2">
          {new Date().toLocaleDateString('it-IT', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          })}
        </p>
        <img
          src={`https://openweathermap.org/img/wn/${meteo.weather[0].icon}@2x.png`}
          alt={meteo.weather[0].description}
        />
        <h1 className="display-4">{Math.round(meteo.main.temp)}°C</h1>
        <p className="text-capitalize">{meteo.weather[0].description}</p>
        <div className="d-flex justify-content-around">
          <span>Percepita: {Math.round(meteo.main.feels_like)}°C</span>
          <span>Umidità: {meteo.main.humidity}%</span>
          <span>Vento: {meteo.wind.speed} m/s</span>
        </div>
      </Card.Body>
    </Card>
  )
}

export default TodayCard
