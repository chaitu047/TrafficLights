import { useEffect, useState } from "react";

export default function TrafficLights() {
  const lights = ["red", "yellow", "green"];
  const [activeColor, setActiveColor] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveColor((prev) => {
        if (prev == 2) {
          return 0;
        }
        return prev + 1;
      });
    }, 1000 * 60);

    return () => {
      clearInterval(timer);
    };
  });

  return (
    <div
      style={{
        width: "4rem",
        height: "4rem",
        backgroundColor: `${lights[activeColor]}`,
        border: "1px solid black",
        borderRadius: "2rem",
      }}
    ></div>
  );
}
