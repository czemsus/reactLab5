import { useState } from "react";

export default function Formularz() {
  const [pass, setPass] = useState<string>("");
  return (
    <>
      <input onChange={(e) => setPass(e.target.value)}></input>
      <div>{pass}</div>
    </>
  );
}
