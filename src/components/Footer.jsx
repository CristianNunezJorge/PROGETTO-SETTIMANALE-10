import { Container } from 'react-bootstrap'

function Footer() {
  return (
    <footer className="bg-dark text-light py-3 mt-4">
      <Container className="text-center">
        © {new Date().getFullYear()} Cristian Nunez Jorge
      </Container>
    </footer>
  )
}

export default Footer
