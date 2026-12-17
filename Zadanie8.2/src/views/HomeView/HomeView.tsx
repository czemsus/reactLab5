import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <h1>Witamy na stronie z artykułami</h1>
      <Link to="/blog">Przejdź do bloga</Link>
    </>
  );
}
