import Produkt from "./Produkt";

export default function Koszyk(): React.JSX.Element {
  return (
    <ul>
      <li>
        <Produkt name="Jajka"></Produkt>
      </li>
      <li>
        <Produkt name="Mleko"></Produkt>
      </li>
      <li>
        <Produkt name="Czekolada"></Produkt>
      </li>
      <li>
        <Produkt name="Chleb"></Produkt>
      </li>
      <li>
        <Produkt name="Ser"></Produkt>
      </li>
    </ul>
  );
}
