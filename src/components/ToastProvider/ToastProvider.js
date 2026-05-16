import React from "react";

export const ToastContext = React.createContext();



function ToastProvider({ children }) {

  const [toasts, setToasts] = React.useState([]);

  const addToast = React.useCallback((message, variant) => {
    setToasts((prev) => [
      ...prev,
      { message, variant, id: crypto.randomUUID() },
    ]);
  }, []);

  const deleteToast = React.useCallback((id) => {
    setToasts((old) => old.filter((t) => t.id !== id));
  }, []);

  const clearToasts = React.useCallback(() => {
    setToasts([]);
  }, []);

  return (
    <ToastContext.Provider
      value={{ toasts, addToast, deleteToast, clearToasts }}
    >
      {children}
    </ToastContext.Provider>
  );
}

export default ToastProvider;
