import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getFiltredCaregory } from "../../api";
import MealsList from "../../components/MealsList";
import Preloader from "../../components/preloader/Preloader";
import "./Category.css";

function Category() {
    const { name } = useParams();
    const [meals, setMeals] = useState([]);
    const navigate = useNavigate();
    let goBack = () => navigate(-1);

    useEffect(() => {
        getFiltredCaregory(name).then(data => setMeals(data.meals))
    }, [name]);

    //console.log(meals);

    return (
        <div className="wrap">
            {
                !meals.length ? <Preloader /> : <MealsList meals={meals} />
            }

            <button className="btn" onClick={goBack}>Go Back</button>
        </div>
    )
}

export default Category;