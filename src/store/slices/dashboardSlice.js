import { createSlice } from "@reduxjs/toolkit";
import initialData from "../../data/initialData.json";
import { v4 as uuidv4 } from "uuid";

const LOCAL_KEY = "dashboard_state_v1";

// load from localStorage or fallback to initialData
const persisted = (() => {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return initialData;
})();

const slice = createSlice({
  name: "dashboard",
  initialState: persisted,
  reducers: {
    addWidget(state, action) {
      // payload: { categoryId, name, text, type }
      const { categoryId, name, text, type } = action.payload;
      const category = state.categories.find((c) => c.id === categoryId);
      if (category) {
        category.widgets.push({
          id: uuidv4(),
          name,
          text: text || "",
          ...(type ? { type } : {}) // ✅ preserve type if provided
        });
      }
    },
    removeWidget(state, action) {
      // payload: { categoryId, widgetId }
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find((c) => c.id === categoryId);
      if (category) {
        category.widgets = category.widgets.filter((w) => w.id !== widgetId);
      }
    },
    removeWidgetFromAll(state, action) {
      // payload: { widgetId }
      const { widgetId } = action.payload;
      state.categories.forEach((c) => {
        c.widgets = c.widgets.filter((w) => w.id !== widgetId);
      });
    },
    toggleWidgetInCategory(state, action) {
      // payload: { categoryId, widgetId, enabled }
      const { categoryId, widgetId, enabled } = action.payload;
      const category = state.categories.find((c) => c.id === categoryId);
      if (!category) return;
      if (!enabled) {
        category.widgets = category.widgets.filter((w) => w.id !== widgetId);
      }
      // enabling would require full widget data — skip
    },
    addCategory(state, action) {
      // payload: { name }
      const { name } = action.payload;
      state.categories.push({
        id: uuidv4(),
        name,
        widgets: []
      });
    },
    resetToInitial() {
      return initialData;
    },
    importState(state, action) {
      return action.payload;
    }
  }
});

export const {
  addWidget,
  removeWidget,
  removeWidgetFromAll,
  toggleWidgetInCategory,
  addCategory,
  resetToInitial,
  importState
} = slice.actions;

export default slice.reducer;
