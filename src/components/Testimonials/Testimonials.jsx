import React, { useRef, useState, useEffect } from "react";
import "./Testimonials.css";
import next_icon from "../../assets/arrow_forward_Icon-White.png";
import back_icon from "../../assets/arrow_back_Icon-White.png";

import user_1 from "../../assets/Profile_Icon-Black.png";
import user_2 from "../../assets/Profile_Icon-Black.png";
import user_3 from "../../assets/Profile_Icon-Black.png";
import user_4 from "../../assets/Profile_Icon-Black.png";
import user_5 from "../../assets/Profile_Icon-Black.png";
import user_6 from "../../assets/Profile_Icon-Black.png";

const Testimonials = () => {
  const slider = useRef(null);
  const firstCardRef = useRef(null);

  const [position, setPosition] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);
  const cards = [
    {
      img: user_1,
      name: "Dr. J. Salami",
      role: "Principal, Hustlers' Academy",
      location: "Lagos, NG",
      text: "The uniforms last the entire school year without fading or tearing. As a parent, that reliability saves both time and money."
    }, 
    {
      img: user_2,
      name: "Mrs. G. Sowole",
      role: "Parent",
      location: "Ikorodu, NG",
      text: "Maverick Dresses has been our uniform partner for years. Their consistency in quality and timely delivery makes managing school uniforms completely stress-free."
    },
   
    {
      img: user_3,
      name: "Chief. C. Weje",
      role: "Uniform Retail Partner",
      location: "Port Harcourt, NG",
      text: "Their reliability makes them easy to work with, especially during peak seasons. Maverick Dresses delivers exactly what they promise. "
    },
    {
      img: user_4,
      name: "E. Osebor",
      role: "Senior Student",
      location: "Lagos, NG",
      text: "The uniforms are comfortable even during long school days. They fit well and still look neat after many washes."
    },
    {
      img: user_5,
      name: "Mr. O. Toluwase",
      role: "Vice Principal, Overcomers College",
      location: "Ekiti, NG",
      text: "From sizing accuracy to bulk supply management, Maverick Dresses understands what schools need. Their professionalism stands out."
    },
    {
      img: user_6,
      name: "Ms. S. Olopade",
      role: "School Proprietor",
      location: "Ibadan, NG",
      text: "Partnering with Maverick Dresses improved our school’s presentation. Parents constantly compliment the uniform quality.",
    },
  ];
  
  // measure card width precisely (includes padding because of box-sizing)
  useEffect(() => {
    const updateWidth = () => {
      if (!firstCardRef.current) return;
      const rect = firstCardRef.current.getBoundingClientRect();
      const w = Math.round(rect.width); // avoid subpixel
      setCardWidth(w);

      // ensure current transform reflects new width (keeps it in view after resize)
      if (slider.current) {
        slider.current.style.transform = `translateX(${position}px)`;
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firstCardRef]);

  // compute max move using measured cardWidth and number of cards
  const maxMove = -(cardWidth * (cards.length - 2));

  const slideForward = () => {
    if (cardWidth === 0) return;
    const newPos = Math.round(position - cardWidth);
    if (newPos >= maxMove) {
      setPosition(newPos);
      slider.current.style.transform = `translateX(${newPos}px)`;
    } else {
      // clamp to maxMove
      setPosition(maxMove);
      slider.current.style.transform = `translateX(${maxMove}px)`;
    }
  };

  const slideBackward = () => {
    if (cardWidth === 0) return;
    const newPos = Math.round(position + cardWidth);
    if (newPos <= 0) {
      setPosition(newPos);
      slider.current.style.transform = `translateX(${newPos}px)`;
    } else {
      // clamp to zero
      setPosition(0);
      slider.current.style.transform = `translateX(0px)`;
    }
  };

  return (
    <div className="testimonials">
      <p className="subtitle">We take pride in the trust schools and families place in Maverick Dresses. Here’s what our partners and customers have to say about working with us.</p>
      <img src={next_icon} className="next-btn" onClick={slideForward} alt="next" />
      <img src={back_icon} className="back-btn" onClick={slideBackward} alt="back" />

      <div className="slider">
        <ul ref={slider}>
        {cards.map((card, i) => (
            <li key={i} ref={i === 0 ? firstCardRef : null}>
              <div className="slide">
                <div className="user-info">
                  <img src={card.img} alt={card.name} />
                  <div>
                    <h3>{card.name}</h3>
                    <span>{card.role}</span>
                    <span>{card.location}</span>
                  </div>
                </div>
                <p>
                 {card.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
