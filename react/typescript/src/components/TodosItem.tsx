import { ITodo } from "../types/types";

function TodosItem({ todo }: { todo: ITodo }) {
    return (
        <div>
            <input type="checkbox" checked={todo.completed} readOnly/>
            {todo.id}. {todo.title}
        </div>
    )
}

export default TodosItem;