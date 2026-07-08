import { useState } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "Do I need an appointment before visiting?",
    answer:
      "Yes, booking an appointment helps us provide you with the best service and reduces waiting time.",
  },
  {
    question: "Do you provide emergency dental treatment?",
    answer:
      "Yes, we provide emergency dental care for severe pain, broken teeth, and other urgent dental problems.",
  },
  {
    question: "Are dental treatments painful?",
    answer:
      "No. We use modern equipment and painless techniques to ensure a comfortable treatment experience.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept Cash, UPI, Debit Card, Credit Card, and Net Banking.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="faq-section">

      <h1>Frequently Asked Questions</h1>

      <div className="faq-container">

        {faqData.map((item, index) => (

          <div
            className={`faq-item ${active === index ? "active" : ""}`}
            key={index}
          >

            <div
              className="faq-question"
              onClick={() => toggle(index)}
            >
              <h3>{item.question}</h3>

              <span>
                {active === index ? "−" : "+"}
              </span>

            </div>

            {active === index && (
              <div className="faq-answer">

                <p>{item.answer}</p>

              </div>
            )}

          </div>

        ))}

      </div>

    </section>
  );
}