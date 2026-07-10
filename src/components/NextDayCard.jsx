import { Card } from 'react-bootstrap'

function NextDayCard({ giorno }) {
  return (
    <Card className="text-center h-100">
      <Card.Body>
        <Card.Title as="h6" className="text-capitalize">
          {new Date(giorno.dt * 1000).toLocaleDateString('it-IT', {
            weekday: 'short',
          })}
        </Card.Title>
        <img
          src={`https://openweathermap.org/img/wn/${giorno.weather[0].icon}@2x.png`}
          alt={giorno.weather[0].description}
        />
        <p className="mb-0">
          <strong>{Math.round(giorno.main.temp_max)}°</strong>{' '}
          <span className="text-muted">{Math.round(giorno.main.temp_min)}°</span>
        </p>
      </Card.Body>
    </Card>
  )
}

export default NextDayCard
