import React from "react";
import { Navbar as BsNavbar, Container, Badge } from "react-bootstrap";

const Navbar = ({ firstName, cartCount }) => (
  <BsNavbar bg="white" className="border-bottom shadow-sm px-3">
    <Container fluid>
      <BsNavbar.Brand style={{ fontWeight: 700, letterSpacing: "-0.3px" }}>
        Yass<span style={{ color: "#198754" }}>Shop</span>
      </BsNavbar.Brand>

      <div className="d-flex align-items-center gap-3 ms-auto">
        {/* Cart icon */}
        <div style={{ position: "relative", cursor: "pointer" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
            stroke="#495057" strokeWidth="2">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          {cartCount > 0 && (
            <Badge pill bg="success"
              style={{ position: "absolute", top: "-8px", right: "-8px", fontSize: "10px" }}>
              {cartCount}
            </Badge>
          )}
        </div>

        {/* Avatar */}
        <div
          style={{
            width: 38, height: 38, borderRadius: "50%",
            background: "#e9d8fd", color: "#6b21a8",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 600, fontSize: 14, cursor: "pointer",
            border: "2px solid white",
            boxShadow: "0 0 0 2px #d8b4fe",
          }}
          title={firstName || "Profil"}
        >
          {firstName ? firstName[0].toUpperCase() : "?"}
        </div>
      </div>
    </Container>
  </BsNavbar>
);

export default Navbar;