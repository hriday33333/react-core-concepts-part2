import { useState } from "react";

export default function Gallery() {
  const [img, setImg] = useState("https://picsum.photos/id/1018/400/250");

  const thumbnails = [
    "https://picsum.photos/id/1018/100/60",
    "https://picsum.photos/id/1025/100/60",
    "https://picsum.photos/id/1033/100/60"
  ];

  return (
    <div style={{ textAlign: "center" }}>
      <img src={img} alt="main" style={{ border: "2px solid #444", borderRadius: "10px" }} />
      <div style={{ marginTop: "10px" }}>
        {thumbnails.map((thumb, i) => (
          <img
            key={i}
            src={thumb}
            alt="thumb"
            style={{ margin: "5px", cursor: "pointer" }}
            onClick={() => setImg(thumb.replace("/100/60", "/400/250"))}
          />
        ))}
      </div>
    </div>
  );
}

 
