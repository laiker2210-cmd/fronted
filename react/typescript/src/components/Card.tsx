
export enum CardVariant {//
    outlined = "outlined",
    primary = "primary"
}

interface CardProps {//интерфейс с типами данных пропсов
    width: string,
    height: string,
    children?: React.ReactNode, // подключаем разрешение на вложенные элементы
    variant: CardVariant, // задаем тип данных...
    onClickFunc: () => void // 
}

function Card({ width, height, children, variant, onClickFunc }: CardProps) { // {} пропсы и : тип данных
    return (
        <div style={{
            width,
            height,
            margin: "20px",
            border: variant === CardVariant.outlined ? "2px solid red" : "none",
            background: variant === CardVariant.primary ? "lightgray" : "none"
        }} onClick={onClickFunc}>
            {children}
        </div>
    )
}

export default Card;