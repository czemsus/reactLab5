interface Student {
  imie: string;
  nazwisko: string;
  rocznik: number;
}

export default function Studenci() {
  const Students: Student[] = [
    { imie: "Andrzej", nazwisko: "Kowalski", rocznik: 2025 },
    { imie: "Kamil", nazwisko: "Stoch", rocznik: 2022 },
    { imie: "Tymon", nazwisko: "Sowa", rocznik: 2026 },
  ];
  return (
    <>
      <table>
        <tr>
          <th>L.p</th>
          <th>Imię</th>
          <th>Nazwisko</th>
          <th>Rocznik</th>
        </tr>
        {Students.map((student, idx) => (
          <tr key={idx}>
            <td>{idx + 1}</td>
            <td>{student.imie}</td>
            <td>{student.nazwisko}</td>
            <td>{student.rocznik}</td>
          </tr>
        ))}
      </table>
    </>
  );
}
