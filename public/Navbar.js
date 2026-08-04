import "bootstrap/dist/css/bootstrap.min.css";
import Table from "react-bootstrap/Table";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";

function Dashboard() {

  const studentlist = [
    {
      name: "John Doe",
      email: "john@gmail.com",
      city: "Delhi",
      mobile: "9876543210",
      course: "Full Stack Development"
    },
    {
      name: "Jane Smith",
      email: "jane@gmail.com",
      city: "Mumbai",
      mobile: "9876512345",
      course: "Data Science"
    },
    {
      name: "Bob Johnson",
      email: "bob@gmail.com",
      city: "Pune",
      mobile: "9876523456",
      course: "AI & Machine Learning"
    }
  ];


  return (
    <Container className="mt-5">

      <h1 className="text-center mb-5">
        Student Dashboard
      </h1>


      <Row className="mb-4">

        <Col md={4}>
          <Card className="text-center shadow">
            <Card.Body>
              <h3>{studentlist.length}</h3>
              <p>Total Students</p>
            </Card.Body>
          </Card>
        </Col>


        <Col md={4}>
          <Card className="text-center shadow">
            <Card.Body>
              <h3>5</h3>
              <p>Total Courses</p>
            </Card.Body>
          </Card>
        </Col>


        <Col md={4}>
          <Card className="text-center shadow">
            <Card.Body>
              <h3>4</h3>
              <p>Cities</p>
            </Card.Body>
          </Card>
        </Col>

      </Row>



      <Table striped bordered hover responsive className="shadow">

        <thead className="table-dark">

          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
            <th>Mobile</th>
            <th>Course</th>
            <th>Action</th>
          </tr>

        </thead>


        <tbody>

        {
          studentlist.map((item,index)=>(

            <tr key={index}>

              <td>{index+1}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.city}</td>
              <td>{item.mobile}</td>
              <td>{item.course}</td>

              <td>
                <Button variant="primary" size="sm">
                  View
                </Button>
              </td>

            </tr>

          ))
        }

        </tbody>

      </Table>


    </Container>
  );
}


export default Dashboard;