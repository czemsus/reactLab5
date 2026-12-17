import { useEffect, useState } from "react";

export default function LicznikEfekt() {
  const [counter, setCounter] = useState<number>(0);

  useEffect(() => {
    if (counter >= 1) {
      console.log(`Licznik zwiększył się do ${counter}`);
    }
  }, [counter]);

  useEffect(() => {
    console.log("Hello world");
  }, []);

  return (
    <div>
      <div>
        <h3>Licznik : {counter}</h3>
      </div>
      <button
        onClick={() => {
          setCounter(counter + 1);
        }}
      >
        Dodaj
      </button>
    </div>
  );
}
