import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";

const productsData = [
  { id: 1, name: "Product 1", price: 10 },
  { id: 2, name: "Product 2", price: 20 },
  { id: 3, name: "Product 3", price: 30 },
];

function CartApp() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
    <Container className="mt-4">
      <Row>
        {/* Products */}
        <Col md={8}>
          <h3>Products</h3>
          <Row>
            {productsData.map((product) => (
              <Col md={4} key={product.id} className="mb-3">
                <Card>
                  <Card.Body>
                    <Card.Title>{product.name}</Card.Title>
                    <Card.Text>₹{product.price}</Card.Text>
                    <Button
                      variant="primary"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>

        {/* Cart */}
        <Col md={4}>
          <h3>
            Cart <Badge bg="secondary">{cart.length}</Badge>
          </h3>
          {cart.length === 0 ? (
            <p>No items in cart</p>
          ) : (
            cart.map((item, index) => (
              <Card key={index} className="mb-2">
                <Card.Body>
                  <Card.Title>{item.name}</Card.Title>
                  <Card.Text>₹{item.price}</Card.Text>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => removeFromCart(index)}
                  >
                    Remove
                  </Button>
                </Card.Body>
              </Card>
            ))
          )}

          <h5 className="mt-3">Total: ₹{total}</h5>
        </Col>
      </Row>
    </Container>
    </div>
  );
}