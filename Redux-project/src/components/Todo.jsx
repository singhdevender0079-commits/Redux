import { useSelector } from 'react-redux';
export default function Todo(){
const todos=useSelector((state)=>state.todos);
console.log(todos);
    return(
        <>
    
        <form action="">
            <input type="text" name="" id="" />
        </form>
        <h1>Todo tasks </h1>
        <ul>
             <li>{todos.map((todo)=> todo.task)}</li>
        </ul>
        </>
    )
};