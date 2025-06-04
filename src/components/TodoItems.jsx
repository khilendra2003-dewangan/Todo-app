import { useContext } from "react";
import { TodoItemsContext } from "../store/todoItemSTore";
import ToDoitem from "./ToDoitem";
const TodoItems = ({ }) => {
  
  const { todooItems, handleOnDeleteItems } = useContext(TodoItemsContext);
  
  // console.log(todoItemContext);
  return (
    <>
      <div className="items-container">
        {todooItems.map((item) => (
          <ToDoitem
            key={item.name}
            todoName={item.name}
            todoDate={item.date}
           handleOnDeleteItems={handleOnDeleteItems}></ToDoitem>
        ))}
      </div>
    </>
  );
}; 
export default TodoItems;