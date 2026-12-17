export default function Ternary() {
  const a: boolean = true;
  const b: boolean = true;
  return (
    <>
      {a ? (
        <div>Stwierdzenie a jest prawdziwe</div>
      ) : (
        <div>stwierdzenie a jest fałszywe</div>
      )}
      {b ? (
        <div>Stwierdzenie b jest prawdziwe</div>
      ) : (
        <div>stwierdzenie b jest fałszywe</div>
      )}
    </>
  );
}
