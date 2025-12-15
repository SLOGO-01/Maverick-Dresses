import React, { useState } from "react";
import { Element } from "react-scroll";

import Title from "./components/Title/Title";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Product from "./components/Product/Product";
import About from "./components/About/About";
import Gallery from "./components/Gallery/Gallery";
import Testimonials from "./components/Testimonials/Testimonials";
import Contact from "./components/Contact/Contact";
import Ticker from "./components/Ticker/Ticker";
import Footer from "./components/Footer/Footer";
import Modal from "./components/Modal/Modal";
import FaqModal from "./components/Modal/FaqModal";
import SizeGuideModal from "./components/Modal/SizeGuideModal";

function App() {
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <Element name="hero" >
        <Hero />
      </Element>

      <div className="container">

        {/* About Section */}
        <Element name="about" className="scroll-section">
          <About />
        </Element>

        {/* Products Section */}
        <Element name="products" className="scroll-section">
          <Title subTitle={"Our Products"} title={"Explore the Maverick Collection"} />
          <Product />
        </Element>

        {/* Gallery Section */}
        <Element name="gallery" className="scroll-section">
          <Title subTitle="Gallery" title="Craftsmanship In Every Uniform" />
          <Gallery />
        </Element>

        {/* Testimonials Section */}
        <Element name="testimonials" className="scroll-section">
          <Title subTitle="Testimonials" title="Don't take our word for it!" />
          <Testimonials />
        </Element>

        {/* Contact Section */}
        <Element name="contact" className="scroll-section">
          <Title subTitle="Contact us" title="Get in touch" />
          <Contact />
        </Element>

      </div>

      <Ticker />

      <Footer
        onFaqClick={() => setIsFaqOpen(true)}
        openSizeGuide={() => setSizeGuideOpen(true)}
        openPrivacy={() => setPrivacyOpen(true)}
 openTerms={() => setTermsOpen(true)}
 />
    

      <FaqModal isOpen={isFaqOpen} onClose={() => setIsFaqOpen(false)} />
      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />

      <Modal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} title="Privacy Policy">
        <p><b>  Privacy Policy — Maverick Dresses

Last Updated: January 2025</b>

<br />

"Maverick Dresses is committed to protecting your personal information.

<br /><b>Information We Collect </b> <br />

We may collect the following when you use our website or contact us:
<br />
Name
<br />
Phone number
<br />
Email address
<br />
Order details
<br />
Messages sent via the contact form

<br /><b>How We Use Your Information </b> <br />

Your information is used to: <br />

Process and confirm orders

Contact you regarding inquiries

Improve our services

Send order-related notifications

Data Security

Your information is stored securely and is not shared with unauthorized third parties.

<br /><b>Third-Party Services</b>  <br />

We may use tools such as: <br />

<b>Email API  </b>(for contact form), <br />

<b>Analytics</b> (for site visitor count) 
<br />
These services do not sell or misuse your data.

<br /><b>Your Rights </b> <br />

You may request for your data to be: <br />

Accessed

Corrected

Deleted

Contact us at info@maverickdresses.com
 for data requests.

<br /> <b>Changes to This Policy </b> <br />

This policy may be updated periodically. Continued use of the site means you accept the latest version."</p>
      </Modal>

      <Modal isOpen={termsOpen} onClose={() => setTermsOpen(false)} title="Terms of Service">
        <p><b> Terms of Service — Maverick Dresses,
<br />
Last Updated: January 2025</b> <br />

" By using this website, you agree to the following terms:  <br />

<b>Use of Website   </b> <br />

You may browse our products, contact us, and place orders.
You agree not to misuse the site or submit false information. <br />

<b>Orders & Payments </b> <br />

Orders are confirmed only after payment or official agreement.

Pricing may vary depending on fabric availability and customization.

Production timelines may shift due to high demand or supply delays. <br />

<b>Return & Exchange Policy </b> <br />

Returns/exchanges are allowed within 7 days for:

 Wrong sizes 

Manufacturing defects

Customized items are not refundable. <br />

<b>Limitation of Liability </b><br />

Maverick Dresses is not responsible for:

Delays caused by logistics companies

Incorrect measurements provided by clients

Misuse or alteration of uniforms after delivery <br />

<b>Updates to Terms </b> <br />

We may update these Terms periodically.
By continuing to use the site, you agree to the latest version."</p>
      </Modal>

    </div>
  )
}

export default App;


// import React, { useState } from "react";
// import { Element } from "react-scroll";

