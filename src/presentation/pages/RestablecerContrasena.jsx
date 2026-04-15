import { RestablecerContrasenaForm } from "../components/RestablecerContrasenaForm";
import { useImageSlider } from "../hooks/useImageSlider";

import img17 from "../../assets/img17.jpg";
import img18 from "../../assets/img18.jpg";
import img19 from "../../assets/img19.jpg";
import img20 from "../../assets/img20.jpg";

export function RestablecerContrasena() {
  const images = [img17, img18, img19, img20];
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
        <RestablecerContrasenaForm />
      </div>
    </div>
  );
}

export default RestablecerContrasena;
