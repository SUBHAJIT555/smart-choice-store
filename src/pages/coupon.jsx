import React from "react";
import { seoDescriptions } from "@/data/seo-descriptions";
import LegalPageLayout from "@/components/terms/legal-page-layout";
import CouponArea from "@/components/coupon/coupon-area";

const CouponPage = () => {
  return (
    <LegalPageLayout
      pageTitle="Coupons & offers"
      description={seoDescriptions.coupon}
      breadcrumbLabel="Coupons"
      lead="Save more on your next order with active promo codes from Smart Choice Store."
    >
      <div className="scs-coupon-page">
        <CouponArea />
      </div>
    </LegalPageLayout>
  );
};

export default CouponPage;
