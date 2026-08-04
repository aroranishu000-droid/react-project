import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Carousel from "react-bootstrap/Carousel";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function ColorSchemesExample() {
  return (
    <>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand href="#home">
            <img
              src="thumb.png"
              width="50"
              height="50"
              alt="Logo"
            />
          </Navbar.Brand>

          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
            <Nav.Link href="#login">Login</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      {/* Carousel */}
      <Carousel>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="img1.jpg"
            height="700"
            alt="First Slide"
          />
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="img2.jpg"
            height="700"
            alt="Second Slide"
          />
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="img3.jpg"
            height="700"
            alt="Third Slide"
          />
        </Carousel.Item>
      </Carousel>

      {/* Three Cards */}
      <Container className="mt-5">
        <Row className="g-4">
          <Col md={4}>
            <Card>
              <Card.Img variant="top" src="bca.webp" height="400" />
              <Card.Body>
            
                <Card.Text>BCA</Card.Text>
                <Card.Title>Bachelors in computer Adminstration</Card.Title>
                <Card.Title>5 lakhs fees(3 years)</Card.Title>
                <Card.Title></Card.Title>
                <Button variant="primary">Read More</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Img variant="top" src="mca.jpg" height="400" />
              <Card.Body>
           
                <Card.Text>MCA</Card.Text>
                <Card.Title>Masters in computer Adminstration</Card.Title>
                <Card.Title>10 lakhs fees(4 years)</Card.Title>
                <Button variant="success">Read More</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Img variant="top" src="card3.jpg" />
              <Card.Body>
              <Card.Text>B.tech</Card.Text>
                <Card.Title>Bachelors of Technology</Card.Title>
                <Card.Title>10 lakhs fees(4 years)</Card.Title>
                <Button variant="warning">Read More</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <footer className="bg-dark text-white text-center py-4 mt-5">
  <Container>
    <h5>My Website</h5>
    <p>© 2026 All Rights Reserved.</p>

    <Nav className="justify-content-center">
      <Nav.Link href="#home" className="text-white">
        Home
      </Nav.Link>
      <Nav.Link href="#about" className="text-white">
        About
      </Nav.Link>
      <Nav.Link href="#contact" className="text-white">
        Contact
      </Nav.Link>
    </Nav>
  </Container>
</footer>
    </>
  );
}

export default ColorSchemesExample;