import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      <button
        onClick={() => setCount((c) => c - 1)}
        style={btnStyle}
      >
        −
      </button>
      <span style={{ fontSize: "1.5rem", minWidth: "2rem", textAlign: "center" }}>
        {count}
      </span>
      <button
        onClick={() => setCount((c) => c + 1)}
        style={btnStyle}
      >
        +
      </button>
      {count !== 0 && (
        <button
          onClick={() => setCount(0)}
          style={{ ...btnStyle, background: "#e5e7eb", color: "#374151" }}
        >
          Reset
        </button>
      )}
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  width: "2.5rem",
  height: "2.5rem",
  borderRadius: "0.5rem",
  border: "none",
  background: "#6366f1",
  color: "white",
  fontSize: "1.2rem",
  cursor: "pointer",
};
