import React, { useState } from "react";
import widgetLibrary from "../data/widgetLibrary.json";

export default function AddWidgetModal({ categoryId, onClose, onAdd }) {
  const [mode, setMode] = useState("Library"); // Library or Custom
  const [activeTab, setActiveTab] = useState(Object.keys(widgetLibrary)[0]);
  const [selected, setSelected] = useState({});

  // Custom widget fields
  const [cName, setCName] = useState("");
  const [cText, setCText] = useState("");
  const [cType, setCType] = useState("text");

  const toggleSelect = (item) => {
    setSelected((s) => {
      const copy = { ...s };
      if (copy[item.id]) delete copy[item.id];
      else copy[item.id] = item;
      return copy;
    });
  };

  const confirm = () => {
    if (mode === "Library") {
      const chosen = Object.values(selected);
      if (chosen.length === 0) return alert("Please select at least one widget");
      chosen.forEach((w) =>
        onAdd({
          categoryId,
          name: w.name,
          text: w.text || "",
          type: w.type || "text"
        })
      );
    } else {
      if (!cName.trim()) return alert("Please enter a widget name");
      onAdd({
        categoryId,
        name: cName.trim(),
        text: cText.trim(),
        type: cType
      });
    }
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal large">
        <h3>Add Widget</h3>

        {/* Mode Switch */}
        <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <button
            className={mode === "Library" ? "tab active" : "tab"}
            onClick={() => setMode("Library")}
          >
            Library
          </button>
          <button
            className={mode === "Custom" ? "tab active" : "tab"}
            onClick={() => setMode("Custom")}
          >
            Custom
          </button>
        </div>

        {/* Library Mode */}
        {mode === "Library" && (
          <>
            <div className="tabs">
              {Object.keys(widgetLibrary).map((tab) => (
                <button
                  key={tab}
                  className={activeTab === tab ? "tab active" : "tab"}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="tab-content">
              {widgetLibrary[activeTab].map((w) => (
                <label key={w.id} className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={!!selected[w.id]}
                    onChange={() => toggleSelect(w)}
                  />
                  <div>
                    <strong>{w.name}</strong>
                    <div style={{ fontSize: 12, color: "#555" }}>
                      {w.text || w.type}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </>
        )}

        {/* Custom Mode */}
        {mode === "Custom" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <label>Widget Name</label>
            <input value={cName} onChange={(e) => setCName(e.target.value)} />

            <label>Widget Text</label>
            <textarea value={cText} onChange={(e) => setCText(e.target.value)} />

            <label>Widget Type</label>
            <select value={cType} onChange={(e) => setCType(e.target.value)}>
              <option value="text">Text</option>
              <option value="chart">Chart</option>
              <option value="pie">Pie</option>
            </select>
          </div>
        )}

        {/* Actions */}
        <div className="modal-actions" style={{ marginTop: 12 }}>
          <button onClick={onClose} className="btn outline">
            Cancel
          </button>
          <button onClick={confirm} className="btn primary">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
