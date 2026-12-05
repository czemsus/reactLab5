import { useState } from "react";

export default function Haslo() {
  const [pass, setPass] = useState<string>("");
  const [repeatPass, setRepeatPass] = useState<string>("");
  const areEmpty: boolean = !pass && !repeatPass;
  const areTheSame: boolean = pass == repeatPass;

  return (
    <>
      <label>
        Hasło
        <input type="text" onChange={(e) => setPass(e.target.value)} />
      </label>
      <label>
        Powtórz hasło
        <input type="text" onChange={(e) => setRepeatPass(e.target.value)} />
      </label>
      <div>
        {areEmpty && <p>Wpisz Hasła</p>}
        {!areTheSame && <p>Hasła się różnią</p>}
      </div>
    </>
  );
}
