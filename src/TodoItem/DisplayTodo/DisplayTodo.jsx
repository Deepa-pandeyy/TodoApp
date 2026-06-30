import style from "./DisplayTodo.module.css";
const DisplayTodo = ({ allTodo, handleDeleteTodo, handleEditTodo }) => {
  return (
    <>
      {allTodo.length === 0 ? (
        <p className={style.paraTodo}>Todo is not Created</p>
      ) : (
        <section className={style.sectionTodo}>
          {allTodo.map((todo, index) => {
            const { id, text } = todo;

            return (
              <div key={id} className={style.container}>
                <h1 className={style.heading}>
                  {index + 1}. {text}
                </h1>

                <button className={style.editButton} onClick={()=> handleEditTodo(id)}>Edit</button>
               <button className={style.deleteButton} onClick={() => handleDeleteTodo(id)}>Delete</button>
              </div>
            );
          })}
        </section>
      )}
    </>
  );
};

export default DisplayTodo;
