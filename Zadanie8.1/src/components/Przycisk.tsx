type Przycisk = {
  action: () => void;
};

export default function Przycisk({ action }: Przycisk): React.JSX.Element {
  return <button onClick={action}>Zwiększ liczbę</button>;
}
