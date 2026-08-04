import Container from "react-bootstrap/Container";
import Table from "react-bootstrap/Table";
import Card from "react-bootstrap/Card";
import Sidebar from "./Sidebar";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { useState, useEffect } from "react";

function DashboardTeacher() {

  const [show, setShow] = useState(false);
  const [teacherList, setTeacherList] = useState([]);

  const [teaid, setTeaId] = useState("");
  const [teaname, setTeaName] = useState("");
  const [teasubject, setTeaSubject] = useState("");
  const [teaemail, setTeaEmail] = useState("");
  const [teacity, setTeaCity] = useState("");
  const [teaexperience, setTeaExperience] = useState("");
  const [teaphone, setTeaPhone] = useState("");
  const [teaqualification, setTeaQualification] = useState("");

  const [isEdit, setIsEdit] = useState(false);
  const [oldname, setOldname] = useState("");

  const navigate = useNavigate();

  async function getdata() {
    try {
      const response = await fetch(
        "https://mymeeshoweb.onrender.com/getdatastudent"
      );

      const data = await response.json();
      console.log(data);

      setTeacherList(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getdata();
  }, []);

 
  async function handleClose() {

    if (
      teaid === "" ||
      teaname === "" ||
      teasubject === "" ||
      teaemail === "" ||
      teacity === "" ||
      teaexperience === "" ||
      teaphone === "" ||
      teaqualification === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const record = {
      teaid,
      teaname,
      teasubject,
      teaemail,
      teacity,
      teaexperience,
      teaphone,
      teaqualification
    };

    try {

      const response = await fetch(
        "https://mymeeshoweb.onrender.com/insertdatateacher",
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
        alert("Teacher Added Successfully");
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
      teaid,
      teaname,
      teasubject,
      teaemail,
      teacity,
      teaexperience,
      teaphone,
      teaqualification
    };

    try {

      const response = await fetch(
        `https://mymeeshoweb.onrender.com/putdatateacher?name=${oldname}`,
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
        alert("Teacher Updated Successfully");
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
        `https://mymeeshoweb.onrender.com/deletedatateacher/${item.teaname}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (data.statuscode === 200) {
        alert("Teacher Deleted Successfully");
        getdata();
      }

    } catch (error) {
      console.log(error);
    }
  }
 
    function handleShow() {
      setIsEdit(false);
  
      setTeaId("");
      setTeaName("");
      setTeaSubject("");
      setTeaEmail("");
      setTeaCity("");
      setTeaExperience("");
      setTeaPhone("");
      setTeaQualification("");
  
      setShow(true);
    }
  

    function handleOff() {
      setShow(false);
      setIsEdit(false);
  
      setTeaId("");
      setTeaName("");
      setTeaSubject("");
      setTeaEmail("");
      setTeaCity("");
      setTeaExperience("");
      setTeaPhone("");
      setTeaQualification("");
    }
  
   
    function editData(item) {
      setIsEdit(true);
      setShow(true);
  
      setTeaId(item.teaid);
      setTeaName(item.teaname);
      setTeaSubject(item.teasubject);
      setTeaEmail(item.teaemail);
      setTeaCity(item.teacity);
      setTeaExperience(item.teaexperience);
      setTeaPhone(item.teaphone);
      setTeaQualification(item.teaqualification);
  
      setOldname(item.teaname);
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
                  Add Teacher
                </Button>
              </div>
  
              <Modal show={show} onHide={handleOff}>
                <Modal.Header closeButton>
                  <Modal.Title>Teacher Details</Modal.Title>
                </Modal.Header>
  
                <Modal.Body>
  
                  <Form>
  
                    <Form.Group className="mb-3">
                      <Form.Label>Teacher ID</Form.Label>
                      <Form.Control
                        type="text"
                        value={teaid}
                        onChange={(e) => setTeaId(e.target.value)}
                      />
                    </Form.Group>
  
                    <Form.Group className="mb-3">
                      <Form.Label>Teacher Name</Form.Label>
                      <Form.Control
                        type="text"
                        value={teaname}
                        onChange={(e) => setTeaName(e.target.value)}
                      />
                    </Form.Group>
  
                    <Form.Group className="mb-3">
                      <Form.Label>Subject</Form.Label>
                      <Form.Control
                        type="text"
                        value={teasubject}
                        onChange={(e) => setTeaSubject(e.target.value)}
                      />
                    </Form.Group>
  
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        value={teaemail}
                        onChange={(e) => setTeaEmail(e.target.value)}
                      />
                    </Form.Group>
  
                    <Form.Group className="mb-3">
                      <Form.Label>City</Form.Label>
                      <Form.Control
                        type="text"
                        value={teacity}
                        onChange={(e) => setTeaCity(e.target.value)}
                      />
                    </Form.Group>
  
                    <Form.Group className="mb-3">
                      <Form.Label>Experience</Form.Label>
                      <Form.Control
                        type="number"
                        value={teaexperience}
                        onChange={(e) => setTeaExperience(e.target.value)}
                      />
                    </Form.Group>
  
                    <Form.Group className="mb-3">
                      <Form.Label>Phone</Form.Label>
                      <Form.Control
                        type="text"
                        value={teaphone}
                        onChange={(e) => setTeaPhone(e.target.value)}
                      />
                    </Form.Group>
  
                    <Form.Group className="mb-3">
                      <Form.Label>Qualification</Form.Label>
                      <Form.Control
                        type="text"
                        value={teaqualification}
                        onChange={(e) => setTeaQualification(e.target.value)}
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
                  <th>ID</th>
                  <th>Name</th>
                  <th>Subject</th>
                  <th>Email</th>
                  <th>City</th>
                  <th>Experience</th>
                  <th>Phone</th>
                  <th>Qualification</th>
                  <th>Edit</th>
                  <th>Delete</th>
                </tr>
              </thead>

              <tbody>
                {teacherList.length > 0 ? (
                  teacherList.map((item) => (
                    <tr key={item.teaid}>
                      <td>{item.teaid}</td>
                      <td>{item.teaname}</td>
                      <td>{item.teasubject}</td>
                      <td>{item.teaemail}</td>
                      <td>{item.teacity}</td>
                      <td>{item.teaexperience}</td>
                      <td>{item.teaphone}</td>
                      <td>{item.teaqualification}</td>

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
                                "Are you sure you want to delete this teacher?"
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
                    <td colSpan="10" className="text-center">
                      No Teacher Found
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

export default DashboardTeacher;