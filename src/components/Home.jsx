import { Container, Row, Col } from 'react-bootstrap'
import CityCard from './CityCard'

const città = ['London', 'New York', 'Tokyo', 'Paris', 'Dubai', 'Istanbul', 'Rome', 'Bangkok']

function Home() {
  return (
    <Container className="my-4">
      <h1 className="mb-4">Le città più cercate</h1>
      <Row xs={1} sm={2} md={3} lg={4} className="g-3">
        {città.map((nome) => (
          <Col key={nome}>
            <CityCard città={nome} />
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default Home
