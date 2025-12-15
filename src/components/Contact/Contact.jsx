import React from "react";
import { useForm, ValidationError } from "@formspree/react";
import { useEffect, useRef, useState } from "react";

import "./Contact.css";
import message_icon from "../../assets/help button3.png";
import mail_icon from "../../assets/Mail_Icon-Black.png";
import Phone_icon  from "../../assets/call_Icon-Black.png";
import address_icon from "../../assets/location_Icon-Black.png";
import white_arrow from "../../assets/arrow_forward_Icon-White.png";

const Contact = () => {

  const [state, handleSubmit, reset]= useForm("xgvnnrpq");
  const formRef = useRef(null); 

  const [showMessage, setShowMessage] = useState(false);

  const [prefilledMessage, setPrefilledMessage] = useState("");

  useEffect(() => {
    const loadMessage = () => {
      const saved = localStorage.getItem("prefilledMessage") || "";
      if (saved) {
        setPrefilledMessage(saved);
        localStorage.removeItem("prefilledMessage"); // clear it immediately
      }
    };
  
    // Load message on mount
    loadMessage();
  
    // Listen for enquiry updates
    window.addEventListener("enquiry-message", loadMessage);
  
    return () => {
      window.removeEventListener("enquiry-message", loadMessage);
    };
  }, []);
  
  useEffect(()=> {
    if (state.succeeded && formRef.current) {
      formRef.current.reset();
      setPrefilledMessage("");    
      setShowMessage(true);

      // Hide success message after 5 seconds
      const timer = setTimeout(() => {
        setShowMessage(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [state.succeeded]);

  let statusMessage = '';
  let statusClass = '';
   if (showMessage && state.succeeded){
    statusMessage= 'Your Message has been delivered Successfully!';
    statusClass='success';
  }
    else if(state.errors &&state.errors.length>0){
    statusMessage='Error submitting form. Please Try again.';
    statusClass='error';
  }
    else if (state.submitting){
    statusMessage = 'Sending Message... Please Wait.';
    statusClass= 'Sending';
  } 

  return (
    <div className="contact"  id="contact-section">
      <div className="contact-col">
        <h3>
          Send us a message <img src={message_icon} alt="" />
        </h3>
        <p>
        Whether you’re looking to place a bulk order, request a custom quotation, or share feedback about our products and services, we’re here to help. Fill out the form below and a member of the team will get back to you promptly. We value every inquiry and are committed to providing reliable support, and solutions tailored to your needs.
        </p>
        <ul>
          <li>
            <img src={mail_icon} alt="" />
            <p>
            <a
  href="mailto:maverickdresses@gmail.com?subject=Uniform%20Inquiry"
> maverickdresses@gmail.com </a>
            </p>
          </li>
          <li>
            <img src={Phone_icon} alt="" /><p>+419-653-98-012</p>
          </li>
          <li>
            <img src={address_icon} alt="" /><p><a
  href="https://www.google.com/maps/search/?api=1&query=NTA+Compound,+Ahmadu+Bello+Wy,+Victoria+Island,+Lagos"
  target="_blank"
  rel="noopener noreferrer"
>
  34, Ahmadu Bello Way, Victoria Island, Lagos.
</a>
</p> 
          </li>
        </ul>
      </div>
      <div className="contact-col">
        <form ref={formRef} onSubmit={handleSubmit} action={import.meta.env.VITE_FORMSPREE_ENDPOINT} method="POST">
            <label>Your Name</label>
            <input type="text" name="name" placeholder="Enter your Name" required/>

            <label>Phone Number</label>
            <input type="tel" name="Phone" placeholder="Enter your Mobile Number" required/>

            <label>E-mail</label>
            <input type="email" name="Email" placeholder="Enter your Email Address" />

            <label> Write Your Message Here</label>
            <textarea
  name="message"
  rows="6"
  placeholder="Enter your message"
  value={prefilledMessage}
  onChange={(e) => setPrefilledMessage(e.target.value)}
  required
></textarea>


            <ValidationError prefix="Message" field="message" errors={state.errors}/>

            <button type="submit" className="btn dark-btn" disabled={state.submitting}> {state.submitting? 'Sending...' : 'Submit'} <img src={white_arrow} alt="" /></button>
            {
              statusMessage && (<p className={`status-message ${statusClass}`}>{statusMessage}</p>)
            }
        </form>
        {/* <span className="status-message">{status}</span> */}
      </div>
    </div>
  );
};

export default Contact;
