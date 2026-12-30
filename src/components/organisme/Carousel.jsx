import React from 'react'
import './Carousel.css'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export function Carousel({ ...props }) {

  // var diaporamaImages__container = document.querySelector(".Carousel__container");
  // const [selected, setSelected] = React.useState(true);
  const navigate = useNavigate();
  const sectionRef = React.useRef(null);

  // Scroll progress for this section as it enters/leaves the viewport
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Reveal animation as the section scrolls into view
  const sectionOpacity = useTransform(smoothProgress, [0, 0.2, 0.85, 1], [0, 1, 1, 0.35]);
  const sectionY = useTransform(smoothProgress, [0, 0.25, 0.85, 1], [120, 0, 0, -60]);
  const sectionScale = useTransform(smoothProgress, [0, 0.25, 0.85, 1], [0.92, 1, 1, 0.96]);

  // Title parallax (moves slightly against scroll for depth)
  const titleY = useTransform(smoothProgress, [0, 0.5, 1], [60, 0, -40]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.18, 0.85, 1], [0, 1, 1, 0]);

  // Subtle track parallax
  const trackY = useTransform(smoothProgress, [0, 0.5, 1], [40, 0, -30]);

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

  const [carouselOffset, setCarouselOffset] = React.useState(0);
  const [isDragging, setIsDragging] = React.useState(false);
  const viewportRef = React.useRef(null);
  const itemRefs = React.useRef([]);
  const dragRef = React.useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startOffset: 0,
    moved: false,
    suppressClick: false,
  });

  const getCarouselOffset = React.useCallback((index) => {
    const viewport = viewportRef.current;
    const item = itemRefs.current[index];
    if (!viewport || !item) return 0;

    const itemCenter = item.offsetLeft + item.offsetWidth / 2;
    const viewportCenter = viewport.clientWidth / 2;
    return viewportCenter - itemCenter;
  }, []);

  const selectedIndex = Math.max(0, diaporamaImages.findIndex((image) => image.className === "select_img"));

  React.useLayoutEffect(() => {
    if (isDragging) return;

    const updateOffset = () => setCarouselOffset(getCarouselOffset(selectedIndex));
    updateOffset();

    const viewport = viewportRef.current;
    const container = viewport?.querySelector('.Carousel__container');
    if (!viewport) return;

    // Recenter when item sizes change (selected item width/flex-basis animates via CSS transition).
    const resizeObserver = new ResizeObserver(() => {
      if (!dragRef.current.active) {
        setCarouselOffset(getCarouselOffset(selectedIndex));
      }
    });

    resizeObserver.observe(viewport);
    if (container) resizeObserver.observe(container);
    itemRefs.current.forEach((el) => {
      if (el) resizeObserver.observe(el);
    });

    window.addEventListener('resize', updateOffset);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateOffset);
    };
  }, [getCarouselOffset, selectedIndex, diaporamaImages.length, isDragging]);

  function selectImage(index, options = {}) {
    const { navigateOnReselect = true } = options;
    const clampedIndex = Math.max(0, Math.min(diaporamaImages.length - 1, index));
    const clickedImage = diaporamaImages[clampedIndex];
    if (!clickedImage) return;

    // If the clicked image is already selected/centered, navigate to portfolio.
    if (clickedImage.className === "select_img") {
      if (navigateOnReselect) {
        props.setSelectedCategory?.(clickedImage.alt);
        navigate("/portfolio");
      } else {
        setCarouselOffset(getCarouselOffset(clampedIndex));
      }
      return;
    }

    setCarouselOffset(getCarouselOffset(clampedIndex));
    props.setSelectedCategory?.(clickedImage.alt);
    setDiaporamaImages((prevImages) =>
      prevImages.map((image, i) => {
        if (i === clampedIndex) return { ...image, className: "select_img" };
        if (i < clampedIndex - 1 || i > clampedIndex + 1) return { ...image, className: "hidden_img" };
        return { ...image, className: "" };
      })
    );
  }

  function handleClick(index) {
    if (dragRef.current.suppressClick) {
      dragRef.current.suppressClick = false;
      return;
    }
    selectImage(index);
    
  }

  function getClosestIndex(offset = carouselOffset) {
    const viewport = viewportRef.current;
    if (!viewport || itemRefs.current.length === 0) return selectedIndex;

    const viewportCenter = viewport.clientWidth / 2;
    let closestIndex = selectedIndex;
    let closestDistance = Infinity;
    console.log("getClosestIndex(() ", getCarouselOffset(selectedIndex))
    itemRefs.current.forEach((item, index) => {
      if (!item) return;
      const itemCenter = item.offsetLeft + item.offsetWidth / 2 + offset;
      const distance = Math.abs(viewportCenter - itemCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
        
      }
    });

    return closestIndex;
  }

  function handlePointerDown(event) {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: carouselOffset,
      moved: false,
      suppressClick: false,
    };
  }

  function handlePointerMove(event) {
    if (!dragRef.current.active || dragRef.current.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - dragRef.current.startX;
    if (!dragRef.current.moved && Math.abs(deltaX) > 10) {
      dragRef.current.moved = true;
      setIsDragging(true);
      event.currentTarget.setPointerCapture?.(event.pointerId);
    }

    if (dragRef.current.moved) {
      setCarouselOffset(dragRef.current.startOffset + deltaX);
    }
  }

  function finishDrag(event) {
    if (!dragRef.current.active) return;
    if (dragRef.current.pointerId !== null && event.pointerId !== undefined && dragRef.current.pointerId !== event.pointerId) return;

    const deltaX = (event.clientX ?? dragRef.current.startX) - dragRef.current.startX;
    const moved = dragRef.current.moved;
    dragRef.current.active = false;
    dragRef.current.pointerId = null;
    setIsDragging(false);

    // Treat as a click/tap: let the button onClick handle selection/navigation.
    if (!moved) {
      setCarouselOffset(getCarouselOffset(selectedIndex));
      console.log("finishDrag(event) ", getCarouselOffset(selectedIndex), "viewportRef.current ", viewportRef.current)
      return;
    }

    dragRef.current.suppressClick = true;

    const threshold = 45;
    let targetIndex;
    if (deltaX <= -threshold) targetIndex = selectedIndex + 1;
    else if (deltaX >= threshold) targetIndex = selectedIndex - 1;
    else targetIndex = getClosestIndex(dragRef.current.startOffset + deltaX);
    
    selectImage(targetIndex, { navigateOnReselect: false });
  }

  function handlePrev() {
    selectImage(Math.max(0, selectedIndex - 1));
  }

  function handleNext() {
    selectImage(Math.min(diaporamaImages.length - 1, selectedIndex + 1));
  }

  return (
    <div ref={sectionRef} className="Carousel">
      <motion.div
        className="Carousel__inner"
        style={{
          opacity: sectionOpacity,
          y: sectionY,
          scale: sectionScale,
        }}
      >
        <motion.h2 className="Carousel__title" style={{ y: titleY, opacity: titleOpacity }}>
          Portfolio
        </motion.h2>
        <motion.div
          className={`Carousel__viewport ${isDragging ? "is-dragging" : ""}`.trim()}
          ref={viewportRef}
          style={{ y: trackY }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onPointerLeave={(event) => {
            if (dragRef.current.active) finishDrag(event);
          }}
        >
          <div
            className="Carousel__container"
            style={{
              transform: `translateX(${carouselOffset}px)`,
              transition: isDragging ? 'none' : 'transform 0.45s ease'
            }}
          >
            {diaporamaImages.map((image, index) => {
              const distance = Math.abs(index - selectedIndex);
              const isSelected = index === selectedIndex;
              return (
                <motion.button
                  key={image.alt}
                  ref={(el) => { itemRefs.current[index] = el; }}
                  type="button"
                  className={`image__container ${image.className}`.trim()}
                  onClick={() => handleClick(index)}
                  aria-label={`Select ${image.alt}`}
                  aria-pressed={isSelected}
                  initial={false}
                  animate={{
                    opacity: isSelected ? 1 : distance === 1 ? 0.72 : 0.18,
                    filter: isSelected ? 'blur(0px) saturate(1)' : distance === 1 ? 'blur(0px) saturate(0.7)' : 'blur(1px) saturate(0.4)',
                    y: isSelected ? -10 : distance === 1 ? 0 : 12,
                  }}
                  transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                  whileHover={isSelected ? { scale: 1.01 } : { scale: 1.02, opacity: distance === 1 ? 0.9 : 0.3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <img src={image.src} alt={image.alt} loading="lazy" draggable="false" />
                  <h3>{image.alt}</h3>
                  <div className="title_background" aria-hidden="true"></div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
        <motion.div
          className="Carousel__buttons_container"
          style={{ opacity: titleOpacity }}
        >
          <button className="Carousel__button" type="button" onClick={handlePrev} disabled={selectedIndex === 0}>
            Prev
          </button>
          <button
            className="Carousel__button"
            type="button"
            onClick={handleNext}
            disabled={selectedIndex === diaporamaImages.length - 1}
          >
            Next
          </button>
        </motion.div>
      </motion.div>
    </div>
  )
}
