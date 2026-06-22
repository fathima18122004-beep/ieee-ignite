import { useState } from "react";
import "../styles/FAQ.css";

function FAQ() {
  const faqs = [
    {
      question: "Who can participate in IEEE Ignite?",
      answer: "All students interested in technology and innovation can participate."
    },
    {
      question: "Is registration free?",
      answer: "Yes, registration is completely free for all participants."
    },
    {
      question: "Will participants receive certificates?",
      answer: "Yes, certificates will be provided to all participants."
    },
    {
      question: "How can I register?",
      answer: "Click the Register button on the website and fill in the registration form."
    }
  ];

  const [active, setActive] = useState(null);

  const toggleFAQ = (index) => {
    if (active === index) {
      setActive(null);
    } else {
      setActive(index);
    }
  };

  return (
    <section className="faq" id="faq">
      <h2>Frequently Asked Questions</h2>

      {faqs.map((item, index) => (
        <div key={index} className="faq-item">
          <button
            className="faq-question"
            onClick={() => toggleFAQ(index)}
          >
            {item.question}
          </button>

          {active === index && (
            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

export default FAQ;