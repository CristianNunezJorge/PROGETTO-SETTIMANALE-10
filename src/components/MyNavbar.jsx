import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Navbar, Container, Nav, Form, FormControl, Button, ListGroup } from 'react-bootstrap'

const API_KEY = import.meta.env.VITE_WEATHER_KEY

function MyNavbar() {
  const [città, setCittà] = useState("")
  const [suggerimenti, setSuggerimenti] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const q = città.trim()
    if (q.length < 2) {
      setSuggerimenti([])
      return
    }

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/geo/1.0/direct?q=${q}&limit=5&appid=${API_KEY}`
        )
        const data = await res.json()
        setSuggerimenti(data)
      } catch (error) {
        console.log(error)
      }
    }, 400)

    return () => clearTimeout(timer)
  }, [città])

  const vaiAlMeteo = (query) => {
    navigate(`/details/${query}`)
    setCittà("")
    setSuggerimenti([])
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nome = città.trim()
    if (!nome) return
    vaiAlMeteo(nome)
  }

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container fluid>
        <Navbar.Brand as={Link} to="/">Meteo Week 10</Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-content" />
        <Navbar.Collapse id="navbar-content">
          <Form
            className="d-flex mx-auto position-relative"
            style={{ maxWidth: '400px', width: '100%' }}
            onSubmit={handleSubmit}
          >
            <FormControl
              type="search"
              placeholder="Cerca..."
              className="me-2"
              aria-label="Cerca"
              value={città}
              onChange={(e) => setCittà(e.target.value)}
              autoComplete="off"
            />
            <Button type="submit" variant="outline-light">Cerca</Button>

            {suggerimenti.length > 0 && (
              <ListGroup
                className="position-absolute w-100 shadow"
                style={{ top: '100%', zIndex: 1000 }}
              >
                {suggerimenti.map((s) => (
                  <ListGroup.Item
                    key={`${s.lat}-${s.lon}`}
                    action
                    onClick={() => vaiAlMeteo(`${s.name},${s.country}`)}
                  >
                    {s.name}
                    {s.state ? `, ${s.state}` : ''} ({s.country})
                  </ListGroup.Item>
                ))}
              </ListGroup>
            )}
          </Form>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/cronologia">Cronologia</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MyNavbar
