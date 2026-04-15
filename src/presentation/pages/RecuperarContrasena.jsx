import RecuperarForm from "../components/RecuperarContrasenaForm.jsx";
import { useImageSlider } from "../hooks/useImageSlider.js";

import img13 from "../../assets/img13.jpg";
import img14 from "../../assets/img14.jpg";
import img15 from "../../assets/img15.jpg";
import img16 from "../../assets/img16.jpg";


export function RecuperarContrasena() {
  const images = [img13, img14, img15, img16];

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
        <RecuperarForm />
      </div>
    </div>
  );
}

export default RecuperarContrasena;