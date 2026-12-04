import { useState } from "react";
import ContactHero from "./contactHero";
import ContactInfo from "./contactInfo";
import ContactForm from "./contactForm";

export default function FormPage() {
  // bumped every time someone asks to book an appointment
  const [bookRequest, setBookRequest] = useState(0);

  const onBook = () => {
    setBookRequest((n) => n + 1);
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-black text-white">
      <ContactHero onBook={onBook} />
      <ContactInfo />
      <ContactForm bookRequest={bookRequest} onBook={onBook} />
    </div>
  );
}
