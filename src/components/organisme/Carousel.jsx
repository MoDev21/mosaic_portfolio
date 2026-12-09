import React, { useEffect } from 'react'
import './Carousel.css'
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
export function Carousel({...props}) {

  // var diaporamaImages__container = document.querySelector(".Carousel__container");
  // const [selected, setSelected] = React.useState(true);
  const { scrollY } = useScroll();
  const navigate = useNavigate();

  const scale = useTransform(
      scrollY,
      [1000, 1200],
      ['0', '1']
  );

  const opacity = useTransform(
      scrollY,
      [1000, 1200],
      ['0', '1']
  );
  const [diaporamaImages, setDiaporamaImages] = React.useState([
    {
      src: "src/assets/images/1e83c516174771163ca1cff04aca.jpg",
      alt: "Graphic Design",
      className: "",
      width: 300,
      height: 500
    },
    {
      src: "src/assets/images/Home Desktop Dark Mode (1).png",
      alt: "Web Development",
      className: "select_img",
      width: 900,
      height: 700
    },
    {
      src: "src/assets/Portfolio/cocodelight/Prototype2 (1).png",
      alt: "UI/UX Design",
      className: "",
      width: 300,
      height: 500
    },
    {
      src: "src/assets/Portfolio/antivirus/4139e2805927715ce5873dc3d84.png",
      alt: "Game Development",
      className: "hidden_img",
      width: 300,
      height: 500
    },
    {
      src: "src/assets/images/873f9b16183016363cb810c26dca.jpg",
      alt: "3D Modeling",
      className: "",
      width: 300,
      height: 500
    },
    {
      src: "src/assets/Portfolio/return-of-the-prince/prince.png",
      alt: "Animation",
      className: "",
      width: 300,
      height: 500
    },
  ]);

  // const [transitionStatus, setTransitionStatus] = React.useState("Idle");


  function handleClick(event, e_index) {
    const clickedImage = diaporamaImages[e_index];
    console.log("clicked ", clickedImage?.alt);

    // If the clicked image is already the selected/center one, navigate to portfolio
    if (clickedImage?.className === "select_img") {
      props.setSelectedCategory(clickedImage.alt);
      navigate("/portfolio");
      return;
    }

    // Otherwise, select it and scroll carousel to center it
    handleScroll(event, e_index);
    props.setSelectedCategory(clickedImage?.alt);
    setDiaporamaImages((prevImages) =>
      prevImages.map((image, index) =>
        index === parseInt(e_index)
          ? { ...image, className: "select_img" }
          : index === parseInt(e_index) - 2 || index === parseInt(e_index) + 2
            ? { ...image, className: "hidden_img" }
          : { ...image, className: "" }
      )
    );
  }

  function handleScroll(event, e_index) {
    const container = event.target.closest('.Carousel__container');
    container.style.transform = `translate(${(e_index * -20) + 50}%, 0px)`;
    console.log("scrolled ", container.style.transform);
  }

  // function handleScrollEnd() {
  //   setTransitionStatus("Idle");
  //   console.log("scroll end", event.target.parentElement.parentElement.style.transform);
  // }


  return (

    <div
      className="Carousel"
      style={{
        scale,
        opacity
      }}
    >
      <h2 style={{ fontSize: '3rem' }}>Portfolio</h2>
      <div className="Carousel__viewport">
        <div
          className="Carousel__container"
          style={{
            transform: `translate(30%, 0px)`,
            transition: 'transform 0.5s'
          }}
        >
        {diaporamaImages.map((image, index) => (
          <div
            key={index}
            className={`image__container ${image.className}`}
            onClick={(e) => handleClick(e, index)}
          >
            <img src={image.src} alt={image.alt} />
            <h3>{image.alt}</h3>
            <div className="title_background"></div>
          </div>
        ))}
        </div>
      </div>
      <div className="Carousel__buttons_container">
          <button className="Carousel__button" children="Prev" />
          <button className="Carousel__button" children="Next" />
      </div>

      {/* <button className="Carousel__button">
          Scroll to prev
      </button>
      <button className="Carousel__button">
          Scroll to next
      </button> */}

    </div>
  )
}
