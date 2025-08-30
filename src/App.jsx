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
      {/* Dark Mode Toggle */}
      <div className="toggle-container" onClick={() => setDarkMode(!darkMode)}>
        <div className="toggle-knob"></div>
      </div>

      {/* Scanner UI */}
      <div className="scanner-box">
        <h1>Antivirus Scanner</h1>

        {/* Hidden file input + Styled Upload button */}
        <input
          type="file"
          id="fileUpload"
          style={{ display: "none" }}
          onChange={(e) => setFile(e.target.files[0])}
        />
        <label htmlFor="fileUpload" className="modern-btn">
          Upload File
        </label>

        {/* Show selected file name */}
        {file && <p className="file-name">Selected: {file.name}</p>}

        {/* Scan button */}
        <button className="modern-btn" onClick={handleScan}>
          Scan File
        </button>

        <p>{result}</p>
      </div>
    </div>
  );
}
