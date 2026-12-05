type Produkt = {
  name: string;
};

export default function Produkt({ name }: Produkt): React.JSX.Element {
  return <h1>{name}</h1>;
}
