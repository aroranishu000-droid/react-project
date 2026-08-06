import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Child from "./Child";
import { useState,useCallback } from "react";
function About() {
  const [count, setCount] = useState(0);

  <h1>hi</h1>

  // const showData = () => {
  //   console.log("Hello");
  // };
  const showData = useCallback(() => {
    console.log("Hello");
  }, []);
  return (
    <>
      {/* Hero Section */}
      <h2>Count: {count}</h2>

<button onClick={() => setCount(count + 1)}>
  Increment
</button>

<Child showMessage={showData} />
      <div
        className="text-white text-center py-5"
        style={{
          background: "linear-gradient(135deg,#2193b0,#6dd5ed)",
        }}
      >
        <Container>
          <h1 className="display-2 fw-bold">About Tech Academy</h1>

          <p className="lead fs-4">
            Learn Today • Build Tomorrow • Achieve Your Dream Career
          </p>

          <Button
            variant="light"
            size="lg"
            className="mt-3 fw-bold px-4 rounded-pill"
          >
            Explore Courses
          </Button>
        </Container>
      </div>

      {/* About Section */}
      <Container className="py-5">
        <Row className="align-items-center">
          <Col md={6}>
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900"
              alt="Students"
              className="img-fluid rounded-4 shadow-lg"
            />
          </Col>

          <Col md={6}>
            <h2
              className="fw-bold mb-4"
              style={{ color: "#2193b0" }}
            >
              Who We Are
            </h2>

            <p className="text-secondary fs-5">
              Tech Academy is a premier training institute dedicated to helping
              students build successful careers in technology. Our practical,
              project-based learning approach ensures every student is
              industry-ready.
            </p>

            <p className="text-secondary fs-5">
              We provide expert mentorship, live projects, interview
              preparation, and placement assistance in today's most
              in-demand technologies.
            </p>

            <Button
              className="mt-3 px-4"
              style={{
                background:
                  "linear-gradient(135deg,#2193b0,#6dd5ed)",
                border: "none",
              }}
            >
              Learn More
            </Button>
          </Col>
        </Row>
      </Container>

      {/* Mission & Vision */}
      <Container className="pb-5">
        <Row className="g-4">

          {/* Mission */}
          <Col md={6}>
            <Card className="shadow-lg border-0 rounded-4 h-100">
              <Card.Body className="p-4">

                <i
                  className="bi bi-bullseye"
                  style={{
                    fontSize: "45px",
                    color: "#2193b0",
                  }}
                ></i>

                <h2
                  className="fw-bold mt-3"
                  style={{ color: "#2193b0" }}
                >
                  Our Mission
                </h2>

                <p className="text-secondary fs-5">
                  To deliver high-quality, practical education that empowers
                  students to excel in the software industry through
                  innovative teaching methods and hands-on learning.
                </p>

              </Card.Body>
            </Card>
          </Col>

          {/* Vision */}
          <Col md={6}>
            <Card className="shadow-lg border-0 rounded-4 h-100">
              <Card.Body className="p-4">

                <i
                  className="bi bi-eye-fill"
                  style={{
                    fontSize: "45px",
                    color: "#2193b0",
                  }}
                ></i>

                <h2
                  className="fw-bold mt-3"
                  style={{ color: "#2193b0" }}
                >
                  Our Vision
                </h2>

                <p className="text-secondary fs-5">
                  To become India's most trusted technology training institute
                  by providing world-class education, innovation,
                  and outstanding student success.
                </p>

              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>
            {/* Why Choose Us */}
            <div className="bg-light py-5">
        <Container>
          <h2
            className="text-center fw-bold mb-5"
            style={{ color: "#2193b0" }}
          >
            Why Choose Tech Academy?
          </h2>

          <Row className="g-4">

            <Col md={4}>
              <Card className="shadow border-0 rounded-4 h-100 text-center">
                <Card.Body className="p-4">
                  <i
                    className="bi bi-mortarboard-fill"
                    style={{
                      fontSize: "55px",
                      color: "#2193b0",
                    }}
                  ></i>

                  <h4 className="mt-3 fw-bold">
                    Expert Faculty
                  </h4>

                  <p className="text-secondary">
                    Learn from experienced industry professionals with practical knowledge.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="shadow border-0 rounded-4 h-100 text-center">
                <Card.Body className="p-4">
                  <i
                    className="bi bi-laptop"
                    style={{
                      fontSize: "55px",
                      color: "#2193b0",
                    }}
                  ></i>

                  <h4 className="mt-3 fw-bold">
                    Live Projects
                  </h4>

                  <p className="text-secondary">
                    Build real-world projects and gain hands-on industry experience.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="shadow border-0 rounded-4 h-100 text-center">
                <Card.Body className="p-4">
                  <i
                    className="bi bi-briefcase-fill"
                    style={{
                      fontSize: "55px",
                      color: "#2193b0",
                    }}
                  ></i>

                  <h4 className="mt-3 fw-bold">
                    Placement Support
                  </h4>

                  <p className="text-secondary">
                    Resume building, mock interviews and career guidance.
                  </p>
                </Card.Body>
              </Card>
            </Col>

          </Row>
        </Container>
      </div>

      {/* Statistics */}
      <div
        className="py-5 text-white"
        style={{
          background: "linear-gradient(135deg,#2193b0,#6dd5ed)"
        }}
      >
        <Container>
          <Row className="text-center">

            <Col md={3}>
              <h1 className="fw-bold">10K+</h1>
              <p>Students</p>
            </Col>

            <Col md={3}>
              <h1 className="fw-bold">100+</h1>
              <p>Courses</p>
            </Col>

            <Col md={3}>
              <h1 className="fw-bold">500+</h1>
              <p>Placements</p>
            </Col>

            <Col md={3}>
              <h1 className="fw-bold">95%</h1>
              <p>Success Rate</p>
            </Col>

          </Row>
        </Container>
      </div>

      {/* Call To Action */}
      <div
        className="py-5 text-center text-white"
        style={{
          background: "linear-gradient(135deg,#2193b0,#6dd5ed)",
          borderRadius: "30px",
          margin: "50px auto",
          width: "90%",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
        }}
      >
        <Container>

          <i
            className="bi bi-rocket-takeoff-fill"
            style={{
              fontSize: "70px",
            }}
          ></i>

          <h1 className="fw-bold mt-3">
            Start Your Tech Journey Today!
          </h1>

          <p
            className="fs-5 mt-3"
            style={{
              maxWidth: "700px",
              margin: "auto"
            }}
          >
            Join thousands of students who have transformed their careers with
            Tech Academy. Learn from experts, build live projects and become
            industry ready.
          </p>

          <Button
            variant="light"
            size="lg"
            className="mt-4 px-5 fw-bold rounded-pill"
            style={{ color: "#2193b0" }}
          >
            Enroll Now
          </Button>

        </Container>
      </div>

    </>
  );
}

export default About;