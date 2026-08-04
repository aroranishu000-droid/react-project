import Badge from 'react-bootstrap/Badge';

function BasicExample() {
  return (
    <div>
      <h1>
        Example heading <Badge bg="secondary">New</Badge>
      </h1>
      <h2>yy
        Example heading <Badge bg="primary">New</Badge>
      </h2>
      <h3>
        Example heading <Badge bg="danger">New</Badge>
      </h3>
      <h4>
        Example heading <Badge bg="success">New</Badge>
      </h4>
      <h5>
        Example heading <Badge bg="warning">New</Badge>
      </h5>
      <h6>
        Example heading <Badge bg="secondary">New</Badge>
      </h6>
    </div>
  );
}

export default BasicExample;