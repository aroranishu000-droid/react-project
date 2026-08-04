import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { useNavigate } from "react-router-dom";

function AddStudent() {

  const navigate = useNavigate();

  const [student, setStudent] = useState({
    id: "",
    name: "",
    age: "",
    course: "",
    city: "",
    email: "",
    marks: ""
  });

  function handleChange(e) {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  }

  async function saveStudent(e) {

    e.preventDefault();

    try {

      const response = await fetch(
        "https://mymeeshoweb.onrender.com/insertdatastudent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(student)
        }
      );

      const data = await response.json();

      console.log(data);

      alert("Student Added Successfully");

      navigate("/");

    } catch (error) {

      console.log(error);

      alert("Something went wrong");

    }

  }

  return (

    <Container className="mt-5">

      <Card className="shadow-lg border-0 rounded-4">

        <Card.Header
          className="bg-primary text-white text-center fs-3 fw-bold"
        >
          Add Student
        </Card.Header>

        <Card.Body>

          <Form onSubmit={saveStudent}>

            <Row>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Student ID</Form.Label>
                  <Form.Control
                    type="number"
                    name="id"
                    value={student.id}
                    onChange={handleChange}
                    placeholder="Enter Student ID"
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={student.name}
                    onChange={handleChange}
                    placeholder="Enter Name"
                    required
                  />
                </Form.Group>
              </Col>

            </Row>

            <Row>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Age</Form.Label>
                  <Form.Control
                    type="number"
                    name="age"
                    value={student.age}
                    onChange={handleChange}
                    placeholder="Enter Age"
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Course</Form.Label>
                  <Form.Control
                    type="text"
                    name="course"
                    value={student.course}
                    onChange={handleChange}
                    placeholder="Enter Course"
                    required
                  />
                </Form.Group>
              </Col>

            </Row>

            <Row>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>City</Form.Label>
                  <Form.Control
                    type="text"
                    name="city"
                    value={student.city}
                    onChange={handleChange}
                    placeholder="Enter City"
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={student.email}
                    onChange={handleChange}
                    placeholder="Enter Email"
                    required
                  />
                </Form.Group>
              </Col>

            </Row>

            <Row>

              <Col md={12}>
                <Form.Group className="mb-4">
                  <Form.Label>Marks</Form.Label>
                  <Form.Control
                    type="number"
                    name="marks"
                    value={student.marks}
                    onChange={handleChange}
                    placeholder="Enter Marks"
                    required
                  />
                </Form.Group>
              </Col>

            </Row>

            <div className="text-center">

              <Button
                variant="success"
                type="submit"
                className="me-3 px-5"
              >
                Save Student
              </Button>

              <Button
                variant="secondary"
                className="px-5"
                onClick={() => navigate("/")}
              >
                Back
              </Button>

            </div>

          </Form>

        </Card.Body>

      </Card>

    </Container>

  );
}

export default AddStudent;