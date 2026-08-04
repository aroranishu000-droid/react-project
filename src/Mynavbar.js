import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

function MyNavbar() {

  return (

    <Navbar
      expand="lg"
      sticky="top"
      bg="white"
      className="shadow-lg py-3"
    >

      <Container>


        <Navbar.Brand
          as={Link}
          to="/"
          className="fw-bold d-flex align-items-center"
          style={{
            color:"#2193b0",
            fontSize:"28px"
          }}
        >

          <img
            src="/techacademy.png"
            width="80"
            height="80"
            className="me-3 rounded-circle shadow"
            alt="Logo"
          />


          <i className="bi bi-mortarboard-fill me-2"></i>

          EduTech


        </Navbar.Brand>





        <Navbar.Toggle
          aria-controls="navbar-nav"
        />




        <Navbar.Collapse id="navbar-nav">


          <Nav className="ms-auto align-items-center">



            <Nav.Link
              as={Link}
              to="/"
              className="text-dark fw-bold mx-3"
              style={{fontSize:"18px"}}
            >

<i 
  className="bi bi-house-door-fill me-2"
  style={{color:"#2193b0"}}
></i>

              Home

            </Nav.Link>





            <Nav.Link
              as={Link}
              to="/about"
              className="text-dark fw-bold mx-3"
              style={{fontSize:"18px"}}
            >

              <i className="bi bi-building-fill text-success me-2"></i>

              About

            </Nav.Link>





            <Nav.Link
              as={Link}
              to="/contact"
              className="text-dark fw-bold mx-3"
              style={{fontSize:"18px"}}
            >

              <i className="bi bi-headset text-warning me-2"></i>

              Contact

            </Nav.Link>





            <Nav.Link
              as={Link}
              to="/login"
              className="text-dark fw-bold mx-3"
              style={{fontSize:"18px"}}
            >

              <i className="bi bi-box-arrow-in-right text-danger me-2"></i>

              Login

            </Nav.Link>



          </Nav>


        </Navbar.Collapse>


      </Container>



    </Navbar>

  );

}

export default MyNavbar;