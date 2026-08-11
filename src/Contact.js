import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

<h1>fjghbdrfg</h1>

function Contact() {
  return (
    <>
      {/* Hero Section */}
      <div
        className="text-white text-center py-5"
        style={{
          background: "linear-gradient(135deg,#2193b0,#6dd5ed)"
        }}
      >
        <Container>
          <h1 className="display-3 fw-bold">Contact Us</h1>
          <p className="lead">
            We'd love to hear from you. Get in touch with Tech Academy!
          </p>
        </Container>
      </div>

      {/* Contact Details */}
      <Container className="my-5">
        <Row className="g-4">

          <Col md={4}>
            <Card className="shadow text-center h-100 border-0">
              <Card.Body>
                <h1>📍</h1>
                <Card.Title>Our Address</Card.Title>
                <Card.Text>
                  Tech Academy<br />
                  Sector 17, Chandigarh<br />
                  India
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow text-center h-100 border-0">
              <Card.Body>
                <h1>📞</h1>
                <Card.Title>Phone</Card.Title>
                <Card.Text>
                  +91 98765 43210<br />
                  +91 98765 12345
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow text-center h-100 border-0">
              <Card.Body>
                <h1>✉️</h1>
                <Card.Title>Email</Card.Title>
                <Card.Text>
                  info@techacademy.com<br />
                  support@techacademy.com
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>

      {/* Contact Form */}
      <Container className="mb-5">
        <Row className="justify-content-center">
          <Col md={8}>
            <Card className="shadow border-0">
              <Card.Body className="p-4">
                <h2 className="text-center mb-4">Send Us a Message</h2>

                <Form>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Full Name</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter your name"
                        />
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          placeholder="Enter your email"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter your phone number"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Subject</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter subject"
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      placeholder="Write your message..."
                    />
                  </Form.Group>

                  <div className="text-center">
                  <Button
  size="lg"
  className="px-5 py-2 fw-bold rounded-pill"
  style={{
    background: "linear-gradient(135deg,#2193b0,#6dd5ed)",
    border: "none",
    color: "#fff",
  }}
>
  <i className="bi bi-send-fill me-2"></i>
  Send Message
</Button>
                  </div>

                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Google Map */}
      <Container className="mb-5">
        <h2 className="text-center mb-4">Find Us</h2>

        <div className="shadow rounded overflow-hidden">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps?q=Chandigarh&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </Container>

      {/* Footer */}
      <div className="bg-dark text-white text-center py-4">
        <Container>
          <h4>Tech Academy</h4>
          <p>Empowering Students with Future Skills</p>
          <p className="mb-0">
            © 2026 Tech Academy. All Rights Reserved.
          </p>
        </Container>
      </div>
    </>
  );
}

export default Contact;