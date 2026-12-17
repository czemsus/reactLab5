import { useEffect, useState } from "react";
import Przycisk from "./Przycisk";

function getCount(): number {
  const value = localStorage.getItem("Counter");
  const count = value === null ? 0 : Number(value);
  return Number.isNaN(count) ? 0 : count;
}

export default function Licznik(): React.JSX.Element {
  const [counter, setCounter] = useState<number>(getCount());

  useEffect(() => {
    localStorage.setItem("Counter", counter.toString());
  }, [counter]);

  return (
    <div>
      <div>
        <h3>Licznik : {counter}</h3>
      </div>
      <Przycisk action={() => setCounter(counter + 1)}></Przycisk>
    </div>
  );
}
