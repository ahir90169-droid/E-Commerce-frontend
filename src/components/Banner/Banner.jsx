import { useEffect, useState } from "react";
import "./Banner.css";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import banner1 from "../../assets/images/banner.png";
import banner2 from "../../assets/images/banner1.png";
import banner3 from "../../assets/images/banner2.png";
import banner4 from "../../assets/images/banner3.png";
import banner5 from "../../assets/images/banner4.png";

const images = [
  banner1,
  banner2,
  banner3,
  banner4,
  banner5,
];

const Banner = () => {

  const [current, setCurrent] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      nextSlide();

    }, 4000);

    return () => clearInterval(interval);

  }, [current]);



  const nextSlide = () => {

    setCurrent((prev) =>

      prev === images.length - 1 ? 0 : prev + 1

    );

  };



  const prevSlide = () => {

    setCurrent((prev) =>

      prev === 0 ? images.length - 1 : prev - 1

    );

  };



  return (

    <div className="banner">

      <img
        src={images[current]}
        alt="Banner"
      />



      <button
        className="left-btn"
        onClick={prevSlide}
      >

        <FaChevronLeft />

      </button>



      <button
        className="right-btn"
        onClick={nextSlide}
      >

        <FaChevronRight />

      </button>



      <div className="dots">

        {images.map((item, index) => (

          <span

            key={index}

            className={
              current === index
                ? "dot active"
                : "dot"
            }

            onClick={() => setCurrent(index)}

          />

        ))}

      </div>

    </div>

  );

};

export default Banner;