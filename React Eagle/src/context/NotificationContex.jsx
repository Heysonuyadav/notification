import { createContext, useContext, useEffect, useState } from "react";
import { socket } from "../socket";

const NotificationContext = createContext();

export const NotificationProvider = ({ children,userId }) => {
  const [notifications, setNotifications] = useState([]);

  // const userId = "123";

  useEffect(() => {
    if(!socket.connected){

      socket.connect();
    }
    socket.emit("joinRoom", userId);

    const handleNotification = (data) => {
      setNotifications((prev) => [data, ...prev]);
       console.log("Notification received:", data);
    };

    socket.on("receiveNotification", handleNotification);

    return () => {
      socket.off("receiveNotification", handleNotification);
    };
  }, [userId]);



  return (
    <NotificationContext.Provider value={{ notifications, setNotifications }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotifications must be used inside NotificationProvider"
    );
  }
  return context;
};
