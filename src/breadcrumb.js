import Breadcrumb from 'react-bootstrap/Breadcrumb';



function MyBreadcrumb() {
  return (
    <Breadcrumb>
      <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="#">Products</Breadcrumb.Item>
      <Breadcrumb.Item active>Details</Breadcrumb.Item>
    </Breadcrumb>
  );
}

export default MyBreadcrumb;