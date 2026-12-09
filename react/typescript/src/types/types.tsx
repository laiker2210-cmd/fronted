//хранилище интерфейсов

//превый интерфейс
export interface IUser {
    id: number,
    name: string,
    address: IAddress
}

//второй интерфес для объекта первого интерфейса (вложенные элементы address)
export interface IAddress {
    street: string,
    city: string
}

//
export interface ITodo{
    id: number,
    title: string,
    completed: boolean
}