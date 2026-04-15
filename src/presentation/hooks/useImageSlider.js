import { useEffect, useState } from "react";

export function useImageSlider(images, intervalTime = 3000) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, intervalTime);

    return () => clearInterval(interval);
  }, [images.length, intervalTime]);

  return { current };
}

export default useImageSlider;

