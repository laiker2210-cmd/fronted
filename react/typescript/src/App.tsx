//import Card, { CardVariant } from './components/Card';
import { useState, useEffect } from 'react';
//import UserList from './components/UserList'; //заменил на универсальный компонент List
//import List from './components/List';
//import UserItem from './components/UserItem';
import { IUser, ITodo } from './types/types';
//import TodosItem from './components/TodosItem';
//import EventExample from './components/EventExample';
import { Products } from './components/Products';
import { product } from './data/product';
import './App.css';

function App() {

  /* const [users, setUsers] = useState<IUser[]>([]);//узазываем типы данных как дженерик для UserList
  const [todos, setTodos] = useState<ITodo[]>([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(json => setUsers(json))
  }, []); */

  /* useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")// ?знаком заканчиваем и ставим лимит вывода
      .then(response => response.json())
      .then(json => setTodos(json))
  }, []) */



  return (


    <div className="App">
      <Products product={product[0]}/>
      <Products product={product[1]}/>
      <Products product={product[2]}/>
      {/*<Card onClickFunc={() => console.log("пустая функция")}
        variant={CardVariant.primary} width="200px" height="200px">
        <button>Кнопка</button>
      </Card>
       < UserList users={users}/> 
      <List items={users} renderItem={(user: IUser) => <UserItem user={user} key={user.id} />} />
      <List items={todos} renderItem={(todo: ITodo) => <TodosItem todo={todo} key={todo.id} />} />
      <EventExample />*/}
    </div>
  );
}

export default App;
