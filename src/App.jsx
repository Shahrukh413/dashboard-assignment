import React, { useEffect, useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addWidget,
  removeWidget,
  addCategory,
  resetToInitial
} from "./store/slices/dashboardSlice";
import Category from "./components/Category";
import AddWidgetModal from "./components/AddWidgetModal";
import SearchBar from "./components/SearchBar";

const LOCAL_KEY = "dashboard_state_v1";

export default function App() {
  const dashboard = useSelector((s) => s.dashboard);
  const dispatch = useDispatch();

  const [searchQuery, setSearchQuery] = useState("");
  const [modal, setModal] = useState({ open: false, categoryId: null });

  // persist to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(dashboard));
    } catch (e) {
      console.error("persist error", e);
    }
  }, [dashboard]);

  const allWidgets = useMemo(() => {
    return dashboard.categories.flatMap((c) =>
      c.widgets.map((w) => ({ ...w, categoryId: c.id, categoryName: c.name }))
    );
  }, [dashboard]);

  const filteredWidgets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allWidgets;
    return allWidgets.filter(
      (w) =>
        w.name.toLowerCase().includes(q) || w.text.toLowerCase().includes(q)
    );
  }, [searchQuery, allWidgets]);

  return (
    <div className="app">
      <header className="header">
        <h1>Dynamic Dashboard (React + Redux)</h1>
        <div className="header-controls">
          <button
            onClick={() =>
              dispatch(addCategory({ name: `New Category ${Date.now()}` }))
            }
            className="btn"
          >
            + Add Category
          </button>
          <button onClick={() => dispatch(resetToInitial())} className="btn outline">
            Reset
          </button>
        </div>
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          count={filteredWidgets.length}
        />
      </header>

      <main className="container">
        {searchQuery ? (
          <section className="search-results">
            <h2>Search results ({filteredWidgets.length})</h2>
            <div className="grid">
              {filteredWidgets.map((w) => (
                <div key={w.id} className="card">
                  <div className="card-head">
                    <strong>{w.name}</strong>
                    <small>{w.categoryName}</small>
                  </div>
                  <p>{w.text}</p>
                </div>
              ))}
              {filteredWidgets.length === 0 && <p>No widgets matched.</p>}
            </div>
          </section>
        ) : (
          dashboard.categories.map((cat) => (
            <Category
              key={cat.id}
              category={cat}
              onAddWidget={() => setModal({ open: true, categoryId: cat.id })}
              onRemoveWidget={(widgetId) =>
                dispatch(removeWidget({ categoryId: cat.id, widgetId }))
              }
            />
          ))
        )}
      </main>

      {modal.open && (
        <AddWidgetModal
          categoryId={modal.categoryId}
          onClose={() => setModal({ open: false, categoryId: null })}
          onAdd={(payload) => {
            dispatch(addWidget(payload));
            setModal({ open: false, categoryId: null });
          }}
        />
      )}

      <footer className="footer">
        <small>Made for Frontend Trainee Assignment — dynamic dashboard</small>
      </footer>
    </div>
  );
}
