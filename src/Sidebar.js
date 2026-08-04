import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Offcanvas from "react-bootstrap/Offcanvas";
import Button from "react-bootstrap/Button";

function Sidebar() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      {/* Three-line Menu Button */}
      <Button
        variant="light"
        className="m-3"
        onClick={() => setShow(true)}
      >
        ☰
      </Button>

      {/* Sidebar */}
      <Offcanvas show={show} onHide={() => setShow(false)} placement="start">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Tech Academy</Offcanvas.Title>
        </Offcanvas.Header>

        <Offcanvas.Body>
          <Button
            variant="light"
            className="w-100 text-start mb-2"
            onClick={() => {
              navigate("/dashboardstudent");
              setShow(true);
            }}
          >
            👨‍🎓 Student
          </Button>

          <Button
            variant="light"
            className="w-100 text-start mb-2"
            onClick={() => {
              navigate("/dashboardcourse");
              setShow(true);
            }}
          >
            📚 Course
          </Button>

          <Button
            variant="light"
            className="w-100 text-start mb-2"
            onClick={() => {
              navigate("/dashboardteacher");
              setShow(true);
            }}
          >
            👨‍🏫 Teacher
          </Button>

          <hr />

          <Button
            variant="danger"
            className="w-100"
            onClick={() => {
              navigate("/login");
              setShow(false);
            }}
          >
            Logout
          </Button>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}

export default Sidebar;