import { useState } from "react";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): Errors {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Imię jest wymagane.";
    if (!form.email.includes("@")) e.email = "Podaj poprawny adres e-mail.";
    if (form.message.trim().length < 10)
      e.message = "Wiadomość musi mieć co najmniej 10 znaków.";
    return e;
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Usuń błąd dla pola gdy użytkownik zaczyna pisać
    if (errors[name as keyof Errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        style={{
          padding: "1.5rem",
          background: "#f0fdf4",
          borderRadius: "0.5rem",
          color: "#166534",
        }}
      >
        ✅ Dziękujemy, <strong>{form.name}</strong>! Twoja wiadomość została
        wysłana.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
      noValidate
    >
      <Field label="Imię" error={errors.name}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Jan Kowalski"
          style={inputStyle(!!errors.name)}
        />
      </Field>

      <Field label="E-mail" error={errors.email}>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="jan@example.com"
          style={inputStyle(!!errors.email)}
        />
      </Field>

      <Field label="Wiadomość" error={errors.message}>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={4}
          placeholder="Napisz coś..."
          style={{ ...inputStyle(!!errors.message), resize: "vertical" }}
        />
      </Field>

      <button
        type="submit"
        style={{
          padding: "0.75rem 1.5rem",
          background: "#6366f1",
          color: "white",
          border: "none",
          borderRadius: "0.5rem",
          fontSize: "1rem",
          cursor: "pointer",
          alignSelf: "flex-start",
        }}
      >
        Wyślij
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
      <label style={{ fontWeight: 500, fontSize: "0.9rem" }}>{label}</label>
      {children}
      {error && (
        <span style={{ color: "#dc2626", fontSize: "0.8rem" }}>{error}</span>
      )}
    </div>
  );
}

function inputStyle(hasError: boolean): React.CSSProperties {
  return {
    padding: "0.6rem 0.75rem",
    borderRadius: "0.375rem",
    border: `1px solid ${hasError ? "#dc2626" : "#d1d5db"}`,
    fontSize: "1rem",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  };
}
