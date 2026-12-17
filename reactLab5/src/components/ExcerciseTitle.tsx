interface ExcerciseTitleProps {
  excerciseNumber: number;
}

export default function ExcerciseTitle({
  excerciseNumber,
}: ExcerciseTitleProps) {
  return <h1>Zadanie {excerciseNumber}</h1>;
}
