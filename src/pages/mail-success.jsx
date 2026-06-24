import React from "react";
import Link from "next/link";
import { seoDescriptions } from "@/data/seo-descriptions";
import LegalPageLayout from "@/components/terms/legal-page-layout";
import contactInfo from "@/data/contact-info";

const MailSuccessPage = () => {
  return (
    <LegalPageLayout
      pageTitle="Quote Request Sent"
      description={seoDescriptions["mail-success"]}
      breadcrumbLabel="Thank you"
      lead={`Your request was received. The ${contactInfo.companyName} team will get back to you shortly.`}
    >
      <section className="scs-status-page">
        <div className="scs-status-page__inner">
          <div className="scs-status-page__card">
            <div className="scs-status-page__icon" aria-hidden="true">
              <i className="fa-solid fa-circle-check" />
            </div>
            <h2 className="scs-status-page__title">Thank you for your quote request</h2>
            <p className="scs-status-page__text">
              We have received your request and will email you a quote as soon as possible.
              For urgent questions, reach us at{" "}
              <a href={contactInfo.mailtoLink}>{contactInfo.email}</a>.
            </p>
            <div className="scs-status-page__actions">
              <Link href="/shop" className="scs-status-page__btn scs-status-page__btn--primary">
                Continue shopping
              </Link>
              <Link href="/contact" className="scs-status-page__btn scs-status-page__btn--ghost">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </LegalPageLayout>
  );
};

export default MailSuccessPage;
