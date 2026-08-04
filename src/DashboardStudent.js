import Container from "react-bootstrap/Container";
import Table from "react-bootstrap/Table";
import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
import Sidebar from "./Sidebar";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import { useState, useEffect } from 'react';

function DashboardStudent() {

  const [show, setShow] = useState(false);
  const [studentlist, setStudentlist] = useState([])
  
  const [id, setId] = useState("")
  const [name, setName] = useState("")
  const [oldname, setoldName] = useState("")
  const [course, setCourse] = useState("")
  const [email, setEmail] = useState("")
  const [marks, setMarks] = useState("")
  
  const [city, setCity] = useState("")
  
  const [age, setAge] = useState("")
  const [isEdit, setIsEdit] = useState(false);


  //put api
  async function updateData() {
    let record = {
      "id": id,
      "name": name,
      "course": course,
      "city": city,
      "email": email,
      "marks": marks,
      "age": age
    }
    console.log("record is " + JSON.stringify(record))
    const apioption = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(record)
    }

    try {
      const response = await fetch(`https://mymeeshoweb.onrender.com/putdatastudent?name=${oldname}`, apioption);

      const data = await response.json();
      if (data.statuscode == 200) {
        alert("record updated")
        getdata()
      }
      else {
        alert("something went wrng please try again later")
      }
      console.log(data);
    } catch (error) {
      console.error("Error:", error);
    }
    setShow(false);
  }
  //post api function start
  async function handleClose() {

    if (
      String(id).trim() === "" ||
      name.trim() === "" ||
      age.trim() === "" ||
      course.trim() === "" ||
      email.trim() === "" ||
      city.trim() === "" ||
      marks.trim() === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    let record = {

      "id": id,
      "name": name,
      "course": course,
      "city": city,
      "email": email,
      "marks": marks,
      "age": age
    }
    console.log("record is " + JSON.stringify(record))
    const apioption = {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(record)
    }

    try {
      const response = await fetch("https://mymeeshoweb.onrender.com/insertdatastudent", apioption);

      const data = await response.json();
      if (data.statuscode == 200) {
        alert("record inserted")
        getdata()
      }
      else {
        alert("something went wrng please try again later")
      }
      console.log(data);
    } catch (error) {
      console.error("Error:", error);
    }
    setShow(false);
  }
  const handleShow = () => {
    setIsEdit(false);

    setId("");
    setName("");
    setAge("");
    setCourse("");
    setEmail("");
    setCity("");
    setMarks("");

    setShow(true);
  };
  // post api function end


  // get api function start
  async function getdata() {
    const response = await fetch("https://mymeeshoweb.onrender.com/getdatastudent");
    const data = await response.json();
    console.log(data)
    setStudentlist(data)
  }
  // get api function end


  // delete api function start 22-07-2026
  async function deletedata(item) {
    console.log(item)
    const apioption = {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      },

    }

    try {
      const response = await fetch(`https://mymeeshoweb.onrender.com/deletedatastudent/${item.name}`, apioption);

      const data = await response.json();
      console.log(data);
      if (data.statuscode == 200) {
        alert("record deleted")
        getdata()
      }
      else {
        alert("something went wrng please try again later")
      }
      console.log(data);
    } catch (error) {
      console.error("Error:", error);
    }
  }

  // delete api function end 22-07-2026

  // get api call for once on page load
  useEffect(() => {
    getdata()
  }, [])

  // const studentlist = [
  //   { id: 101, name: "Aarav Sharma", email: "aarav@gmail.com", course: "BCA", city: "Delhi", marks: 88 },
  //   { id: 102, name: "Diya Verma", email: "diya@gmail.com", course: "B.Tech", city: "Mumbai", marks: 91 },
  //   { id: 103, name: "Rohan Singh", email: "rohan@gmail.com", course: "B.Sc", city: "Jaipur", marks: 79 },
  //   { id: 104, name: "Ananya Gupta", email: "ananya@gmail.com", course: "B.Com", city: "Pune", marks: 85 },
  //   { id: 105, name: "Tina Mehta", email: "tinagmail.com", course: "MBA", city: "Chandigarh", marks: 90 },
  //   { id: 106, name: "Sneha Yadav", email: "sneha@gmail.com", course: "MCA", city: "Lucknow", marks: 87 },
  //   { id: 107, name: "Vikram Patel", email: "vikram@gmail.com", course: "BBA", city: "Ahmedabad", marks: 76 },
  //   { id: 108, name: "Priya Kapoor", email: "priya@gmail.com", course: "BCA", city: "Noida", marks: 94 },
  //   { id: 109, name: "Rahul Kumar", email: "rahul@gmail.com", course: "B.Tech", city: "Gurugram", marks: 82 },
  //   { id: 110, name: "Neha Joshi", email: "neha@gmail.com", course: "M.Tech", city: "Hyderabad", marks: 96 },
  //     { id: 111, name: "Nikita Sharma", email: "nikita@gmail.com", course: "BCA", city: "Sirsa", marks: 99},
  //   { id: 112, name: "Ritika Singh", email:"ritika@gmail.com", course: "BCA", city: "Hisar",marks: 97},
  // ];


  const courseList = [
    { id: 1, course: "React JS", duration: "3 Months", fees: "₹15,000" },
    { id: 2, course: "Java Full Stack", duration: "6 Months", fees: "₹25,000" },
    { id: 3, course: "MERN Stack", duration: "6 Months", fees: "₹30,000" },
    { id: 4, course: "Python", duration: "4 Months", fees: "₹20,000" }
  ];


  //for the edit button
  function editData(item) {
    setIsEdit(true);
    setShow(true);

    setId(item.id);
    setName(item.name);
    setAge(item.age);
    setCourse(item.course);
    setEmail(item.email);
    setCity(item.city);
    setMarks(item.marks);
    setoldName(item.name)
  }

  // for close button
  function handleOff() {
    setShow(false);
    setIsEdit(false);

    setId("");
    setName("");
    setAge("");
    setCourse("");
    setEmail("");
    setCity("");
    setMarks("");
  }

  // model form
  const navigate = useNavigate();
  const handleLogout = () => {
    const username = localStorage.getItem("username");

  alert("Goodbye " + username + "! You have been logged out successfully.");

    // Clear saved login details
    localStorage.removeItem("username");
    localStorage.removeItem("password");
  
    // Go to Login page
    navigate("/login");
  };
  
    return (
  <>
    <Sidebar />

      

    <Container className="mt-5">
      <Card className="student-card">
        <Card.Body>
        <div className="d-flex justify-content-end mb-3">
  <Button variant="success" onClick={handleShow}>
    Add Student
  </Button>
</div>




            <Modal show={show} onHide={handleOff}>
              <Modal.Header closeButton>
                <Modal.Title>Fill the Details</Modal.Title>
              </Modal.Header>

              <Modal.Body>
                <Form>
                  {/* id */}
                  <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                    <Form.Label>ID</Form.Label>
                    <Form.Control
                      type="text"
                      value={id}
                      onChange={(e) => setId(e.target.value)}
                      autoFocus
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
                    <Form.Label>NAME</Form.Label>
                    <Form.Control
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </Form.Group>

                  <Form.Group
                    className="mb-3"
                    controlId="exampleForm.ControInput3"
                  >
                    <Form.Label>EMAIL</Form.Label>
                    <Form.Control type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)} />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="exampleForm.ControlInput4">
                    <Form.Label>COURSE</Form.Label>
                    <Form.Control
                      type="text"
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="exampleForm.ControlInput5">
                    <Form.Label>CITY</Form.Label>
                    <Form.Control
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="exampleForm.ControlInput6">
                    <Form.Label>MARKS</Form.Label>
                    <Form.Control
                      type="text"
                      value={marks}
                      onChange={(e) => setMarks(e.target.value)}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="exampleForm.ControlInput6">
                    <Form.Label>AGE</Form.Label>
                    <Form.Control
                      type="text"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                    />
                  </Form.Group>


                </Form>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={handleOff}>
                  Close
                </Button>
                <Button
                  variant="primary"
                  onClick={() => {
                    if (isEdit) {
                      updateData();
                    } else {
                      handleClose();
                    }
                  }}
                >
                  {isEdit ? "Update" : "Save"}
                </Button>
              </Modal.Footer>
            </Modal>

           
            {/* <Button 
    variant="primary"
    className="me-2"
    onClick={() => navigate("/dashboard")}
  >
    📋 Table View
  </Button>

  <Button
    variant="success"
    onClick={() => navigate("/dashboardcard")}
  
    🪪 Card Viewgit diff
  </Button> */}


            
<h1 align="center">Student Dashboard</h1>
        

          <Table hover responsive className="custom-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Student Name</th>
                <th>Age</th>
                <th>Course</th>
                <th>Email</th>
                <th>City</th>
                <th>Marks</th>
                <th>Edit</th>
                <th>Delete </th>
              </tr>

            </thead>

            <tbody>
              {studentlist.length > 0 ? studentlist.map((item) => (
                
                  item.name!=undefined?(
              
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.age}</td>
                  <td>
                    <Badge bg="primary">{item.course}</Badge>
                  </td>
                  <td>{item.email}</td>
                  <td>{item.city}</td>
                  <td>{item.marks}</td>
                  <td>
                    <Button variant="outline-primary" onClick={() => editData(item)} >
                      Edit
                    </Button>
                  </td>
                  <td>

                    {/* delete function call 22-07-2026 */}
                    <Button
                      onClick={() => {
                        if (window.confirm("Are you sure you want to delete this student?")) {
                          deletedata(item);
                        }
                      }}
                    >
                      Delete
                    </Button>

                  </td>
                </tr>)
                :null
                    
              )) : null}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
    </>
  );
}

export default DashboardStudent;