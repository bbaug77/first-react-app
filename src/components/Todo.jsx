import './Todo.css';


function Todo({ title, paragraph, onTodoDelete }) {
  function deleteTodo() {
      console.log('Delete button clicked', title);
      onTodoDelete();
  }
  return (
    <div className="todo">
        <h2>{title}</h2>
        <p>{paragraph}</p>
        <button onClick={() => deleteTodo()}>Delete</button>
    </div> 
  );
}

export default Todo;