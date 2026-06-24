import React, { useState } from "react";
import Link from "next/link";
import { siteInfo } from "@/data/contact-info";
import contactInfo from "@/data/contact-info";
import { getFaqItems } from "@/data/faq";

const faqItems = getFaqItems();

const FaqArea = () => {
  const [openId, setOpenId] = useState(faqItems[0]?.id ?? null);

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="scs-faq" aria-labelledby="scs-faq-heading">
      <div className="scs-faq__inner">
        <header className="scs-faq__intro">
          <p className="scs-faq__badge">Help centre</p>
          <h2 id="scs-faq-heading" className="scs-faq__title">
            Answers from <span>{siteInfo.companyName}</span>
          </h2>
          <p className="scs-faq__text">
            Everything you need to know about orders, delivery across India,
            payments, and returns—before you reach out.
          </p>
        </header>

        <div className="scs-faq__list">
          {faqItems.map((item, index) => {
            const isOpen = openId === item.id;
            return (
              <article
                key={item.id}
                className={`scs-faq__item${isOpen ? " scs-faq__item--open" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  className="scs-faq__question"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  id={`faq-question-${item.id}`}
                >
                  <span className="scs-faq__index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="scs-faq__question-text">{item.question}</span>
                  <span className="scs-faq__icon" aria-hidden="true">
                    <i className="fa-solid fa-plus" />
                  </span>
                </button>
                <div
                  id={`faq-answer-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-question-${item.id}`}
                  className="scs-faq__panel"
                  hidden={!isOpen}
                >
                  <p className="scs-faq__answer">{item.answer}</p>
                </div>
              </article>
            );
          })}
        </div>

        <aside className="scs-faq__cta">
          <div className="scs-faq__cta-content">
            <h3 className="scs-faq__cta-title">Still have questions?</h3>
            <p className="scs-faq__cta-text">
              Our team is happy to help with orders, delivery, and product details.
            </p>
            <div className="scs-faq__cta-links">
              <Link href="/contact" className="scs-faq__cta-btn scs-faq__cta-btn--primary">
                Contact us
              </Link>
              <a href={contactInfo.mailtoLink} className="scs-faq__cta-btn scs-faq__cta-btn--outline">
                {contactInfo.email}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default FaqArea;
