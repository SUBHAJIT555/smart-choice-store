import React from "react";
import { Delivery, Discount, Support } from "@/svg";

const stats = [
  {
    value: "10+",
    label: "Categories",
    detail: "Groceries, tech & fashion in one place",
    icon: <Support />,
  },
  {
    value: "10+",
    label: "Key sectors",
    detail: "Covered",
    icon: <Discount />,
  },
  {
    value: "100%",
    label: "Commitment",
    detail: "To quality & fast delivery",
    icon: <Delivery />,
  },
];

const FeatureAreaThree = () => {
  return (
    <section className="scs-features" aria-label="Store highlights">
      <div className="scs-features__inner">
        <ul className="scs-features__grid">
          {stats.map((item, i) => (
            <li key={i} className="scs-features__col">
              <div className="scs-features__stat">
                <span className="scs-features__value">{item.value}</span>
                <span className="scs-features__label">{item.label}</span>
              </div>
              <div className="scs-features__detail">
                <span className="scs-features__icon" aria-hidden="true">
                  {item.icon}
                </span>
                <p className="scs-features__detail-text">{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default FeatureAreaThree;
