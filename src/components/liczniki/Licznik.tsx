import { useState } from "react";

export default function Licznik(): React.JSX.Element {
  const [counter, setCounter] = useState<number>(0);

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
        Update counter
      </button>
    </div>
  );
}
