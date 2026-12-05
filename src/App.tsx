import { useState } from "react";
import Koszyk from "./components/koszyk/Koszyk";
import ExcerciseTitle from "./components/ExcerciseTitle";
import NowyKoszyk from "./components/koszyk/NowyKoszyk";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <ExcerciseTitle excerciseNumber={1.1}></ExcerciseTitle>
      <Koszyk></Koszyk>
      <ExcerciseTitle excerciseNumber={1.2}></ExcerciseTitle>
      <NowyKoszyk></NowyKoszyk>
    </>
  );
}

export default App;
