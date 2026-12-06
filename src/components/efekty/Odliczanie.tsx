import { useEffect, useState } from "react";

export default function Odliczanie() {
  const [licznik, setLicznik] = useState<number>(15);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!isRunning) return;
    const id: number = setInterval(() => {
      setLicznik((prev) => {
        if (prev <= 0.1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 0.1;
      });
    }, 100);
    return () => clearInterval(id);
  }, [isRunning]);
  return (
    <>
      <div>{licznik.toFixed(1)}</div>
      <button
        disabled={licznik == 0}
        onClick={() => setIsRunning((prev) => !prev)}
      >
        {isRunning ? "STOP" : licznik > 0 ? "START" : "ODLICZANIE ZAKOŃCZONE"}
      </button>
    </>
  );
}
