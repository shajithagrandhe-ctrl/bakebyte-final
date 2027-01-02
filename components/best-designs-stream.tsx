"use client";

import React from "react";
import { ImageStreamHero, type StreamImage } from "@/components/ui/image-stream-hero";

/**
 * Diverse set of real BAKE BYTE cake photographs (distinct from the 4 hero floating cards)
 * cycled along the mirrored full-screen perspective corridor.
 */
const STREAM_CAKES: StreamImage[] = [
  { src: "/assets/images/collections/bday-cakes/38.jpg", alt: "Transformers Bumblebee cityscape birthday cake" },
  { src: "/assets/images/collections/bday-cakes/39.jpg", alt: "Pink and lavender butterfly doll birthday cake" },
  { src: "/assets/images/collections/bday-cakes/41.jpg", alt: "Blue and white photo-topper birthday cake" },
  { src: "/assets/images/collections/bday-cakes/42.jpg", alt: "Two-tier lavender fairy first birthday cake" },
  { src: "/assets/images/collections/bday-cakes/43.jpg", alt: "Chocolate drip suit and watch 47th birthday cake" },
  { src: "/assets/images/collections/bday-cakes/45.jpg", alt: "Minimalist cartoon bento birthday cake" },
  { src: "/assets/images/collections/bday-cakes/46.jpg", alt: "Twin rainbow unicorn and bear birthday cake" },
  { src: "/assets/images/collections/special-cakes/21.jpg", alt: "Chocolate drip shop opening cake" },
  { src: "/assets/images/collections/special-cakes/22.jpg", alt: "Merry Christmas piped tree cake" },
  { src: "/assets/images/collections/special-cakes/23.jpg", alt: "KitKat hazelnut brownie tower cake" },
  { src: "/assets/images/collections/baby-shower/04.jpg", alt: "Baby cradle naming ceremony cake" },
  { src: "/assets/images/collections/engagement/01.jpeg", alt: "Custom engagement celebration cake" },
  { src: "/assets/images/collections/bride-to-be/01.jpeg", alt: "Bride to be custom cake" },
  { src: "/assets/images/collections/engagement/05.jpeg", alt: "Tiered floral engagement cake" },
  { src: "/assets/images/collections/special-cakes/06.jpeg", alt: "Signature custom special cake" },
  { src: "/assets/images/collections/bday-cakes/12.jpeg", alt: "Custom birthday cake creation" },
];

export function BestDesignsStream() {
  const [phone, setPhone] = React.useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches);
  React.useEffect(() => {
    const media = window.matchMedia("(max-width: 640px)");
    const update = () => setPhone(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const galleryHref = document.body.classList.contains("is-continuous-home") ? "#cake-gallery" : "index.html#cake-gallery";
  const copy = (
    <div className="stream-copy">
      <span className="badge">Best cake designs</span>
      <h2>Favorites from our kitchen.</h2>
      <p>Real homemade cakes crafted for birthdays, engagements, and milestone celebrations in Ongole.</p>
      <div className="family-actions" style={{ paddingTop: "8px" }}>
        <a className="family-pill family-pill--dark" href={galleryHref}>View cake gallery</a>
        <a className="family-pill family-pill--light" href="https://www.instagram.com/bake.byte_ongole/" target="_blank" rel="noopener noreferrer">@bake.byte_ongole ↗</a>
      </div>
    </div>
  );
  if (phone) return (
    <div className="mobile-cake-showcase">
      {copy}
      <div className="mobile-cake-grid">
        {STREAM_CAKES.slice(0, 4).map(image => (
          <a href={galleryHref} key={image.src} aria-label={`View ${image.alt} in the cake gallery`}>
            <img src={image.src} alt={image.alt} width="320" height="400" loading="lazy" decoding="async" />
          </a>
        ))}
      </div>
    </div>
  );
  return (
    <ImageStreamHero images={STREAM_CAKES} cards={9} speed={20} axis={55} path={{ cardRadius: 0.7 }} className="stream-stage stream-stage--full">
      <div className="stream-overlay">{copy}</div>
    </ImageStreamHero>
  );
}

export default BestDesignsStream;
