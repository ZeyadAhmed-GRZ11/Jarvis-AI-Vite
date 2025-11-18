import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../system/jarvis.js";

function Settings() {
  const [username, setUsername] = useState("");
  const [cooldown, setCooldown] = useState(15000);
  const [darkMode, setDarkMode] = useState(false);

  // تحميل الإعدادات من localStorage عند فتح الصفحة
  useEffect(() => {
    const savedUsername = localStorage.getItem("jarvis_username");
    const savedCooldown = localStorage.getItem("jarvis_cooldown");
    const savedDarkMode = localStorage.getItem("jarvis_darkmode");

    if (savedUsername) setUsername(savedUsername);
    if (savedCooldown) setCooldown(Number(savedCooldown));
    if (savedDarkMode) setDarkMode(savedDarkMode === "true");
  }, []);

  // حفظ الإعدادات في localStorage
  const handleSave = () => {
    localStorage.setItem("jarvis_username", username);
    localStorage.setItem("jarvis_cooldown", cooldown.toString());
    localStorage.setItem("jarvis_darkmode", darkMode.toString());

    alert("✅ Settings saved successfully!");
  };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  return (
    <div className={`  ${darkMode ? "bg-dark text-light" : ""}`}>
      <h2 className="mb-4">⚙️ JARVIS Settings</h2>

      {/* Username */}
      <div className="mb-3">
        <label htmlFor="username" className="form-label">
          Username
        </label>
        <input
          type="text"
          className="form-control"
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Cooldown Time</label>
        <div className="d-flex gap-2 flex-wrap">
          {[0, 3000, 15000, 30000, 60000, 120000, 300000].map((time) => (
            <button
              key={time}
              className={`btn btn-outline-primary ${
                cooldown === time ? "active" : ""
              }`}
              onClick={() => setCooldown(time)}
            >
              {time === 0
                ? "No cooldown"
                : time / 1000 >= 60
                ? `${time / 60000} min`
                : `${time / 1000} sec`}
            </button>
          ))}
        </div>
      </div>

      {/* Dark Mode Toggle */}
      <div className="form-check form-switch mb-4">
        <input
          className="form-check-input"
          type="checkbox"
          id="darkModeSwitch"
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
        />
        <label className="form-check-label" htmlFor="darkModeSwitch">
          Enable Dark Mode
        </label>
      </div>

      {/* Save Button */}
      <button className="btn btn-success" onClick={handleSave}>
        Save Settings
      </button>
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
    </div>
  );
}

export default Settings;
