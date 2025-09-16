import { useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  const themeStyle = {
    backgroundColor: dark ? "black" : "white",
    color: dark ? "white" : "black",
    padding: "20px",
    textAlign: "center"
    
  };

  return (
    <body style={themeStyle}>
      
      <button onClick={() => setDark(!dark)}>{dark ? "Dark Mode 🌙" : "Light Mode ☀️"}</button>
    </body>
  );
}


