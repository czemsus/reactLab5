import Koszyk from "./components/koszyk/Koszyk";
import ExcerciseTitle from "./components/ExcerciseTitle";
import NowyKoszyk from "./components/koszyk/NowyKoszyk";
import Licznik from "./components/liczniki/Licznik";
import NowyLicznik from "./components/liczniki/NowyLicznik";
import Formularz from "./components/formularze/Formularz";
import Haslo from "./components/formularze/Haslo";
import Logowanie from "./components/formularze/Logowanie";
import Ternary from "./components/inne/Ternary";
import Aktualizacja from "./components/inne/Aktualizacja";
import Studenci from "./components/studenci/Studenci";
import StudentManager from "./components/studenci/StudentManager";
import LicznikEfekt from "./components/efekty/LicznikEfekt";
import Tytul from "./components/efekty/Tytul";
import Odliczanie from "./components/efekty/Odliczanie";
import Komentarz from "./components/produkty/Komentarz";
import Komentarze from "./components/produkty/Komentarze";

function App() {
  return (
    <>
      <ExcerciseTitle excerciseNumber={1.1}></ExcerciseTitle>
      <Koszyk></Koszyk>
      <ExcerciseTitle excerciseNumber={1.2}></ExcerciseTitle>
      <NowyKoszyk></NowyKoszyk>
      <ExcerciseTitle excerciseNumber={2.1}></ExcerciseTitle>
      <Licznik></Licznik>
      <ExcerciseTitle excerciseNumber={2.2}></ExcerciseTitle>
      <NowyLicznik></NowyLicznik>
      <ExcerciseTitle excerciseNumber={3.1}></ExcerciseTitle>
      <Formularz></Formularz>
      <ExcerciseTitle excerciseNumber={3.2}></ExcerciseTitle>
      <Haslo></Haslo>
      <ExcerciseTitle excerciseNumber={3.3}></ExcerciseTitle>
      <Logowanie></Logowanie>
      <ExcerciseTitle excerciseNumber={4.1}></ExcerciseTitle>
      <Ternary></Ternary>
      <ExcerciseTitle excerciseNumber={4.2}></ExcerciseTitle>
      <Aktualizacja></Aktualizacja>
      <ExcerciseTitle excerciseNumber={5.1}></ExcerciseTitle>
      <Studenci></Studenci>
      <ExcerciseTitle excerciseNumber={5.2}></ExcerciseTitle>
      <StudentManager></StudentManager>
      <ExcerciseTitle excerciseNumber={6.1}></ExcerciseTitle>
      <LicznikEfekt></LicznikEfekt>
      <ExcerciseTitle excerciseNumber={6.2}></ExcerciseTitle>
      <Tytul></Tytul>
      <ExcerciseTitle excerciseNumber={6.3}></ExcerciseTitle>
      <Odliczanie></Odliczanie>
      <ExcerciseTitle excerciseNumber={7.1}></ExcerciseTitle>
      <Komentarz
        comment={{
          id: 1,
          body: "This is some awesome thinking!",
          postId: 242,
          likes: 3,
          user: { id: 105, username: "emmac", fullName: "Emma Wilson" },
        }}
      ></Komentarz>
      <ExcerciseTitle excerciseNumber={7.2}></ExcerciseTitle>
      <Komentarze></Komentarze>
    </>
  );
}

export default App;
