

interface ListProps<T> { //тип данных как дженерик
    items: T[], // дженерик любый тип дпнных как массив объектов
    renderItem: (item: T) => React.ReactNode
}

function List<T>({ items, renderItem }: ListProps<T>) { // в функцию и интерфейс тоже указываем дженерик
    return (
        <div>
            {items.map(renderItem)}
        </div>
    )
}

export default List;