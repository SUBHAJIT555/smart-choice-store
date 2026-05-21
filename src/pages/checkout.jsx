import React from "react";
import Link from "next/link";
import SEO from "@/components/seo";
import { seoDescriptions } from "@/data/seo-descriptions";
import Wrapper from "@/layout/wrapper";
import HeaderThree from "@/layout/headers/header-3";
import FooterTwo from "@/layout/footers/footer-2";
import CheckoutArea from "@/components/checkout/checkout-area";

const CheckoutPage = () => {
  return (
    <Wrapper>
      <SEO pageTitle="Checkout" description={seoDescriptions.checkout} />
      <div className="scs-checkout-page__top">
        <div className="scs-checkout-page__top-glow" aria-hidden="true" />
        <div className="scs-checkout-page__top-inner">
          <HeaderThree />
          <section className="scs-checkout-page__hero">
            <div className="scs-checkout-page__hero-inner">
              <nav className="scs-checkout-page__breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span>Checkout</span>
              </nav>
              <h1 className="scs-checkout-page__title">Checkout</h1>
              <p className="scs-checkout-page__lead">
                Enter your details and review your order before requesting a quote.
              </p>
            </div>
          </section>
        </div>
      </div>
      <CheckoutArea />
      <FooterTwo />
    </Wrapper>
  );
};

export default CheckoutPage;
