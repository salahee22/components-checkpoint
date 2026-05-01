import React, { useState } from "react";
import { Container, Row, Col, Toast, ToastContainer } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

import Navbar from "./Components/Navbar";
import HeroBanner from "./Components/HeroBanner";
import ProductCard from "./Components/ProductCard";
import products from "./product";

const firstName = "Yasser";

function App() {
  const [cartCount, setCartCount]   = useState(0);
  const [toastMsg, setToastMsg]     = useState("");
  const [showToast, setShowToast]   = useState(false);

  const handleAddToCart = (product, qty) => {
    setCartCount(c => c + qty);
    setToastMsg(`${qty}× ${product.name} ajouté(s) au panier !`);
    setShowToast(true);
  };

  return (
    <>
      <Navbar firstName={firstName} cartCount={cartCount} />
      <HeroBanner />

      <Container className="py-4">
        <h5 style={{ fontWeight: 600, marginBottom: "1.25rem" }}>Nos produits</h5>
        <Row xs={1} sm={2} md={4} className="g-4">
          {products.map(product => (
            <Col key={product.id}>
              <ProductCard product={product} onAddToCart={handleAddToCart} />
            </Col>
          ))}
        </Row>
      </Container>

      {/* Toast notification */}
      <ToastContainer position="bottom-end" className="p-3">
        <Toast
          show={showToast}
          onClose={() => setShowToast(false)}
          delay={2500}
          autohide
          bg="dark"
        >
          <Toast.Body style={{ color: "white", fontSize: "0.85rem" }}>
            ✓ {toastMsg}
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </>
  );
}

export default App;