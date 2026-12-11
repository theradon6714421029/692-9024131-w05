// components/WaterfallCard.tsx
import React from "react";

export interface Waterfall {
  id: number;
  name: string;
  province: string;
  tiers: number;
  openHours: string;
  description: string;
  imageUrl: string;
}

type WaterfallCardProps = {
  waterfall: Waterfall;
};

const WaterfallCard: React.FC<WaterfallCardProps> = ({ waterfall }) => {
  return (
    <div
      style={{
        border: "1px solid #cbd5e1",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "16px",
        display: "flex",
        gap: "20px",
        alignItems: "center",
        backgroundColor: "#ffffff",
        boxShadow: "0 2px 8px rgba(15, 23, 42, 0.06)",
      }}
    >
      <img
        src={waterfall.imageUrl}
        alt={waterfall.name}
        style={{
          width: "220px",
          height: "150px",
          objectFit: "cover",
          borderRadius: "8px",
          flexShrink: 0,
        }}
      />
      <div style={{ flex: 1 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "8px",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          <span
            style={{
              backgroundColor: "#e0f2fe",
              color: "#0369a1",
              padding: "3px 10px",
              borderRadius: "999px",
              fontSize: "0.75rem",
              fontWeight: 600,
            }}
          >
            จ.{waterfall.province} • {waterfall.tiers} ชั้น
          </span>
          <span style={{ fontSize: "0.8rem", color: "#64748b" }}>
            ⏰ {waterfall.openHours}
          </span>
        </div>

        <h2 style={{ margin: "0 0 8px", fontSize: "1.25rem", color: "#0f172a" }}>
          {waterfall.name}
        </h2>
        <p style={{ margin: 0, color: "#475569", lineHeight: 1.5, fontSize: "0.95rem" }}>
          {waterfall.description}
        </p>
      </div>
    </div>
  );
};

export default WaterfallCard;