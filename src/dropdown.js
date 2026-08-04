import Dropdown from 'react-bootstrap/Dropdown';

function BasicExample() {
  return (
    <Dropdown>
      <Dropdown.Toggle variant="danger" id="dropdown-basic">
  Colors Name
      </Dropdown.Toggle>

      <Dropdown.Menu>
      
        <Dropdown.Item href="#/action-1">Red </Dropdown.Item>
        <Dropdown.Item href="#/action-2">Blue</Dropdown.Item>
        <Dropdown.Item href="#/action-3">Green</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default BasicExample;