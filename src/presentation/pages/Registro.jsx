import { RegistroForm } from "../components/RegistroForm.jsx";
import { useImageSlider } from "../hooks/useImageSlider.js";

import img1 from "../../assets/img1.jpg";
import img6 from "../../assets/img6.jpg";
import img7 from "../../assets/img7.jpg";
import img8 from "../../assets/img8.jpg";

export function Registro() {
  const images = [img1, img6, img7, img8];
  const { current } = useImageSlider(images, 3000);

  return (
    <div className="main">

      <div className="left">
        {images.map((img, index)=>(
          <img key={index} src={img} alt="slider" className={`slide ${index===current ? "active" : ""}`}/>
        ))}
      </div>

      <div className="right">
        <RegistroForm />
      </div>

    </div>
  );
}