"use strict";
import ContactForm from "../components/ContactForm.jsx";

export default function ContactPage() {
  return (
    <main className="container-fluid flex-grow-1 d-flex flex-column py-2">
      <title>Contact Us | Up in Space!</title>
      <div className="container-fluid flex-grow-1 d-flex flex-column justify-content-center align-items-center bg-dark text-light rounded-5 py-4">
        <h1 className="text-center">Contact Us!</h1>
        <ContactForm />
      </div>
    </main>
  );
}
