
import React, { useState } from "react";
import { Card, Badge, Button } from "react-bootstrap";

const ProductCard = ({ product, onAddToCart }) => {
  const [qty, setQty] = useState(1);
  const [hovered, setHovered] = useState(false);

  return (
    <Card
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "16px",
        overflow: "hidden",
        transition: "transform 0.2s, box-shadow 0.2s",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 12px 28px rgba(0,0,0,0.1)"
          : "0 2px 8px rgba(0,0,0,0.04)",
        cursor: "pointer",
      }}
    >
      {/* Image */}
      <div style={{ position: "relative" }}>
        <Card.Img
          src={product.image}
          style={{ height: "180px", objectFit: "cover" }}
        />
        <Badge
          bg={product.badgeVariant}
          pill
          style={{
            position: "absolute", top: "10px", left: "10px",
            fontSize: "0.7rem",
          }}
        >
          {product.badge}
        </Badge>
      </div>

      <Card.Body style={{ padding: "1rem" }}>
        <Card.Title style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "4px" }}>
          {product.name}
        </Card.Title>
        <Card.Text style={{ fontSize: "0.8rem", color: "#6c757d", marginBottom: "10px" }}>
          {product.description}
        </Card.Text>

        {/* Price */}
        <div className="d-flex align-items-center gap-2 mb-2">
          <span style={{ fontSize: "1.2rem", fontWeight: 700, color: "#198754" }}>
            ${product.price}
          </span>
          <span style={{ fontSize: "0.8rem", color: "#adb5bd", textDecoration: "line-through" }}>
            ${product.originalPrice}
          </span>
        </div>

        {/* Quantity selector */}
        <div className="d-flex align-items-center gap-2 mb-3">
          <span style={{ fontSize: "0.8rem", color: "#6c757d" }}>Qté :</span>
          <div
            style={{
              display: "flex", alignItems: "center",
              border: "1px solid #dee2e6", borderRadius: "8px", overflow: "hidden",
            }}
          >
            <button
              onClick={() => setQty(q => Math.max(1, q - 1))}
              style={{ width: 28, border: "none", background: "#f8f9fa", cursor: "pointer", fontWeight: 600 }}
            >−</button>
            <span style={{ padding: "0 10px", fontSize: "0.85rem", fontWeight: 500 }}>{qty}</span>
            <button
              onClick={() => setQty(q => Math.min(product.stock, q + 1))}
              style={{ width: 28, border: "none", background: "#f8f9fa", cursor: "pointer", fontWeight: 600 }}
            >+</button>
          </div>
          <span style={{ fontSize: "0.75rem", color: "#198754" }}>
            {product.stock} en stock
          </span>
        </div>

        <Button
          variant="dark"
          size="sm"
          style={{ width: "100%", borderRadius: "8px", fontWeight: 500 }}
          onClick={() => onAddToCart(product, qty)}
        >
          Ajouter au panier
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;