import { MdFolderDelete } from "react-icons/md";

function ToDoitem({ todoName, todoDate, handleOnDeleteItems }) {
  return (
    <div className="container">
      <div className="row ownrow">
        <div className="col-6">{todoName}</div>

        <div className="col-4">{todoDate}</div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-danger ownbutton"
            onClick={() => handleOnDeleteItems(todoName, todoDate)}
          >
            <MdFolderDelete />
          </button>
        </div>
      </div>
    </div>
  );
}
export default ToDoitem;
