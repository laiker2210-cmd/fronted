import { IProduct } from "../types/models";

export const product: IProduct[] = [
    {
        "id": 1,
        "title": "JavaScript - Динамический язык программирования.",
        "description": "JavaScript - Динамический язык программирования. Работает везде - в браузере и на сервере (Node.js). Быстрый старт, но без проверки типов легко допустить ошибки, которые проявляются только в рантайме.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png"
    },
    {
        "id": 2,
        "title": "TypeScript - Надстройка над JavaScript со статической типизацией.",
        "description": "TypeScript - Надстройка над JavaScript со статической типизацией. Ошибки ловит ещё на этапе компиляции, а не в рантайме. Добавляет интерфейсы, enum, generics и автодополнение в IDE. Идеален для крупных проектов.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg"
    },
    {
        "id": 3,
        "title": "React - Библиотека для построения UI на основе компонентов.",
        "description": "React - Библиотека для построения UI на основе компонентов. Использует JSX, Virtual DOM и хуки (useState, useEffect). Не язык, а инструмент - пишется на JS или TS. Отлично сочетается с TypeScript.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
    }
]