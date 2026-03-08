import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

const User = ({ user }) => {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img 
        variant="top" 
        src={`https://i.pravatar.cc/150?img=${user.id}`} 
        height={180} 
      />
      <Card.Body>
        <Card.Title>{user.name}</Card.Title>
        <Card.Text>{user.email}</Card.Text>
      </Card.Body>
      <ListGroup className="list-group-flush">
        <ListGroup.Item>{user.address.city}</ListGroup.Item>
        <ListGroup.Item>{user.address.zipcode}</ListGroup.Item>
      </ListGroup>
    </Card>
  );
};

export default User;