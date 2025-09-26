import React, { useState } from "react";
import { useDispatch } from "react-redux";
import WidgetCard from "./WidgetCard";
import AddWidgetModal from "./AddWidgetModal";
import { removeWidget, addWidget } from "../store/slices/dashboardSlice";

export default function Category({ category }) {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);

  const handleRemoveWidget = (widgetId) => {
    dispatch(removeWidget({ categoryId: category.id, widgetId }));
  };

  const handleAddWidget = (widgetData) => {
    dispatch(addWidget(widgetData));
  };

  return (
    <div className="category">
      <div className="category-head">
        <h2>{category.name}</h2>
        <button className="btn small" onClick={() => setShowModal(true)}>
          + Add Widget
        </button>
      </div>

      <div className="widgets-grid">
        {category.widgets.map((w) => (
          <WidgetCard
            key={w.id}
            widget={w}
            onRemove={() => handleRemoveWidget(w.id)}
          />
        ))}
      </div>

      {showModal && (
        <AddWidgetModal
          categoryId={category.id}
          onClose={() => setShowModal(false)}
          onAdd={handleAddWidget}
        />
      )}
    </div>
  );
}
