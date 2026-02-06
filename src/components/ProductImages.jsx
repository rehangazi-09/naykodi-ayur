import { useState } from "react";

export default function ProductImages({ images }) {
  const [active, setActive] = useState(images[0]);

  return (
    <div className="product-gallery">
      <div className="main-image">
        <img src={active} alt="" />
      </div>

      <div className="thumbs">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(img)}
            className={active === img ? "active" : ""}
          >
            <img src={img} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
