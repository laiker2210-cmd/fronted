import React, { useState } from "react";

function EventExample() {
    const [value, setValue] = useState<string>("");

    const changeHandle = (e: React.ChangeEvent<HTMLInputElement>) => { //тип данных реакт, событие и элемент
        setValue(e.target.value)
    }

    const clickHandle = (e: React.MouseEvent<HTMLButtonElement>) => {
        console.log('%cvalue: ', 'color: #00ff88; font-size: 16px; font-weight: bold;', value);
    };

    return (
        <div>
            <input type="text" value={value} onChange={changeHandle} />
            <button onClick={clickHandle}>Кнопка</button>
        </div>
    )
}

export default EventExample;