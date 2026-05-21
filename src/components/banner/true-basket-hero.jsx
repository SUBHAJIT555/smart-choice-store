import { useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteInfo } from "@/data/contact-info";
import { heroCategories } from "@/data/hero-categories";

const highlights = [
  { label: "Free shipping", value: "₹570+" },
  { label: "Categories", value: "10+" },
  { label: "Delivery", value: "Across India" },
];

const DRAG_THRESHOLD = 6;

export default function TrueBasketHero() {
  const featured = heroCategories.slice(0, 4);
  const trackRef = useRef(null);
  const dragState = useRef({
    active: false,
    moved: false,
    startX: 0,
    scrollLeft: 0,
  });

  const endDrag = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    dragState.current.active = false;
    track.classList.remove("is-dragging");
  }, []);

  const onPointerDown = useCallback((e) => {
    const track = trackRef.current;
    if (!track || e.button !== 0) return;

    dragState.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
    };
    track.classList.add("is-dragging");
    track.setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e) => {
    const track = trackRef.current;
    const state = dragState.current;
    if (!track || !state.active) return;

    const delta = e.clientX - state.startX;
    track.scrollLeft = state.scrollLeft - delta;
    if (Math.abs(delta) > DRAG_THRESHOLD) {
      state.moved = true;
      e.preventDefault();
    }
  }, []);

  const onPointerUp = useCallback(
    (e) => {
      const track = trackRef.current;
      if (track?.hasPointerCapture(e.pointerId)) {
        track.releasePointerCapture(e.pointerId);
      }
      endDrag();
    },
    [endDrag]
  );

  const onCatClick = useCallback((e) => {
    if (dragState.current.moved) {
      e.preventDefault();
    }
    dragState.current.moved = false;
  }, []);

  return (
    <section className="scs-hero" aria-labelledby="scs-hero-heading">
      <div className="scs-hero__glow" aria-hidden="true" />

      <div className="scs-hero__shell">
        <div className="scs-hero__main">
          <div className="scs-hero__copy">
            <p className="scs-hero__eyebrow">
              <span className="scs-hero__eyebrow-dot" aria-hidden="true" />
              India&apos;s smart marketplace
            </p>

            <h1 id="scs-hero-heading" className="scs-hero__title">
              Shop smarter at{" "}
              <span className="scs-hero__title-accent">{siteInfo.companyName}</span>
            </h1>

            <p className="scs-hero__desc">
              Electronics, stationery, fashion, and daily essentials — curated for quality
              and delivered reliably to your doorstep.
            </p>

            <div className="scs-hero__actions">
              <Link href="/shop" className="scs-hero__btn scs-hero__btn--primary">
                Shop Now
              </Link>
              <Link href="/contact" className="scs-hero__btn scs-hero__btn--ghost">
                Contact Us
              </Link>
            </div>

            <ul className="scs-hero__highlights">
              {highlights.map((item) => (
                <li key={item.label} className="scs-hero__highlight">
                  <span className="scs-hero__highlight-value">{item.value}</span>
                  <span className="scs-hero__highlight-label">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="scs-hero__mosaic" aria-hidden="true">
            {featured.map((cat) => (
              <div key={cat.id} className="scs-hero__mosaic-card">
                <Image
                  src={cat.img}
                  alt=""
                  width={280}
                  height={280}
                  sizes="(max-width: 991px) 0px, 200px"
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="scs-hero__categories">
          <div className="scs-hero__categories-head">
            <div>
              <h2 className="scs-hero__categories-title">Shop by category</h2>
              <p className="scs-hero__categories-sub">
                Drag to explore · Click a card to open
              </p>
            </div>
            <Link href="/shop" className="scs-hero__categories-link">
              View all
            </Link>
          </div>

          <div
            ref={trackRef}
            className="scs-hero__categories-track"
            role="list"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onLostPointerCapture={endDrag}
          >
            {heroCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.slug}`}
                className="scs-hero__cat"
                role="listitem"
                draggable={false}
                onClick={onCatClick}
                onDragStart={(e) => e.preventDefault()}
              >
                <span className="scs-hero__cat-visual">
                  <Image
                    src={cat.img}
                    alt={cat.title}
                    width={180}
                    height={180}
                    draggable={false}
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </span>
                <span className="scs-hero__cat-name">{cat.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
