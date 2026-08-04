import Container from "react-bootstrap/Container";
import Table from "react-bootstrap/Table";
import Card from "react-bootstrap/Card";
import Sidebar from "./Sidebar";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { useState, useEffect } from "react";

function DashboardCourse() {

  const [show, setShow] = useState(false);
  const [courseList, setCourseList] = useState([]);

  const [courseName, setCourseName] = useState("");
  const [trainer, setTrainer] = useState("");
  const [fees, setFees] = useState("");
  const [mode, setMode] = useState("");
  const [duration, setDuration] = useState("");
  const [status, setStatus] = useState("");

  const [isEdit, setIsEdit] = useState(false);
  const [oldCourseName, setOldCourseName] = useState("");

  const navigate = useNavigate();



  async function getdata() {
    try {
      const response = await fetch(
       "https://mymeeshoweb.onrender.com/getdatastudent",
      );

      const data = await response.json();

      console.log(data);

      setCourseList(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getdata();
  }, []);

  

  async function handleClose() {

    if (
      courseName === "" ||
      trainer === "" ||
      fees === "" ||
      mode === "" ||
      duration === "" ||
      status === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const record = {
      courseName,
      trainer,
      fees,
      mode,
      duration,
      status,
    };

    try {

      const response = await fetch(
        "https://mymeeshoweb.onrender.com/insertdatacourse",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(record),
        }
      );

      const data = await response.json();

      if (data.statuscode === 200) {
        alert("Course Added Successfully");
        getdata();
      } else {
        alert("Something went wrong");
      }

    } catch (error) {
      console.log(error);
    }

    setShow(false);
  }


  async function updateData() {

    const record = {
      courseName,
      trainer,
      fees,
      mode,
      duration,
      status,
    };

    try {

      const response = await fetch(
        `https://mymeeshoweb.onrender.com/putdatacourse?courseName=${oldCourseName}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(record),
        }
      );

      const data = await response.json();

      if (data.statuscode === 200) {
        alert("Course Updated Successfully");
        getdata();
      } else {
        alert("Something went wrong");
      }

    } catch (error) {
      console.log(error);
    }

    setShow(false);
  }


  async function deletedata(item) {

    try {

      const response = await fetch(
        `https://mymeeshoweb.onrender.com/deletedatacourse/${item.courseName}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (data.statuscode === 200) {
        alert("Course Deleted Successfully");
        getdata();
      }

    } catch (error) {
      console.log(error);
    }
  }
    // ================= OPEN MODAL =================

    function handleShow() {
      setIsEdit(false);
  
      setCourseName("");
      setTrainer("");
      setFees("");
      setMode("");
      setDuration("");
      setStatus("");
  
      setShow(true);
    }
  
 
  
    function handleOff() {
      setShow(false);
      setIsEdit(false);
  
      setCourseName("");
      setTrainer("");
      setFees("");
      setMode("");
      setDuration("");
      setStatus("");
    }

  
    function editData(item) {
      setIsEdit(true);
      setShow(true);
  
      setCourseName(item.coursename);
      setTrainer(item.trainer);
      setFees(item.fees);
      setMode(item.mode);
      setDuration(item.duration);
      setStatus(item.status);
  
      setOldCourseName(item.courseName);
    }
  
  
    const handleLogout = () => {
      const username = localStorage.getItem("username");
  
      alert("Goodbye " + username + "! You have been logged out successfully.");
  
      localStorage.removeItem("username");
      localStorage.removeItem("password");
  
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
                  Add Course
                </Button>
              </div>
  
              <Modal show={show} onHide={handleOff}>
                <Modal.Header closeButton>
                  <Modal.Title>Course Details</Modal.Title>
                </Modal.Header>
  
                <Modal.Body>
  
                  <Form>
  
                    <Form.Group className="mb-3">
                      <Form.Label>Course Name</Form.Label>
                      <Form.Control
                        type="text"
                        value={courseName}
                        onChange={(e) => setCourseName(e.target.value)}
                      />
                    </Form.Group>
  
                    <Form.Group className="mb-3">
                      <Form.Label>Trainer</Form.Label>
                      <Form.Control
                        type="text"
                        value={trainer}
                        onChange={(e) => setTrainer(e.target.value)}
                      />
                    </Form.Group>
  
                    <Form.Group className="mb-3">
                      <Form.Label>Fees</Form.Label>
                      <Form.Control
                        type="text"
                        value={fees}
                        onChange={(e) => setFees(e.target.value)}
                      />
                    </Form.Group>
  
                    <Form.Group className="mb-3">
                      <Form.Label>Mode</Form.Label>
                      <Form.Control
                        type="text"
                        value={mode}
                        onChange={(e) => setMode(e.target.value)}
                      />
                    </Form.Group>
  
                    <Form.Group className="mb-3">
                      <Form.Label>Duration</Form.Label>
                      <Form.Control
                        type="text"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                      />
                    </Form.Group>
  
                    <Form.Group className="mb-3">
                      <Form.Label>Status</Form.Label>
                      <Form.Control
                        type="text"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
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
              <Table hover responsive className="custom-table">
  <thead>
    <tr>
      <th>Course Name</th>
      <th>Trainer</th>
      <th>Fees</th>
      <th>Mode</th>
      <th>Duration</th>
      <th>Status</th>
      <th>Edit</th>
      <th>Delete</th>
    </tr>
  </thead>

  <tbody>
    {courseList.length > 0 ? (
      courseList.map((item) => (
        <tr key={item.courseName}>
          <td>{item.coursename} {item.courseName}</td>
          <td>{item.trainer}</td>
          <td>{item.fees}</td>
          <td>{item.mode}</td>
          <td>{item.duration}</td>
          <td>{item.status}</td>

          <td>
            <Button
              variant="outline-primary"
              onClick={() => editData(item)}
            >
              Edit
            </Button>
          </td>

          <td>
            <Button
              variant="outline-danger"
              onClick={() => {
                if (
                  window.confirm(
                    "Are you sure you want to delete this course?"
                  )
                ) {
                  deletedata(item);
                }
              }}
            >
              Delete
            </Button>
          </td>
        </tr>
      ))
    ) : (
      <tr>
        <td colSpan="8" className="text-center">
          No Course Found
        </td>
      </tr>
    )}
  </tbody>
</Table>
</Card.Body>
          </Card>
        </Container>
      </>
    );
}

export default DashboardCourse;