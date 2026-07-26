import { createContext, useState } from "react";

export const BusContext = createContext();

export const BusProvider = ({ children }) => {
  const [tripStarted, setTripStarted] = useState(false);

  return (
    <BusContext.Provider value={{ tripStarted, setTripStarted }}>
      {children}
    </BusContext.Provider>
  );
};
