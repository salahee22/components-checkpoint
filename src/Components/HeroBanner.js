import React from "react";
import { Badge } from "react-bootstrap";

const HeroBanner = () => (
  <div
    style={{
      background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
      padding: "3rem 2rem",
      textAlign: "center",
      borderBottom: "1px solid #dee2e6",
    }}
  >
    <Badge bg="success" pill style={{ marginBottom: "1rem", fontSize: "0.75rem" }}>
      Nouveaux arrivages
    </Badge>

    <h1 style={{ fontWeight: 700, fontSize: "2rem", marginBottom: "0.75rem" }}>
      Bienvenue sur Yass<span style={{ color: "#198754" }}>Shop</span>
    </h1>

    <p style={{ color: "#6c757d", maxWidth: "480px", margin: "0 auto 2rem", fontSize: "1rem" }}>
      Découvrez notre sélection de produits audio haut de gamme, au meilleur rapport qualité-prix.
    </p>

    {/* 3 features */}
    <div className="d-flex justify-content-center gap-4 flex-wrap">
      {[
        { label: "Qualité", color: "#d1fae5", text: "#065f46" },
        {  label: "Quantité",   color: "#ede9fe", text: "#5b21b6" },
        { label: "variété", color: "#fef3c7", text: "#92400e" },
      ].map(({  label, color, text }) => (
        <div key={label}
          style={{
            display: "flex", alignItems: "center", gap: "8px",
            background: "white", border: "1px solid #e5e7eb",
            borderRadius: "50px", padding: "6px 16px", fontSize: "0.85rem",
          }}
        >
          <span style={{
            background: color, color: text,
            width: 24, height: 24, borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 700, fontSize: "0.75rem",
          }}>
            
          </span>
          {label}
        </div>
      ))}
    </div>
  </div>
);

export default HeroBanner;