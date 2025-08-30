import { useState, useEffect } from "react";
import "./index.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  const handleScan = () => {
    if (!file) {
      setResult("Please upload a file first.");
      return;
    }
    setResult("Scanning...");
    setTimeout(() => {
      setResult("File is Safe! (Mock Scan)");
    }, 2000);
  };

  return (
    <div className="app-container">
      
      <div className="toggle-container" onClick={() => setDarkMode(!darkMode)}>
        <div className="toggle-knob"></div>
      </div>

      
      <div className="scanner-box">
        <h1>Antivirus Scanner</h1>

 
        <input
          type="file"
          id="fileUpload"
          style={{ display: "none" }}
          onChange={(e) => setFile(e.target.files[0])}
        />
        <label htmlFor="fileUpload" className="modern-btn">
          Upload File
        </label>

        
        {file && <p className="file-name">Selected: {file.name}</p>}

        
        <button className="modern-btn" onClick={handleScan}>
          Scan File
        </button>

        <p>{result}</p>
      </div>
    </div>
  );
}
