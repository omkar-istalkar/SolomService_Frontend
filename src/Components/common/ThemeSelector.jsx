import React, { useState, useRef, useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";
import { Palette, Check, Sparkles } from "lucide-react";

export default function ThemeSelector({ compact = false }) {
  const { theme, setTheme, themes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeThemeObj = themes.find((t) => t.id === theme) || themes[0];

  return (
    <div className="theme-selector-container" ref={dropdownRef}>
      <button
        type="button"
        className={`theme-selector-trigger ${compact ? "compact" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        title="Change App Theme"
      >
        <span
          className="theme-dot-swatch"
          style={{ backgroundColor: activeThemeObj.color }}
        />
        <Palette size={16} className="palette-icon" />
        {!compact && <span className="theme-name-text">{activeThemeObj.name.split(" ")[0]}</span>}
      </button>

      {isOpen && (
        <div className="theme-dropdown-menu glass-panel animate-scale-in">
          <div className="theme-menu-header">
            <Sparkles size={14} className="sparkle-gold" />
            <span>Select Color Theme</span>
          </div>

          <div className="theme-menu-list">
            {themes.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`theme-menu-item ${theme === t.id ? "active" : ""}`}
                onClick={() => {
                  setTheme(t.id);
                  setIsOpen(false);
                }}
              >
                <span
                  className="swatch-circle"
                  style={{ backgroundColor: t.color }}
                />
                <span className="theme-item-name">{t.name}</span>
                {theme === t.id && <Check size={14} className="check-icon" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
