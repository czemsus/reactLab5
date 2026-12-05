interface ExcerciseTitleProps {
  excerciseNumber: number;
}

export default function ExcerciseTitle({
  excerciseNumber,
}: ExcerciseTitleProps): React.JSX.Element {
  return <h1>Zadanie {excerciseNumber}</h1>;
}
