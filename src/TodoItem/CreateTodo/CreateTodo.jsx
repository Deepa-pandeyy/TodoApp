import style from "./CreateTodo.module.css"
const CreateTodo = ({todo, setTodo, handleCreateTodo, editItem}) =>{
  return(
    <>
    <form className={style.formTodo} onSubmit={handleCreateTodo}>
    <input className={style.inputTodo} type="text" placeholder="Enter your todo Item....." value={todo} onChange={(e) => setTodo(e.target.value)}/>
    <button className={style.buttonTodo}>{editItem ? "update" : "Add"}</button>
    </form>
    </>
  )
}
export default CreateTodo;
