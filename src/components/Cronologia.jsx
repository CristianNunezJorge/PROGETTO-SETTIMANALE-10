import { useState } from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import CityCard from './CityCard'

function Cronologia() {
  const [cronologia, setCronologia] = useState(
    () => JSON.parse(localStorage.getItem('cronologia')) || []
  )

  const svuota = () => {
    localStorage.removeItem('cronologia')
    setCronologia([])
  }

  return (
    <Container className="my-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Cronologia</h1>
        {cronologia.length > 0 && (
          <Button variant="danger" onClick={svuota}>
            Svuota cronologia
          </Button>
        )}
      </div>

      {cronologia.length === 0 ? (
        <p>Nessuna città cercata di recente.</p>
      ) : (
        <Row xs={1} sm={2} md={3} lg={4} className="g-3">
          {cronologia.map((nome) => (
            <Col key={nome}>
              <CityCard città={nome} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  )
}

export default Cronologia
