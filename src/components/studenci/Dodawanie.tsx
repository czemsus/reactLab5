import { useState } from "react";
import styles from "./Dodawanie.module.css";

interface Student {
  imie: string;
  nazwisko: string;
  rocznik: number;
}

interface DodawanieProp {
  action: (newStudent: Student) => void;
}

export default function Dodawanie({ action }: DodawanieProp) {
  const [name, setName] = useState<string>("");
  const [surname, setSurname] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const areEmpty: boolean = !name || !surname || !year;
  const isNumeric = year.trim() !== "" && !Number.isNaN(Number(year));

  const clearData = () => {
    setName("");
    setSurname("");
    setYear("");
  };

  return (
    <>
      <form className={styles.form}>
        <label className={styles.field}>
          Imię studenta
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label className={styles.field}>
          Nazwisko studenta
          <input
            type="text"
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
          />
        </label>

        <label className={styles.field}>
          Rocznik
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />
        </label>

        <button
          type="button"
          disabled={areEmpty || !isNumeric}
          onClick={() => {
            action({ imie: name, nazwisko: surname, rocznik: Number(year) });
            clearData();
          }}
        >
          Dodaj
        </button>
      </form>
    </>
  );
}
