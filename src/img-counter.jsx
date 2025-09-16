import { useState } from "react";

export default function ImageSlider() {
  // কিছু sample image URL
  const images = [
    "https://picsum.photos/id/1018/400/250",
    "https://picsum.photos/id/1025/400/250",
    "https://picsum.photos/id/1033/400/250"
  ];

  // state: কোন image এখন active আছে
  const [index, setIndex] = useState(0);

  // Next button function
  const handleNext = () => {
    const newIndex = (index + 1) % images.length; // শেষ হলে আবার প্রথমে যাবে
    setIndex(newIndex);
  };

  // Previous button function
  const handlePrev = () => {
    const newIndex = (index - 1 + images.length) % images.length; // প্রথম হলে শেষে যাবে
    setIndex(newIndex);
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <img
        src={images[index]}
        alt="slider"
        style={{ borderRadius: "10px", border: "2px solid #555" }}
      />
      <div style={{ marginTop: "10px" }}>
        <button onClick={handlePrev}>Previous</button>
        <button onClick={handleNext} style={{ marginLeft: "10px" }}>
          Next
        </button>
      </div>
    </div>
  );
}
