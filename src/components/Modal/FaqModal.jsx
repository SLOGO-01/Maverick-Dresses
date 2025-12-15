import React, { useState } from "react";
import "./Modal.css";

const faqs = [
  {
    question: "What products do you manufacture?",
    answer: "We specialize in high-quality school uniforms including shirts, trousers, skirts, pinafores, sportswear, blazers, ties, and accessories."
  },
  {
    question: "Do you accept bulk orders from schools?",
    answer: "Yes. We supply uniforms for schools across Nigeria. Pricing varies depending on quantity and customization."
  },
  {
    question: "Can parents order single uniforms?",
    answer: "Yes, parents can place individual orders through our contact form or by calling our support line."
  },
  {
    question: "Do you offer custom measurements?",
    answer: "Yes. We provide measurement services for bulk orders. Individual requests can also be arranged."
  },
  {
    question: "How long does production take?",
    answer: "Standard production takes 5–15 business days, depending on order size and fabric availability."
  },
  {
    question: "Do you deliver nationwide?",
    answer: "Yes. We deliver across all states in Nigeria through trusted logistics partners."
  },
  {
    question: " Can I return or exchange an item?",
    answer: "Returns/exchanges are accepted for unworn, unwashed items within 7 days of delivery for size issues or defects."
  }
];

const FaqModal = ({ isOpen, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="faq-modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>FAQs</h2>
        <b> <p>Here are some frequently asked questions about Maverick Dresses...</p></b>
        <div className="accordion">
          {faqs.map((faq, index) => (
            <div key={index} className="accordion-item">
              <button className="accordion-header" onClick={() => toggleAccordion(index)}>
                {faq.question}
                <span>{activeIndex === index ? "-" : "+"}</span>
              </button>
              <div className={`accordion-body ${activeIndex === index ? "open" : ""}`}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="modal-close" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default FaqModal;
