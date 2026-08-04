import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';

function GroupOfButtons () {
  return (

    
    <ButtonGroup aria-label="Group of buttons">
      <Button variant="warning">Left</Button>
      <Button variant="danger">Middle</Button>
      <Button variant="success">Right</Button>
    </ButtonGroup>
  );
}

export default GroupOfButtons;