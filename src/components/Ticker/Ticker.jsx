import React, { useEffect, useState } from "react";
import "./Ticker.css";

const Ticker = () => {
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("Detecting location...");

  useEffect(() => {
    function updateTime() {
      const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  
      const now = new Date();
  
      setTime(
        now.toLocaleString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "numeric",
          minute: "numeric",
          second: "numeric",
          timeZone: userTimeZone,
        })
      );
    }
  
    updateTime();
    const interval = setInterval(updateTime, 1000);
  
    return () => clearInterval(interval);
  }, []);
  
  // Get geolocation using FREE API
  useEffect(() => {
    async function fetchLocation() {
      try {
        // const res = await fetch("https://ipinfo.io/json?token=b975963bb175fb");
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();

        if (data.city) {
          setLocation(`${data.city}, ${data.country_name}`);
        } else {
          setLocation("Location unavailable");
        }
      } catch (err) {
        setLocation("Location unavailable");
      }
    }

    fetchLocation();
  }, []);

  return (
    <div className="ticker-wrapper">
      <div className="ticker">
        <span>📅 {time} | 📍 {location}</span>
      </div>
    </div>
  );
};

export default Ticker;
