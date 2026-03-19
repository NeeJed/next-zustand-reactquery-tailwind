import { create } from "zustand";

interface IFeedbackStoreState {
  name: string;
  email: string;
  message: string;
  errors: { name?: string; email?: string; message?: string };
  setField: (
    field: keyof Omit<
      IFeedbackStoreState,
      "errors" | "setField" | "validate" | "reset"
    >,
    value: string,
  ) => void;
  validate: () => boolean;
  reset: () => void;
}

export const useFeedbackStore = create<IFeedbackStoreState>((set, get) => ({
  name: "",
  email: "",
  message: "",
  errors: {},
  setField: (field, value) =>
    set((state) => ({
      ...state,
      [field]: value,
      errors: { ...state.errors, [field]: undefined },
    })),
  validate: () => {
    const { name, email, message } = get();
    const errors: IFeedbackStoreState["errors"] = {};
    if (!name.trim()) errors.name = "Имя обязательно";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email))
      errors.name = "Введите корректный email";
    if (!message.trim()) errors.name = "Сообщение обязательно";
    set({ errors });
    return Object.keys(errors).length === 0;
  },
  reset: () => set({ name: "", email: "", message: "", errors: {} }),
}));
