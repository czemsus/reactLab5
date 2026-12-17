import Produkt from "./Produkt";

export default function NowyKoszyk(): React.JSX.Element {
  const products: string[] = ["Jajka", "Mleko", "Czekolada", "Chleb", "Ser"];
  return (
    <ul>
      {products.map((product) => (
        <li>
          <Produkt name={product}></Produkt>
        </li>
      ))}
    </ul>
  );
}
