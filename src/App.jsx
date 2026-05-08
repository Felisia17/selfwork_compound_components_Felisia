import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx";
import Form from "./components/Form.jsx";
import { useState } from "react";

function App() {
  const [nameList, setNameList] = useState(["Andrea", "Zena", "Luca", "Felisia", "Azzuraa"]);
  const [input, setInput] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setNameList([...nameList, input]);
    setInput("");
  };

  return (
    <>
      <Header>
  <h1>Compound Components</h1>
      </Header>

      <Main>
         <Form onSubmit={handleAdd}>
          <Form.Input value={input} onChange={(e) => setInput(e.target.value)}/>

          <Form.Button>Aggiungi</Form.Button>
        </Form>
        <Main.List>
          {nameList.map((name, index) => {
            return (
              <Main.List.Items key={index}>
                {name}
              </Main.List.Items>
            );
          })}
        </Main.List>
      </Main>
    </>
  );
}

export default App;