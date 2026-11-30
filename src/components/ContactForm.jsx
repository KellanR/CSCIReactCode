"use strict";
import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase.js";
import useAuth from "../hooks/useAuth.js";
import Spinner from "./Spinner.jsx";
import ErrorMessage from "./ErrorMessage.jsx";

const EMPTY_FORM = { name: "", email: "", message: "" };

export default function ContactForm() {
  const { user } = useAuth();
  const [form, setForm] = useState(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSuccess("");
    setError("");
    setSending(true);
    try {
      await addDoc(collection(db, "contactRequest"), {
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        uid: user.uid,
        submittedAt: serverTimestamp(),
      });
      setSuccess("Thanks! Your message was received and saved.");
      setForm(EMPTY_FORM);
    } catch (err) {
      setError(`Sorry, we couldn't send your message: ${err.message}`);
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="text-light fw-bold d-flex flex-column justify-content-center contact-form" onSubmit={handleSubmit}>
      <label htmlFor="name">Name:</label>
      <input
        type="text"
        className="form-control bg-transparent text-light"
        id="name"
        name="name"
        value={form.name}
        onChange={handleChange}
        autoComplete="name"
        required
      />
      <label htmlFor="email">Email:</label>
      <input
        type="email"
        className="form-control bg-transparent text-light"
        id="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        autoComplete="email"
        required
      />
      <label htmlFor="message">Message:</label>
      <textarea
        className="form-control bg-transparent text-light"
        id="message"
        name="message"
        rows="5"
        value={form.message}
        onChange={handleChange}
        required
      ></textarea>
      <button type="submit" className="btn btn-primary mt-3 mb-3" disabled={sending}>
        {sending ? "Sending..." : "Submit"}
      </button>
      {sending && <Spinner label="Sending your message..." />}
      {success && (
        <p className="text-success fw-bold fs-5 mt-3" role="status">
          {success}
        </p>
      )}
      <ErrorMessage>{error}</ErrorMessage>
    </form>
  );
}
