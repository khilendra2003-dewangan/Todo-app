import { createContext, useReducer } from "react";

export const TodoItemsContext = createContext([]);

const todoItemsReducer = (currentTodoItem, action) => {
  let newTodoITems = currentTodoItem;
  if (action.type === "NEW_ITEM") {
    newTodoITems = [
      ...currentTodoItem,
      {
        name: action.payload.todoname,
        date: action.payload.tododate,
      },
    ];
  } else if (action.type === "DELETE_ITEM") {
    newTodoITems = currentTodoItem.filter(
      (item) => (
        item.name,
        item.date !== (action.payload.itemName, action.payload.itemdate)
      )
    );

    return newTodoITems;
  }
  return newTodoITems;
};

const TodoitemContextProvider=({children})=>{

     const [todooItems, dispatchtodo] = useReducer(todoItemsReducer, []);
    
      const handleNewItem = (todoname, tododate) => {
        const newItemAction = {
          type:"NEW_ITEM",
          payload: {
            todoname,
            tododate,
          },
        };
    dispatchtodo(newItemAction);
        
      };
    
      const handleOnDeleteItems = (itemName, itemdate) => {
    
    
         const deleteItemAction = {
           type: "DELETE_ITEM",
           payload: {
             itemName,
             itemdate,
           },
         };
         dispatchtodo(deleteItemAction);
    
    
      };
      return <TodoItemsContext.Provider
      value={{
        todooItems: todooItems,
        handleOnDeleteItems: handleOnDeleteItems,
        handleNewItem: handleNewItem,
      }}>{children}</TodoItemsContext.Provider>
    

}
export default TodoitemContextProvider;
