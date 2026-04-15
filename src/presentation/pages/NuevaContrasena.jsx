import NuevaContrasenaForm from "../components/NuevaContrasenaForm.jsx";
import { useImageSlider } from "../hooks/useImageSlider.js";

import img1 from "../../assets/img1.jpg";
import img2 from "../../assets/img2.jpg";
import img3 from "../../assets/img3.jpg";
import img4 from "../../assets/img4.jpg";

export function NuevaContrasena() {
  const images = [img1, img2, img3, img4];
  const { current } = useImageSlider(images, 3000);

  return (
    <div className="main">
      <div className="left">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="slider"
            className={`slide ${index === current ? "active" : ""}`}
          />
        ))}
      </div>

      <div className="right">
        <NuevaContrasenaForm />
      </div>
    </div>
  );
}

export default NuevaContrasena;