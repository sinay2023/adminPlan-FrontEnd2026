import { CambiarContrasenaForm } from "../components/CambiarContrasenaForm";
import { useImageSlider } from "../hooks/useImageSlider";

import img1 from "../../assets/img9.jpg";
import img2 from "../../assets/img10.jpg";
import img3 from "../../assets/img11.jpg";
import img4 from "../../assets/img12.jpg";

export function CambiarContrasena() {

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
        <CambiarContrasenaForm />
      </div>

    </div>

  );

}