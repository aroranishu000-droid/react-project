import Container from "react-bootstrap/Container";
import Table from "react-bootstrap/Table";
import Badge from "react-bootstrap/Badge";
import "bootstrap-icons/font/bootstrap-icons.css";
import Button from "react-bootstrap/Button";
import { useState, useEffect } from 'react';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { useNavigate } from "react-router-dom";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Sidebar from "./Sidebar";

function Dashboard() {
  const [courselist, setCourseList] = useState([]);//total number of courses in this
  const [username, setUsername] = useState("");// login username 
  const [show, setShow] = useState(false);//for form
  const [courseid, setCourseId] = useState("");
  const [coursename, setCourseName] = useState("");
  const [trainer, setTrainer] = useState("");
  const [duration, setDuration] = useState("");
  const [fees, setFees] = useState("");
  const [mode, setMode] = useState("");
  const [oldname, setOldName] = useState("");//for update api (name key)
  const [isEdit, setIsEdit] = useState(false);//for update and close button


  const handleShow = () => {

    setIsEdit(false);

    setCourseId("");
    setCourseName("");
    setTrainer("");
    setDuration("");
    setFees("");
    setMode("");


    setShow(true);
  };
  //updation form row data
  function editCourse(item) {
    console.log("Clicked row:", item);
    setIsEdit(true);

    setCourseId(item.courseid);
    setCourseName(item.coursename);
    setTrainer(item.trainer);
    setDuration(item.duration);
    setFees(item.fees);
    setMode(item.mode);
    setOldName(item.name);

    setShow(true);
  }


 
  // update api 23.07.2026
  async function updateData() {

    let record = {
      "courseid": courseid,
      "coursename": coursename,
      "trainer": trainer,
      "fees": fees,
      "duration": duration,
      "mode": mode
    }
    console.log("Old Name:", oldname);
    console.log("Record:", record);
    console.log("record is:" + JSON.stringify(record))
    console.log("Sending record:", record);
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
      console.log("Server response:", data);
      if (data.statuscode == 200) {
        alert("record updated")
        getdata()
      }
      else {
        alert("something went wrong please try again later")
      }


      console.log(data);

    }
    catch (error) {
      console.error("Error is:" + error);
    }
    setShow(false);
  }

  //for getdata (retrieve data)
  async function getdata() {
    const response = await fetch("https://mymeeshoweb.onrender.com/getdatastudent");
    const data = await response.json();
    //data.sort((a, b) => a.courseid.id - b.courseid);
    console.log(data);
    setCourseList(data);
  }

  //for insert(post api)
  async function handleClose() {
    if (
      courseid.trim() === "" ||
      coursename.trim() === "" ||
      trainer.trim() === "" ||
      duration.trim() === "" ||
      fees.trim() === "" ||
      mode.trim() === ""
    ) {
      alert("Please fill all the details.");
      return;
    }
    let record = {
      "courseid": courseid,
      "coursename": coursename,
      "trainer": trainer,
      "fees": fees,
      "duration": duration,
      "mode": mode
    }
    console.log("record is:" + JSON.stringify(record))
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
        alert("something went wrong please try again later")
      }
      console.log(data);

    }
    catch (error) {
      console.error("Error is:" + error);
    }
    setShow(false);
  }

  // delete api function start 22-07-2026

  async function deleteCourse(item) {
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
        alert("something went wrong please try again later")
      }
      console.log(data);

    }
    catch (error) {
      console.error("Error is:" + error);
    }
  }

  //delete api function end .......

  // shows data on pageload
  useEffect(() => {
    const user = sessionStorage.getItem("username");
    if (user) {
      setUsername(user);
    }
    else {
      navigate("/");
    }
    getdata()
  }, [])

  //for signout
  function signOut() {
    sessionStorage.removeItem("username");
    navigate("/login");
  }

  //     const students = [

  //         {

  //             rollNo: 101,
  //             name: "Ritika",
  //             class: "BCA 2nd Year",
  //             city: "Delhi",
  //             marks: 92,
  //             age: 20,
  //             status: "Excellent"
  //         },

  //         {
  //             rollNo: 102,
  //             name: "Nikita",
  //             class: "BCA 2nd Year",
  //             city: "Rohtak",
  //             marks: 85,
  //             age: 21,
  //             status: "Pass"
  //         },

  //         {
  //             rollNo: 103,
  //             name: "Priya",
  //             class: "BCA 2nd Year",
  //             city: "Panipat",
  //             marks: 96,
  //             age: 20,
  //             status: "Outstanding"
  //         },

  //         {
  //             rollNo: 104,
  //             name: "Aman",
  //             class: "BCA 2nd Year",
  //             city: "Hisar",
  //             marks: 81,
  //             age: 22,
  //             status: "Pass"
  //         },

  //         {
  //             rollNo: 105,
  //             name: "Neha",
  //             class: "BCA 2nd Year",
  //             city: "Sonipat",
  //             marks: 90,
  //             age: 20,
  //             status: "Excellent"
  //         },

  //         {
  //             rollNo: 106,
  //             name: "Karan",
  //             class: "BCA 2nd Year",
  //             city: "Karnal",
  //             marks: 78,
  //             age: 21,
  //             status: "Pass"
  //         },

  //         {
  //             rollNo: 107,
  //             name: "Pooja",
  //             class: "BCA 2nd Year",
  //             city: "Gurugram",
  //             marks: 94,
  //             age: 20,
  //             status: "Outstanding"
  //         },

  //         {
  //             rollNo: 108,
  //             name: "Vikas",
  //             class: "BCA 2nd Year",
  //             city: "Faridabad",
  //             marks: 87,
  //             age: 22,
  //             status: "Excellent"
  //         },

  //         {
  //             rollNo: 109,
  //             name: "Anjali",
  //             class: "BCA 2nd Year",
  //             city: "Jhajjar",
  //             marks: 75,
  //             age: 19,
  //             status: "Pass"
  //         },

  //         {
  //             rollNo: 110,
  //             name: "Deepak",
  //             class: "BCA 2nd Year",
  //             city: "Ambala",
  //             marks: 98,
  //             age: 21,
  //             status: "Outstanding"
  //         },
  //         {

  //              rollNo: 111,
  //             name: "Deepika",
  //             class: "BCA 2nd Year",
  //             city: "Sirsa",
  //             marks: 70,
  //             age: 20,
  //             status: "pass"
  //         },

  // {
  //     rollNo: 112,
  //             name: "Kritika",
  //             class: "BCA 2nd Year",
  //             city: "Hisar",
  //             marks: 85,
  //             age: 20,
  //             status: "Outstanding"
  // }
  //     ];
  const navigate = useNavigate();
  console.log(courselist);
  return (
    

    <Container className="mt-5">
      <Modal
        show={show}
        onHide={() => setShow(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Please fill the details.</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>CourseId</Form.Label>
              <Form.Control type="text" value={courseid} placeholder="Enter CourseId"
                onChange={(e) => setCourseId(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Course Name</Form.Label>
              <Form.Control type="text"
                value={coursename}
                placeholder="Enter course Name"
                onChange={(e) => setCourseName(e.target.value)}

              />
            </Form.Group>


            <Form.Group className="mb-3">
              <Form.Label>Duration</Form.Label>
              <Form.Control type="text" value={duration}
                placeholder="Enter duration"
                onChange={(e) => setDuration(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Trainer</Form.Label>
              <Form.Control type="text" value={trainer} placeholder="Enter the trainer "
                onChange={(e) => setTrainer(e.target.value)}
              />
            </Form.Group>


            <Form.Group className="mb-3">
              <Form.Label>fees</Form.Label>
              <Form.Control type="number" value={fees} placeholder="Enter fees"
                onChange={(e) => setFees(e.target.value)}
              />
            </Form.Group>



            <Form.Group className="mb-3">
              <Form.Label>Mode</Form.Label>
              <Form.Control type="text" value={mode} placeholder="Enter the mode"
                onChange={(e) => setMode(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" className="student-btn" onClick={() => setShow(false)}>
            Close
          </Button>

          <Button variant="success" className="student-btn" onClick={isEdit ? updateData : handleClose}>
            {isEdit ? "Update" : "Save"}
          </Button>


        </Modal.Footer>
      </Modal>

      <div className="course-header shadow">

        <div>
          <h2 className="mb-1">
            📚 Course Management
          </h2>

          <p className="mb-0">
            Manage all available courses from one place
          </p>
        </div>

        <Button
          variant="dark"
          className="add-course-btn"
          onClick={handleShow}
        >
          <i className="bi bi-plus-circle-fill me-2"></i>
          Add Course
        </Button>

      </div>


      <Row className="mb-4">

        <Col md={3}>
          <div className="summary-card total-course">

            <h3>{courselist.length}</h3>

            <p>Total Courses</p>

          </div>
        </Col>

        <Col md={3}>
          <div className="summary-card online">

            <h3>
              {
                courselist.filter(item => item.mode === "Online").length
              }
            </h3>

            <p>Online</p>

          </div>
        </Col>

        <Col md={3}>
          <div className="summary-card offline">

            <h3>
              {
                courselist.filter(item => item.mode === "Offline").length
              }
            </h3>

            <p>Offline</p>

          </div>
        </Col>

        <Col md={3}>
          <div className="summary-card trainer">

            <h3>
              {
                new Set(courselist.map(item => item.trainer)).size
              }
            </h3>

            <p>Trainers</p>

          </div>
        </Col>

      </Row>

      <div className="d-flex justify-content-end align-items-center mb-3">
        <h5 className="me-5">
          Welcome,{username}
        </h5>
        <Button variant="secondary" onClick={signOut}>
          Sign Out
        </Button>
      </div>
      {/* <div className="student-btn-container">
  <Button
    variant="success"
    className="student-btn"
    onClick={handleShow}>
  
    <i className="bi bi-person-plus-fill me-2"></i>
    Add Course
  </Button>
</div> */}


      <Table bordered hover responsive className="course-table shadow-lg">

        <thead>

          <tr>

            <th>📚 Course ID</th>
            <th>📖 Course Name</th>
            <th>👩‍🏫 Trainer</th>
            <th>⏳ Duration</th>
            <th>💰 Fees</th>
            <th>🌐 Mode</th>
            <th>✏ Action</th>

          </tr>

        </thead>

        <tbody>
          {courselist.length > 0 ? courselist.map((item) => (

            item.coursename !== undefined ? (

              <tr key={item.courseid}>
                <td>
                  <span className="course-id">
                    #{item.courseid}
                  </span>
                </td>

                <td className="fw-bold text-primary">
                  {item.coursename}
                </td>

                <td>
                  👨‍🏫 {item.trainer}
                </td>

                <td>
                  🗓 {item.duration}
                </td>

                <td className="fees">
                  ₹{item.fees}
                </td>

                <td>

                  {
                    item.mode === "Online"

                      ?

                      <Badge bg="success">
                        🟢 Online
                      </Badge>

                      :

                      <Badge bg="warning" text="dark">
                        🟡 Offline
                      </Badge>

                  }

                </td>

                <td>

                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="me-2 rounded-pill"
                    onClick={() => editCourse(item)}
                  >
                    <i className="bi bi-pencil-fill"></i>
                  </Button>

                  <Button
                    variant="outline-danger"
                    size="sm"
                    className="rounded-pill"
                    onClick={() => deleteCourse(item)}
                  >
                    <i className="bi bi-trash-fill"></i>
                  </Button>

                </td>

              </tr>) : null
          )) : null}

        </tbody>

      </Table>

      {/* <thead className="table-dark">
        <tr>
          <th>Course Id</th>
          <th> Course Name</th>
          <th>Trainer</th>
          <th>Mode</th>
          <th>Fees</th>
          <th>Duration</th>
          <th>Edit</th>
          <th>Delete</th>
          
        </tr>
      </thead>

<tbody>

{courselist.length>0? courselist.map((item) => (
 
 item.coursename !== undefined?(

 
<tr key={item.courseid}>

<td>{item.courseid}</td>
<td>{item.coursename}</td>
<td>{item.trainer}</td>
<td>

{
item.mode==="Online"

?

<Badge bg="success">
🟢 Online
</Badge>

:

<Badge bg="warning" text="dark">
🟡 Offline
</Badge>

}

</td>

<td>{item.fees}</td>
<td>{item.duration}</td>

<td>
  <Button
variant="outline-primary"
onClick={() => editCourse(item)}
size="sm"
className="me-2 rounded-pill"
>
✏ Edit
</Button>
</td>


<td>

<Button
variant="outline-danger"
onClick={() => deleteCourse(item)}
size="sm"
className="rounded-pill"
>
🗑 Delete
</Button>
</td> */}

      {/* </tr>):null

)):null}

</tbody>



    </Table> */}
      {/*
    ====================== CARD VIEW ======================

    <Row>

      {students.map((student) => (

        <Col md={4} className="mb-4" key={student.rollNo}>

          <Card className="student-card shadow-lg h-100">

            <Card.Body>

              <h4 className="text-primary fw-bold">
                <i className="bi bi-person-circle me-2"></i>
                {student.name}
              </h4>

              <hr/>

              <p><b>🎓 Roll No :</b> {student.rollNo}</p>
              <p><b>📚 Class :</b> {student.class}</p>
              <p><b>🏙 City :</b> {student.city}</p>
              <p><b>📈 Marks :</b> {student.marks}%</p>
              <p><b>🎂 Age :</b> {student.age}</p>

              <p>
                <b>Status :</b>

                {
                  student.status === "Outstanding"

                    ?

                    <Badge bg="success" className="ms-2">
                      Outstanding
                    </Badge>

                    :

                    student.status === "Excellent"

                      ?

                      <Badge bg="primary" className="ms-2">
                        Excellent
                      </Badge>

                      :

                      <Badge bg="warning" text="dark" className="ms-2">
                        Pass
                      </Badge>
                }

              </p>

            </Card.Body>

          </Card>

        </Col>

      ))}

    </Row>

    =====================================================
    */}

    </Container>

  );


}

export default Dashboard;