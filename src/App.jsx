
import "./App.css";
import AddTodo from "./components/Add";
import AppName from "./components/AppName";
import TodoItems from "./components/TodoItems";
import ErrorMessage from "./components/ErrorMessage";
import TodoitemContextProvider, { TodoItemsContext } from "./store/todoItemSTore";


function App() {

  
  return (
 <TodoitemContextProvider>
 <center className="todo-container">
        <AppName></AppName>

        <AddTodo></AddTodo>
        <ErrorMessage></ErrorMessage>

        <TodoItems></TodoItems>
      </center>
   
   </TodoitemContextProvider>
  );
}

export default App;
