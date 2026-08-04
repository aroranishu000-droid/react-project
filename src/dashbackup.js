import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import {
  Container,
  Card,
  Table,
  Button,
  Modal,
  Form,
  Row,
  Col,
} from "react-bootstrap";

function Dashboard() {

  const [show, setShow] = useState(false);
  const [studentlist, setStudentlist] = useState([]);

  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [marks, setMarks] = useState("");

  useEffect(() => {
    getdata();
  }, []);

  async function getdata() {
    try {
      const response = await fetch(
        "https://mymeeshoweb.onrender.com/getdatastudent"
      );

      const data = await response.json();

      setStudentlist(data);

    } catch (error) {
      console.log(error);
    }
  }

  async function deletedata(item) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      const response = await fetch(
        "https://mymeeshoweb.onrender.com/deletedatastudent",
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            _id: item._id,
          }),
        }
      );

      const data = await response.json();

      if (response.ok || data.statuscode === 200) {

        alert("Student Deleted Successfully");

        getdata();

      } else {

        alert("Delete Failed");

      }

    } catch (error) {

      console.log(error);

    }
  }

  async function handleSave() {

    const record = {
      id,
      name,
      age,
      course,
      city,
      email,
      marks,
    };

    try {

      const response = await fetch(
        "https://mymeeshoweb.onrender.com/insertdatastudent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(record),
        }
      );

      const data = await response.json();

      if (response.ok || data.statuscode === 200) {

        alert("Student Added Successfully");

        setShow(false);

        setId("");
        setName("");
        setAge("");
        setCourse("");
        setCity("");
        setEmail("");
        setMarks("");

        getdata();
      }

    } catch (error) {

      console.log(error);

    }
  }

  return (
    <Container className="mt-4">

  {/* Header */}

  <Card
    className="shadow-lg border-0 mb-4"
    style={{
      background: "linear-gradient(135deg,#0d6efd,#0dcaf0)",
      color: "white"
    }}
  >
    <Card.Body>

      <Row className="align-items-center">

        <Col>

          <h2 className="fw-bold">
            <i className="bi bi-speedometer2 me-2"></i>
            Student Dashboard
          </h2>

          <p className="mb-0">
            Student Management System
          </p>

        </Col>

        <Col className="text-end">

          <Button
            variant="light"
            className="fw-bold"
            onClick={() => setShow(true)}
          >
            <i className="bi bi-person-plus-fill me-2"></i>
            Add Student
          </Button>

        </Col>

      </Row>

    </Card.Body>

  </Card>


  {/* Total Students */}

  <Card className="shadow border-0 mb-4">

    <Card.Body className="text-center">

      <i className="bi bi-people-fill text-primary fs-1"></i>

      <h5>Total Students</h5>

      <h2 className="text-primary">
        {studentlist.length}
      </h2>

    </Card.Body>

  </Card>


  {/* Student Table */}

  <Card className="shadow-lg border-0">

    <Card.Header
      className="text-white"
      style={{
        background: "linear-gradient(135deg,#0d6efd,#0dcaf0)"
      }}
    >

      <h5 className="mb-0">

        <i className="bi bi-list-ul me-2"></i>

        Student List

      </h5>

    </Card.Header>

    <Card.Body>

      <Table
        bordered
        hover
        responsive
        className="text-center align-middle"
      >

        <thead className="table-primary">

          <tr>

            <th>#</th>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Course</th>
            <th>City</th>
            <th>Email</th>
            <th>Marks</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {

            studentlist.length > 0 ?

            studentlist.map((item, index) => (

              <tr key={item._id || index}>

                <td>{index + 1}</td>

                <td>{item.id}</td>

                <td>{item.name}</td>

                <td>{item.age}</td>

                <td>{item.course}</td>

                <td>{item.city}</td>

                <td>{item.email}</td>

                <td>{item.marks}</td>

                <td>

                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                  >
                    <i className="bi bi-pencil-fill"></i>
                  </Button>

                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deletedata(item)}
                  >
                    <i className="bi bi-trash-fill"></i>
                  </Button>

                </td>

              </tr>

            ))

            :

            <tr>

              <td
                colSpan="9"
                className="text-center text-danger"
              >
                No Student Data Found
              </td>

            </tr>

          }

        </tbody>

      </Table>

    </Card.Body>

  </Card>
  {/* Add Student Modal */}

<Modal
  show={show}
  onHide={() => setShow(false)}
  centered
>

  <Modal.Header
    closeButton
    style={{
      background: "linear-gradient(135deg,#0d6efd,#0dcaf0)",
      color: "white"
    }}
  >

    <Modal.Title>

      <i className="bi bi-person-plus-fill me-2"></i>

      Add Student

    </Modal.Title>

  </Modal.Header>

  <Modal.Body>

    <Form>

      <Row>

        <Col>

          <Form.Group className="mb-3">

            <Form.Label>ID</Form.Label>

            <Form.Control
              value={id}
              onChange={(e) => setId(e.target.value)}
            />

          </Form.Group>

        </Col>

        <Col>

          <Form.Group className="mb-3">

            <Form.Label>Name</Form.Label>

            <Form.Control
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

          </Form.Group>

        </Col>

      </Row>

      <Row>

        <Col>

          <Form.Group className="mb-3">

            <Form.Label>Age</Form.Label>

            <Form.Control
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />

          </Form.Group>

        </Col>

        <Col>

          <Form.Group className="mb-3">

            <Form.Label>Course</Form.Label>

            <Form.Control
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            />

          </Form.Group>

        </Col>

      </Row>

      <Row>

        <Col>

          <Form.Group className="mb-3">

            <Form.Label>City</Form.Label>

            <Form.Control
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />

          </Form.Group>

        </Col>

        <Col>

          <Form.Group className="mb-3">

            <Form.Label>Email</Form.Label>

            <Form.Control
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          </Form.Group>

        </Col>

      </Row>

      <Form.Group className="mb-3">

        <Form.Label>Marks</Form.Label>

        <Form.Control
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
        />

      </Form.Group>

    </Form>

  </Modal.Body>

  <Modal.Footer>

    <Button
      variant="secondary"
      onClick={() => setShow(false)}
    >
      Cancel
    </Button>

    <Button
      variant="success"
      onClick={handleSave}
    >
      Save Student
    </Button>

  </Modal.Footer>

</Modal>

</Container>

  );

}

export default Dashboard;