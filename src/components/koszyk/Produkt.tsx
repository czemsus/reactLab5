interface ProduktProps {
  name: string;
}

export default function Produkt({ name }: ProduktProps): React.JSX.Element {
  return <h1>{name}</h1>;
}
