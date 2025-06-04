import { useContext } from "react";
import { TodoItemsContext } from "../store/todoItemSTore";

const ErrorMessage=()=>{
      const { todooItems } = useContext(TodoItemsContext);
      
    return  todooItems.length===0 && <p>welcome to khilendra vlog</p>
    
}
export default ErrorMessage;
