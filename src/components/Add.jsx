import { useContext, useRef } from "react";
import { MdAddComment } from "react-icons/md";
import { TodoItemsContext } from "../store/todoItemSTore";



function AddTodo({}) {

  const { handleNewItem } = useContext(TodoItemsContext);
  

  const todoNameElement= useRef("");
  const dueDate= useRef("");


  const handleOnButtonClicked=(event)=>{
    event.preventDefault();
    const todoName=todoNameElement.current.value;
    const todoDueDate=dueDate.current.value;
 todoNameElement.current.value="";
 dueDate.current.value="";

    handleNewItem(todoName, todoDueDate);
  }
  return (
    <div className="container text-center">
      <form className="row ownrow" onSubmit={handleOnButtonClicked}>
        <div className="col-6">
          <input
            type="text"
            ref={todoNameElement}
            placeholder="enter todo here"
         
        
          />
        </div>

        <div className="col-4">
          <input
            type="date"
            ref={dueDate}
        
          />
        </div>
        <div className="col-2">
          <button
            type="submit"
            className="btn btn-success ownbutton"
          
          >
            <MdAddComment />
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddTodo;
