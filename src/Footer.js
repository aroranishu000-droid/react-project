import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import "bootstrap-icons/font/bootstrap-icons.css";

function Footer() {

  return (

    <footer
      className="text-white mt-5"
      style={{
        background:"linear-gradient(135deg,#2193b0,#6dd5ed)"
      }}
    >

      <Container className="py-5">


        <div className="text-center">


          <h3 className="fw-bold">

            <i className="bi bi-mortarboard-fill me-2"></i>

            EduTech

          </h3>



          <p>

            <i className="bi bi-lightbulb-fill me-2"></i>

            Empowering Students Through Technology

          </p>




          <p>

            <i className="bi bi-envelope-fill me-2"></i>

            info@edutech.com

            <span className="mx-3">|</span>

            <i className="bi bi-telephone-fill me-2"></i>

            +91 98765 43210

          </p>





          <Nav className="justify-content-center my-4">


            <Nav.Link
              href="#home"
              className="text-white fw-bold mx-3"
            >

              <i 
                className="bi bi-house-door-fill me-2"
              ></i>

              Home

            </Nav.Link>





            <Nav.Link
              href="#about"
              className="text-white fw-bold mx-3"
            >

              <i className="bi bi-building-fill me-2"></i>

              About

            </Nav.Link>





            <Nav.Link
              href="#courses"
              className="text-white fw-bold mx-3"
            >

              <i className="bi bi-book-fill me-2"></i>

              Courses

            </Nav.Link>





            <Nav.Link
              href="#contact"
              className="text-white fw-bold mx-3"
            >

              <i className="bi bi-headset me-2"></i>

              Contact

            </Nav.Link>


          </Nav>





          <div className="mb-3">


            <i className="bi bi-facebook fs-4 mx-3"></i>

            <i className="bi bi-instagram fs-4 mx-3"></i>

            <i className="bi bi-linkedin fs-4 mx-3"></i>

            <i className="bi bi-twitter-x fs-4 mx-3"></i>


          </div>




          <hr className="border-light"/>




          <p className="mb-0">

            © 2026 EduTech | Designed by <strong>Your Name</strong>

          </p>



        </div>


      </Container>


    </footer>

  );

}

export default Footer;