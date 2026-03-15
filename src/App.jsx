import { useState } from "react";

const houses = [
  {
    id: 1,
    name: "The Elmwood",
    style: "Craftsman Bungalow",
    price: "$485,000",
    beds: 3,
    baths: 2,
    sqft: "1,840",
    year: 1924,
    location: "Portland, OR",
    tag: "Historic Charm",
    tagColor: "#7B5E3A",
    tagBg: "#F5EDDF",
    accent: "#B8763A",
    img: "🏡",
    desc: "Exposed rafter tails, tapered columns, and a wraparound porch that feels like a different century. Original hardwood floors throughout.",
    features: ["Wraparound porch", "Original hardwood", "Clawfoot tub", "Butler's pantry"],
  },
  {
    id: 2,
    name: "Casa Luminosa",
    style: "Spanish Revival",
    price: "$1,250,000",
    beds: 4,
    baths: 3,
    sqft: "3,100",
    year: 1938,
    location: "Santa Barbara, CA",
    tag: "Luxury",
    tagColor: "#7A3B2E",
    tagBg: "#F9EAE5",
    accent: "#C64A2F",
    img: "🏠",
    desc: "Terracotta barrel tiles, arched doorways, and a central courtyard with a mosaic fountain. The California sun was made for this house.",
    features: ["Courtyard fountain", "Arched windows", "Terracotta tiles", "Wine cellar"],
  },
  {
    id: 3,
    name: "Horizon House",
    style: "Mid-Century Modern",
    price: "$875,000",
    beds: 3,
    baths: 2,
    sqft: "2,200",
    year: 1959,
    location: "Palm Springs, CA",
    tag: "Iconic",
    tagColor: "#1B5C5A",
    tagBg: "#E3F5F4",
    accent: "#2A8A86",
    img: "🏘️",
    desc: "Floor-to-ceiling glass, post-and-beam construction, and an open plan that dissolves the boundary between inside and outside.",
    features: ["Post-and-beam roof", "Glass walls", "Desert garden", "Original terrazzo"],
  },
  {
    id: 4,
    name: "The Vault",
    style: "Industrial Loft",
    price: "$620,000",
    beds: 2,
    baths: 2,
    sqft: "2,600",
    year: 1908,
    location: "Chicago, IL",
    tag: "Urban Edge",
    tagColor: "#2C2C2C",
    tagBg: "#ECECEC",
    accent: "#444444",
    img: "🏢",
    desc: "Converted 1908 bank building with 18-foot ceilings, polished concrete floors, and the original vault door repurposed as a wine room entrance.",
    features: ["18-ft ceilings", "Original vault", "Exposed brick", "Rooftop access"],
  },
  {
    id: 5,
    name: "Canopy Cottage",
    style: "A-Frame Cabin",
    price: "$340,000",
    beds: 2,
    baths: 1,
    sqft: "980",
    year: 1971,
    location: "Asheville, NC",
    tag: "Nature Retreat",
    tagColor: "#2B5E2E",
    tagBg: "#E4F2E5",
    accent: "#3A7D3F",
    img: "⛺",
    desc: "Tucked into a hardwood forest, this A-frame's soaring roofline frames a wall of treetop windows. Wood-burning stove included.",
    features: ["Treeline views", "Wood stove", "Loft bedroom", "Creek access"],
  },
  {
    id: 6,
    name: "The Meridian",
    style: "Contemporary Townhome",
    price: "$725,000",
    beds: 3,
    baths: 3.5,
    sqft: "2,050",
    year: 2022,
    location: "Austin, TX",
    tag: "New Build",
    tagColor: "#1A3B8B",
    tagBg: "#E6EDFB",
    accent: "#2A5CC4",
    img: "🏙️",
    desc: "Sharp rooflines, white oak millwork, and a rooftop terrace with city views. Smart home tech and energy ratings baked in from day one.",
    features: ["Rooftop terrace", "Smart home", "Solar panels", "EV charging"],
  },
];

