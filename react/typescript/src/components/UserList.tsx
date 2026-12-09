import { IUser } from "../types/types";
import UserItem from "./UserItem";

interface UserListProps {//интерфейс для пропсов
    users: IUser[]
}

function UserList({ users }: UserListProps) { //указали пропс, тип данных интерфейса
    return (
        <div>
            {users.map(user => (
                < UserItem key={user.id} user={user}/>
            ))}
        </div>
    )
    
}

export default UserList;