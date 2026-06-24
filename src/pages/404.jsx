import React from "react";
import Image from "next/image";
import Link from "next/link";
import SEO from "@/components/seo";
import { seoDescriptions } from "@/data/seo-descriptions";
import HeaderThree from "@/layout/headers/header-3";
import FooterTwo from "@/layout/footers/footer-2";
import Wrapper from "@/layout/wrapper";
import error from "@assets/img/error/error.png";

const ErrorPage = () => {
  return (
    <Wrapper>
      <SEO pageTitle="Page Not Found" description={seoDescriptions["404"]} />
      <div className="scs-error-page__top">
        <div className="scs-error-page__top-glow" aria-hidden="true" />
        <div className="scs-error-page__top-inner">
          <HeaderThree />
          <section className="scs-error-page__hero">
            <div className="scs-error-page__hero-inner">
              <nav className="scs-error-page__breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span>Page not found</span>
              </nav>
              <h1 className="scs-error-page__title">404 — Page not found</h1>
              <p className="scs-error-page__lead">
                The page you are looking for may have moved or no longer exists.
              </p>
            </div>
          </section>
        </div>
      </div>
      <div className="scs-error-page__body">
        <section className="scs-status-page">
          <div className="scs-status-page__inner">
            <div className="scs-status-page__card scs-status-page__card--error">
              <div className="scs-status-page__thumb">
                <Image src={error} alt="" width={280} height={200} />
              </div>
              <h2 className="scs-status-page__title">Oops! We couldn&apos;t find that page</h2>
              <p className="scs-status-page__text">
                Check the URL or head back to the homepage to keep shopping at Smart Choice Store.
              </p>
              <div className="scs-status-page__actions">
                <Link href="/" className="scs-status-page__btn scs-status-page__btn--primary">
                  Back to home
                </Link>
                <Link href="/shop" className="scs-status-page__btn scs-status-page__btn--ghost">
                  Browse shop
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
      <FooterTwo />
    </Wrapper>
  );
};

export default ErrorPage;
