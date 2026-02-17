import { create } from "zustand";

interface WidgetState {
  values: Record<string, Record<string, string | number | boolean>>;
  setFieldValue: (
    widgetId: string,
    key: string,
    value: string | number | boolean,
  ) => void;
  getValues: (widgetId: string) => Record<string, string | number | boolean>;
  resetWidget: (widgetId: string) => void;
}

export const useWidgetStore = create<WidgetState>((set, get) => ({
  values: {},
  setFieldValue: (widgetId, key, value) => {
    set((state) => ({
      values: {
        ...state.values,
        [widgetId]: {
          ...(state.values[widgetId] || {}),
          [key]: value,
        },
      },
    }));
  },
  getValues: (widgetId) => {
    return get().values[widgetId] || {};
  },
  resetWidget: (widgetId) => {
    set((state) => {
      const newValues = { ...state.values };
      delete newValues[widgetId];
      return { values: newValues };
    });
  },
}));
