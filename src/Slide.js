import "bootstrap/dist/css/bootstrap.min.css";
import Carousel from "react-bootstrap/Carousel";

function Slide() {
  return (
    <Carousel>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="/techimage1.png"
          alt="First Slide"
          style={{ height: "600px", objectFit: "cover" }}
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="/techimage2.png"
          alt="Second Slide"
          style={{ height: "600px", objectFit: "cover" }}
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="/techimage3.png"
          alt="Third Slide"
          style={{ height: "600px", objectFit: "cover" }}
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="/techimage4.png"
          alt="Fourth Slide"
          style={{ height: "600px", objectFit: "cover" }}
        />
      </Carousel.Item>
    </Carousel>
  );
}

export default Slide;