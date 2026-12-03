import { useState } from "react";

interface Item {
  question: string;
  answer: string;
}

const items: Item[] = [
  {
    question: "Czym jest Astro?",
    answer:
      "Astro to framework do budowania stron statycznych. Domyślnie wysyła zero JavaScript do przeglądarki — tylko HTML i CSS.",
  },
  {
    question: "Kiedy używać React zamiast .astro?",
    answer:
      "React przydaje się gdy komponent potrzebuje stanu (useState) lub obsługuje zdarzenia użytkownika. Statyczne sekcje lepiej pisać w .astro.",
  },
  {
    question: "Co to jest client:load?",
    answer:
      "Dyrektywa client:load mówi Astro, żeby zahydrował komponent React w przeglądarce — czyli uruchomił jego JavaScript od razu po załadowaniu strony.",
  },
];

export default function Accordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={i}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "0.5rem",
              overflow: "hidden",
            }}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "1rem",
                background: isOpen ? "#f5f3ff" : "white",
                border: "none",
                cursor: "pointer",
                fontSize: "1rem",
                fontWeight: 500,
                textAlign: "left",
              }}
            >
              {item.question}
              <span style={{ fontSize: "1.2rem", color: "#6366f1" }}>
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <p
                style={{
                  margin: 0,
                  padding: "0 1rem 1rem",
                  color: "#4b5563",
                  lineHeight: 1.6,
                }}
              >
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
