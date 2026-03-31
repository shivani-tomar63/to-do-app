import { useState } from "react";
import "./App.css";
import Inputcontainer from "./Componetes/Inputcontainer";
import Todocontainer from "./Componetes/Todocontainer";
function App() {
  const [inputVal, setInputVal] = useState("");
  const [todos, setTodos] = useState([]);
  function WriteTodo(e) {
    setInputVal(e.target.value);
  }
  function addTodo() {
    if (inputVal != "") {
      //if not pre then we will lose the previouse data
      setTodos((prevTodos) => [...prevTodos, inputVal]);
      // now task is completed so again initialise agin with null
      setInputVal("");
    }
  }
  function delTodo(todoIndex) {
    setTodos((prevTodos) =>
      prevTodos.filter((prevTodos, prevTodosIndex) => {
        return prevTodosIndex != todoIndex;
      })
    );
  }
  return (
    <>
      <main>
        <h1> TO DO List</h1>
        <Inputcontainer
          inputVal={inputVal}
          WriteTodo={WriteTodo}
          addTodo={addTodo}
        />
        <Todocontainer todos={todos} delTodo={delTodo} />
      </main>
    </>
  );
}
export default App;
