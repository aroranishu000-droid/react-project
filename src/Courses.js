import "bootstrap/dist/css/bootstrap.min.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Table from "react-bootstrap/Table";

function Courses() {

  const courseList = [
    {
      id: 1,
      courseName: "MERN Stack Web Development",
      duration: "6 Months",
      fees: "₹50,000"
    },
    {
      id: 2,
      courseName: "AI & Machine Learning",
      duration: "4 Months",
      fees: "₹40,000"
    },
    {
      id: 3,
      courseName: "Data Analytics & Python",
      duration: "3 Months",
      fees: "₹30,000"
    }
  ];

  return (
    <Container className="mt-5">

      <h2 className="text-center mb-2">Our Courses</h2>

      <p className="text-center text-muted mb-5">
        Learn industry-ready skills with practical projects and expert guidance.
      </p>

      <Row className="g-4">

        {/* Full Stack Development */}
        <Col md={4}>
          <Card className="h-100 shadow">
            <Card.Img
              variant="top"
              src="/cardimage1.png"
              height="300"
              style={{
                background: "linear-gradient(135deg,#2193b0,#6dd5ed)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontWeight: "bold"
              }}
            />

            <Card.Body>

              <Card.Text
                className="fw-bold"
                style={{
                  background: "linear-gradient(135deg,#2193b0,#6dd5ed)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontSize: "15px",
                  fontWeight: "bold"
                }}
              >
                Full Stack Development
              </Card.Text>

              <Card.Title>
                MERN Stack Web Development
              </Card.Title>

              <Card.Text>
                Learn HTML, CSS, JavaScript, React, Node.js and MongoDB.
              </Card.Text>

              <Button
                className="fw-bold px-4"
                style={{
                  background: "linear-gradient(135deg,#2193b0,#6dd5ed)",
                  border: "none"
                }}
              >
                Read More
              </Button>

            </Card.Body>
          </Card>
        </Col>

        {/* AI Course */}
        <Col md={4}>
          <Card className="h-100 shadow">

            <Card.Img
              variant="top"
              src="/cardimage2.png"
              height="300"
              style={{ objectFit: "cover" }}
            />

            <Card.Body>

              <Card.Text className="fw-bold text-success">
                Artificial Intelligence
              </Card.Text>

              <Card.Title>
                AI & Machine Learning
              </Card.Title>

              <Card.Text>
                Explore AI concepts, machine learning and real-world projects.
              </Card.Text>

              <Button variant="success">
                Read More
              </Button>

            </Card.Body>

          </Card>
        </Col>

        {/* Data Science */}
        <Col md={4}>
          <Card className="h-100 shadow">

            <Card.Img
              variant="top"
              src="/cardimage3.png"
              height="300"
              style={{ objectFit: "cover" }}
            />

            <Card.Body>

              <Card.Text className="fw-bold text-warning">
                Data Science
              </Card.Text>

              <Card.Title>
                Data Analytics & Python
              </Card.Title>

              <Card.Text>
                Learn Python, data visualization and analytics techniques.
              </Card.Text>

              <Button variant="warning">
                Read More
              </Button>

            </Card.Body>

          </Card>
        </Col>

      </Row>


      

    </Container>
  );
}

export default Courses;

