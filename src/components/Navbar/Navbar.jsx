import React, { useEffect, useState, useRef} from "react";
import CountUp from "react-countup";
import { Link } from "react-scroll";
import { db } from "../../Firebase"
import { doc, getDoc, setDoc, increment } from "firebase/firestore";
import "./Navbar.css";
import logo from "../../assets/MD logo white (1).svg";
import menu_icon from "../../assets/menu_icon.png"
  const Navbar = () => {
    const [visitorCount, setVisitorCount] = useState(0);
    const [sticky, setSticky] = useState(false);
    const [mobileMenu, setmobileMenu] = useState(false);
  
    const navRef = useRef(null);
  
    // 2️⃣ VISITOR COUNT
    useEffect(() => {
      const updateVisitorCount = async () => {
        try {
          const counterRef = doc(db, "stats", "VisitorCount");
  
          await setDoc(counterRef, { count: increment(1) }, { merge: true });
  
          const snapshot = await getDoc(counterRef);
          if (snapshot.exists()) {
            setVisitorCount(snapshot.data().count);
          }
        } catch (err) {
          console.error("Error updating visitor count:", err);
        }
      };
  
      updateVisitorCount();
    }, []);
  
    // 3️⃣ STICKY NAV 
    useEffect(() => {
      const handleScroll = () => {
        setSticky(window.scrollY > 50);
      };
  
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
  
    // 4️⃣ CLICK OUTSIDE TO CLOSE MENU
    useEffect(() => {
      const handleClickOutside = (e) => {
        if (
          mobileMenu &&
          navRef.current &&
          !navRef.current.contains(e.target)
        ) {
          setmobileMenu(false);
        }
      };
  
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [mobileMenu]);
  
    const toggleMenu = () => {
      setmobileMenu(prev => !prev);
    };
  
  return (
    <nav ref={navRef} className={`container ${sticky ? "dark-nav" : ""} `}>
<div className="logo-holder">
     <Link to="home" smooth={true} duration={500} offset={-100} spy={true}  onClick={() => setmobileMenu(false)}
          activeClass="active"> <img src={logo} alt="Application logo" className="logo" /> 
           </Link>

           <div className="visitor-count">Visitors: <CountUp end={visitorCount} duration={3.5}/> </div> 
</div>

      <ul className={mobileMenu ? '' : 'hide-mobile-menu'}>

        <li> <Link className="react-scroll-link" to="hero" smooth={true} duration={500} offset={-100} spy={true}  onClick={() => setmobileMenu(false)}
          activeClass="active"> Home  </Link> </li>
      
        <li> <Link className="react-scroll-link" to="about" smooth={true} duration={500} offset={-90} spy={true}  onClick={() => setmobileMenu(false)}
          activeClass="active"> About Us </Link> </li>
        <li><Link className="react-scroll-link" to="products" smooth={true} duration={500} offset={-100} spy={true}  onClick={() => setmobileMenu(false)}
          activeClass="active"> Products </Link> </li>
        <li><Link className="react-scroll-link" to="gallery" smooth={true} duration={500} offset={-125} spy={true}  onClick={() => setmobileMenu(false)}
          activeClass="active"> Gallery </Link> </li>
        <li><Link className="react-scroll-link" to="testimonials" smooth={true} duration={500} offset={-177} spy={true}  onClick={() => setmobileMenu(false)}
          activeClass="active"> Testimonials </Link> </li>
        <li>
          <Link className="btn react-scroll-btn" to="contact" smooth={true} duration={500} offset={-130} spy={true}  onClick={() => setmobileMenu(false)}
            activeClass="active"><span className="react-scroll-text">Contact Us</span> </Link>
        </li>
      </ul>
      <img src={menu_icon} alt="" className="menu-icon" onClick={toggleMenu}/>
    </nav>
  );
};

export default Navbar;
