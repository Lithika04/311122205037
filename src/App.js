import React, { useState } from "react";

function App() {
  const [longUrl, setLongUrl] = useState("");
  const [urls, setUrls] = useState([]);

  
  const shortenUrl = () => {
    if (!longUrl) return alert("Please enter a URL");

    
    try {
      new URL(longUrl);
    } catch (e) {
      alert("Invalid URL format");
      return;
    }

    
    const shortcode = Math.random().toString(36).substring(6, 10);
    const shortUrl = `http://localhost:3000/${shortcode}`;

    const record = {
      longUrl,
      shortUrl,
      createdAt: new Date().toLocaleString(),
    };

    setUrls([...urls, record]);
    setLongUrl("");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", fontFamily: "Arial" }}>
      <h2>🔗 Simple React URL Shortener</h2>

      <input
        type="text"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        placeholder="Enter a long URL"
        style={{ width: "70%", padding: "8px" }}
      />
      <button
        onClick={shortenUrl}
        style={{
          marginLeft: "10px",
          padding: "8px 12px",
          background: "#1976d2",
          color: "white",
          border: "none",
          borderRadius: "4px",
        }}
      >
        Shorten
      </button>

      <ul style={{ marginTop: "20px" }}>
        {urls.map((url, idx) => (
          <li key={idx}>
            <b>Short:</b>{" "}
            <a href={url.longUrl} target="_blank" rel="noreferrer">
              {url.shortUrl}
            </a>{" "}
            <br />
            <b>Original:</b> {url.longUrl} <br />
            <small>Created at: {url.createdAt}</small>
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
