import React from "react";
import "./Modal.css"; 

const sizes = [
  { size: "XS", chest: "24-26 in", waist: "22-24 in", age: "3-4 yrs" },
  { size: "S", chest: "26-28 in", waist: "24-26 in", age: "5-6 yrs" },
  { size: "M", chest: "28-30 in", waist: "26-28 in", age: "7-8 yrs" },
  { size: "L", chest: "30-32 in", waist: "28-30 in", age: "9-10 yrs" },
  { size: "XL", chest: "32-34 in", waist: "30-32 in", age: "11-12 yrs" },
];

const SizeGuideModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="size-modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Size Guide</h2>
        <p>Find the perfect fit for your student with our size guide.</p>

        <table className="size-table">
          <thead>
            <tr>
              <th>Size</th>
              <th>Chest</th>
              <th>Waist</th>
              <th>Age</th>
            </tr>
          </thead>
          <tbody>
            {sizes.map((s, index) => (
              <tr key={index}>
                <td>{s.size}</td>
                <td>{s.chest}</td>
                <td>{s.waist}</td>
                <td>{s.age}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button className="modal-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default SizeGuideModal;
