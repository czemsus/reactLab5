import { useState } from "react";
import Przycisk from "./Przycisk";

export default function NowyLicznik(): React.JSX.Element {
  const [counter, setCounter] = useState<number>(0);

  return (
    <div>
      <div>
        <h3>Licznik : {counter}</h3>
      </div>
      <Przycisk action={() => setCounter(counter + 1)}></Przycisk>
    </div>
  );
}
