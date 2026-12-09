import Meals from "./Meals";

function MealsList({ meals }) {
    return (
        <div className="list">
            {
                meals.map(meal => (
                    <Meals key={meal.idMeal}{...meal}/>
                ))
            }
        </div>
    )
}

export default MealsList;