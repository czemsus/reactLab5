import { useEffect, useState } from "react";

export default function Tytul() {
  const [title, setTitle] = useState<string>("");

  useEffect(() => {
    document.title = title;
  }, [title]);
  return (
    <>
      <label>
        Podaj tytuł dokumentu
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>
    </>
  );
}
