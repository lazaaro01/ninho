import { useEffect, useState } from "react";
import { createInitialFamily, loadFamily, saveFamily } from "../infrastructure/familyStorage";

export function usePersistentFamily() {
  const [initial] = useState(() => {
    try {
      return loadFamily(window.localStorage);
    } catch {
      return {
        state: createInitialFamily(),
        error: "O armazenamento local está bloqueado. Os registros ficarão apenas nesta sessão.",
        writable: false,
      };
    }
  });
  const [children, setChildren] = useState(initial.state.children);
  const [active, setActive] = useState(initial.state.active);
  const [name, setName] = useState(initial.state.name);
  const [notifications, setNotifications] = useState(initial.state.notifications);
  const [storageError, setStorageError] = useState(initial.error);

  useEffect(() => {
    if (!initial.writable) return;
    try {
      setStorageError(saveFamily(window.localStorage, { children, active, name, notifications }));
    } catch {
      setStorageError(
        "O armazenamento local está bloqueado. As alterações atuais estão apenas nesta sessão.",
      );
    }
  }, [children, active, name, notifications, initial.writable]);

  return {
    children,
    setChildren,
    active,
    setActive,
    name,
    setName,
    notifications,
    setNotifications,
    storageError,
  };
}