// import Title from "./components/Title/Title";
// import Hero from "./components/Hero/Hero";
// import Navbar from "./components/Navbar/Navbar";
// import Product from "./components/Product/Product";
// import About from "./components/About/About";
// import Gallery from "./components/Gallery/Gallery";
// import Testimonials from "./components/Testimonials/Testimonials";
// import Contact from "./components/Contact/Contact";
// import Ticker from "./components/Ticker/Ticker";
// import Footer from "./components/Footer/Footer";
// import FaqModal from "./components/Modal/FaqModal";
// import SizeGuideModal from "./components/Modal/SizeGuideModal";

// function App() {
//   const [isFaqOpen, setIsFaqOpen] = useState(false);
//   const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
//   const [privacyOpen, setPrivacyOpen] = useState(false);
//   const [termsOpen, setTermsOpen] = useState(false);

//   return (
//     <div>
//       <Navbar />

//       {/* Hero Section */}
//       <Element name="hero">
//         <Hero />
//       </Element>

//       <div className="container">

//         {/* About Section */}
//         <Element name="about">
//           <About />
//         </Element>

//         {/* Products Section */}
//         <Element name="products">
//           <Title subTitle={"Our Products"} title={"Explore the Maverick Collection"} />
//           <Product />
//         </Element>

//         {/* Gallery Section */}
//         <Element name="gallery">
//           <Title subTitle="Gallery" title="Craftsmanship In Every Uniform" />
//           <Gallery />
//         </Element>

//         {/* Testimonials Section */}
//         <Element name="testimonials">
//           <Title subTitle="Testimonials" title="Don't take our word for it!" />
//           <Testimonials />
//         </Element>

//         {/* Contact Section */}
//         <Element name="contact">
//           <Title subTitle="Contact us" title="Get in touch" />
//           <Contact />
//         </Element>

//       </div>

//       <Ticker />

//       <Footer
//         onFaqClick={() => setIsFaqOpen(true)}
//         openSizeGuide={() => setSizeGuideOpen(true)}
//         openPrivacy={() => setPrivacyOpen(true)}
//  openTerms={() => setTermsOpen(true)}
//  />
    

//       <FaqModal isOpen={isFaqOpen} onClose={() => setIsFaqOpen(false)} />
//       <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
//       <Modal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} title="Privacy Policy">
//         <p><b>  Privacy Policy — Maverick Dresses

// Last Updated: January 2025</b>

// <br />

// "Maverick Dresses is committed to protecting your personal information.

// <br /><b>Information We Collect </b> <br />

// We may collect the following when you use our website or contact us:
// <br />
// Name
// <br />
// Phone number
// <br />
// Email address
// <br />
// Order details
// <br />
// Messages sent via the contact form

// <br /><b>How We Use Your Information </b> <br />

// Your information is used to: <br />

// Process and confirm orders

// Contact you regarding inquiries

// Improve our services

// Send order-related notifications

// Data Security

// Your information is stored securely and is not shared with unauthorized third parties.

// <br /><b>Third-Party Services</b>  <br />

// We may use tools such as: <br />

// <b>Email API  </b>(for contact form), <br />

// <b>Analytics</b> (for site visitor count) 
// <br />
// These services do not sell or misuse your data.

// <br /><b>Your Rights </b> <br />

// You may request for your data to be: <br />

// Accessed

// Corrected

// Deleted

// Contact us at info@maverickdresses.com
//  for data requests.

// <br /> <b>Changes to This Policy </b> <br />

// This policy may be updated periodically. Continued use of the site means you accept the latest version."</p>
//       </Modal>

//       <Modal isOpen={termsOpen} onClose={() => setTermsOpen(false)} title="Terms of Service">
//         <p><b> Terms of Service — Maverick Dresses,
// <br />
// Last Updated: January 2025</b> <br />

// " By using this website, you agree to the following terms:  <br />

// <b>Use of Website   </b> <br />

// You may browse our products, contact us, and place orders.
// You agree not to misuse the site or submit false information. <br />

// <b>Orders & Payments </b> <br />

// Orders are confirmed only after payment or official agreement.

// Pricing may vary depending on fabric availability and customization.

// Production timelines may shift due to high demand or supply delays. <br />

// <b>Return & Exchange Policy </b> <br />

// Returns/exchanges are allowed within 7 days for:

//  Wrong sizes 

// Manufacturing defects

// Customized items are not refundable. <br />

// <b>Limitation of Liability </b><br />

// Maverick Dresses is not responsible for:

// Delays caused by logistics companies

// Incorrect measurements provided by clients

// Misuse or alteration of uniforms after delivery <br />

// <b>Updates to Terms </b> <br />

// We may update these Terms periodically.
// By continuing to use the site, you agree to the latest version."</p>
//       </Modal>
//     </div>
//   );
// }

// export default App;