const styleFilters = [
  "All",
  "Craftsman Bungalow",
  "Spanish Revival",
  "Mid-Century Modern",
  "Industrial Loft",
  "A-Frame Cabin",
  "Contemporary Townhome",
];

function HouseCard({ house, onClick, featured }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => onClick(house)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "white",
        borderRadius: "16px",
        border: featured ? `2px solid ${house.accent}` : "1.5px solid #E8E8E5",
        cursor: "pointer",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 12px 40px rgba(0,0,0,0.10)" : "none",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
    >
      <div
        style={{
          height: "160px",
          background: `linear-gradient(135deg, ${house.accent}18, ${house.accent}08)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "64px",
          position: "relative",
          borderBottom: "1px solid #F0EFE9",
        }}
      >
        {house.img}
        <span
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            background: house.tagBg,
            color: house.tagColor,
            fontSize: "11px",
            fontWeight: "600",
            padding: "4px 10px",
            borderRadius: "20px",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          {house.tag}
        </span>
      </div>

      <div style={{ padding: "18px 20px 20px", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "4px" }}>
          <div>
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "18px",
                fontWeight: "700",
                color: "#1A1A18",
                lineHeight: 1.2,
              }}
            >
              {house.name}
            </div>
            <div style={{ fontSize: "12px", color: "#888", marginTop: "2px", letterSpacing: "0.03em" }}>
              {house.style} · {house.location}
            </div>
          </div>
          <div
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "17px",
              fontWeight: "700",
              color: house.accent,
              whiteSpace: "nowrap",
              marginLeft: "8px",
            }}
          >
            {house.price}
          </div>
        </div>

        <p style={{ fontSize: "13px", color: "#555", lineHeight: "1.6", margin: "12px 0", flex: 1 }}>
          {house.desc}
        </p>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: "12px",
            color: "#777",
            borderTop: "1px solid #F2F1EC",
            paddingTop: "12px",
            marginTop: "auto",
            flexWrap: "wrap",
          }}
        >
          <span>🛏 {house.beds} beds</span>
          <span>🚿 {house.baths} baths</span>
          <span>📐 {house.sqft} sqft</span>
          <span>📅 {house.year}</span>
        </div>
      </div>
    </div>
  );
}

function Modal({ house, onClose }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(10,10,8,0.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "20px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "white",
          borderRadius: "20px",
          maxWidth: "520px",
          width: "100%",
          overflow: "hidden",
          boxShadow: "0 32px 80px rgba(0,0,0,0.22)",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            height: "200px",
            background: `linear-gradient(135deg, ${house.accent}25, ${house.accent}10)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "80px",
            borderBottom: `3px solid ${house.accent}25`,
            position: "relative",
            flexShrink: 0,
          }}
        >
          {house.img}
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: "14px",
              right: "14px",
              background: "rgba(255,255,255,0.85)",
              border: "none",
              borderRadius: "50%",
              width: "32px",
              height: "32px",
              cursor: "pointer",
              fontSize: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ padding: "28px 32px 32px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
            <div>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "24px",
                  fontWeight: "700",
                  margin: 0,
                  color: "#1A1A18",
                }}
              >
                {house.name}
              </h2>
              <p style={{ fontSize: "13px", color: "#888", margin: "4px 0 0", letterSpacing: "0.03em" }}>
                {house.style} · {house.location} · Built {house.year}
              </p>
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "22px",
                fontWeight: "700",
                color: house.accent,
                marginLeft: "12px",
                flexShrink: 0,
              }}
            >
              {house.price}
            </div>
          </div>

          <p style={{ fontSize: "14px", color: "#555", lineHeight: "1.7", margin: "16px 0" }}>{house.desc}</p>

          <div
            style={{
              display: "flex",
              gap: "20px",
              fontSize: "13px",
              color: "#555",
              background: "#F8F7F3",
              borderRadius: "10px",
              padding: "12px 16px",
              marginBottom: "20px",
              flexWrap: "wrap",
            }}
          >
            <span>🛏 {house.beds} beds</span>
            <span>🚿 {house.baths} baths</span>
            <span>📐 {house.sqft} sqft</span>
          </div>

          <div style={{ marginBottom: "24px" }}>
            <div
              style={{
                fontSize: "11px",
                fontWeight: "700",
                color: "#AAA",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "10px",
              }}
            >
              Key Features
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {house.features.map((f) => (
                <span
                  key={f}
                  style={{
                    background: `${house.accent}12`,
                    color: house.accent,
                    fontSize: "12px",
                    fontWeight: "600",
                    padding: "5px 12px",
                    borderRadius: "20px",
                    border: `1px solid ${house.accent}30`,
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          <button
            style={{
              width: "100%",
              padding: "13px",
              background: house.accent,
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "14px",
              fontWeight: "700",
              cursor: "pointer",
              letterSpacing: "0.04em",
            }}
          >
            Request a Showing
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = filter === "All" ? houses : houses.filter((h) => h.style === filter);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#F9F8F4", minHeight: "100vh" }}>
      {/* Hero */}
      <div
        style={{
          background: "#1A1A18",
          color: "white",
          padding: "72px 40px 60px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 30% 60%, rgba(184,118,58,0.15) 0%, transparent 60%), radial-gradient(ellipse at 75% 30%, rgba(42,138,134,0.10) 0%, transparent 50%)",
            pointerEvents: "none",
          }}
        />
        <p
          style={{
            fontSize: "12px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#B8763A",
            fontWeight: "600",
            marginBottom: "16px",
            position: "relative",
          }}
        >
          Curated Properties
        </p>
        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(36px, 5vw, 62px)",
            fontWeight: "700",
            margin: "0 0 16px",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            position: "relative",
          }}
        >
          Find a house that
          <br />
          <span style={{ color: "#B8763A" }}>tells a story.</span>
        </h1>
        <p
          style={{
            fontSize: "16px",
            color: "#AAA9A3",
            maxWidth: "480px",
            margin: "0 auto",
            lineHeight: 1.7,
            position: "relative",
          }}
        >
          Six remarkable homes — from a 1908 Chicago vault conversion to a glass mid-century gem in the California
          desert.
        </p>
      </div>

      {/* Filter bar */}
      <div
        style={{
          background: "white",
          borderBottom: "1px solid #EEEEE9",
          overflowX: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            maxWidth: "960px",
            margin: "0 auto",
            padding: "0 24px",
          }}
        >
          {styleFilters.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              style={{
                padding: "16px 18px",
                fontSize: "13px",
                fontWeight: "500",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: filter === s ? "#1A1A18" : "#888",
                borderBottom: filter === s ? "2px solid #1A1A18" : "2px solid transparent",
                whiteSpace: "nowrap",
                transition: "color 0.15s",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: "960px", margin: "0 auto", padding: "40px 24px 60px" }}>
        <p style={{ fontSize: "13px", color: "#AAA", marginBottom: "24px" }}>
          {filtered.length} {filtered.length === 1 ? "property" : "properties"} · Click any card for details
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {filtered.map((h, i) => (
            <HouseCard
              key={h.id}
              house={h}
              onClick={setSelected}
              featured={i === 0 && filter === "All"}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          background: "#1A1A18",
          color: "#666",
          textAlign: "center",
          padding: "32px 20px",
          fontSize: "13px",
        }}
      >
        <span
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            color: "#B8763A",
            fontSize: "16px",
            fontWeight: "700",
          }}
        >
          Hearthstone
        </span>
        <span style={{ margin: "0 12px" }}>·</span>
        Thoughtfully curated properties
      </div>

      {/* Modal */}
      {selected && <Modal house={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
