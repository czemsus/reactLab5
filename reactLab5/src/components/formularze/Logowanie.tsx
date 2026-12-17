import { useState } from "react";
import styles from "./Logowanie.module.css";

export default function Logowanie() {
  const [pass, setPass] = useState<string>("");
  const [repeatPass, setRepeatPass] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const areEmpty: boolean = !pass || !repeatPass;
  const areTheSame: boolean = pass == repeatPass;
  const message: string = !areTheSame
    ? "Hasła nie są zgodne"
    : "Zalogowano poprawnie";

  return (
    <form className={styles.form}>
      <label className={styles.field}>
        Nazwa użytkownika
        <input type="text" onChange={(e) => setUsername(e.target.value)} />
      </label>

      <label className={styles.field}>
        Hasło
        <input
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />
      </label>

      <label className={styles.field}>
        Powtórz hasło
        <input
          type="password"
          value={repeatPass}
          onChange={(e) => setRepeatPass(e.target.value)}
        />
      </label>

      <button type="submit" disabled={areEmpty} onClick={() => alert(message)}>
        Zaloguj
      </button>
    </form>
  );
}
