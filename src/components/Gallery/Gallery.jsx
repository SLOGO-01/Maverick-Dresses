import React from 'react';
import "./Gallery.css";
// import gallery_1 from "../../assets/Image (1).png";
import gallery_2 from "../../assets/Image (3).png";
import gallery_3 from "../../assets/Image (4).png";
import gallery_5 from "../../assets/reinhart.jpg";
import gallery_6 from "../../assets/agboola.jpg";
import gallery_7 from "../../assets/assad.jpg"
import gallery_8 from "../../assets/liang.jpg"
import gallery_9 from "../../assets/robin.jpg"
import gallery_10 from "../../assets/sushanta.jpg"
import gallery_11 from "../../assets/toyama.jpg"
import gallery_12 from "../../assets/swastik.jpg"
import gallery_1 from "../../assets/xiang.jpg"
import gallery_4 from "../../assets/xin.jpg"


const Gallery = () => {
  return (
    <div className='gallery'>
          <img src={gallery_1} alt="" />
        <img src={gallery_2} alt="" />
        <img src={gallery_3} alt="" />
        <img src={gallery_4} alt="" />
          <img src={gallery_5} alt="" />
             <img src={gallery_6} alt="" />
   <img src={gallery_7} alt="" />
        <img src={gallery_8} alt="" />
          <img src={gallery_9} alt="" />
                <img src={gallery_10} alt="" />
        <img src={gallery_11} alt="" />
        <img src={gallery_12} alt="" />

    </div>
  )
}

export default Gallery;