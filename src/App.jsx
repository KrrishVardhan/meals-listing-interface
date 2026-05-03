import { useEffect, useState } from "react";

function App() {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    fetch("https://api.freeapi.app/api/v1/public/meals")
      .then((res) => res.json())
      .then((res) => {
        setMeals(res.data.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-700 p-8">
      <h1 className="mb-10 text-center text-4xl font-bold text-gray-800">
        Meals Collection
      </h1>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {meals.map((meal) => (
          <div
            key={meal.idMeal}
            className="rounded-4xl bg-gray-300"
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="h-56 w-full object-cover rounded-t-4xl"
            />

            <div className="p-5">
              <h2 className="mb-2 text-xl font-bold text-gray-800">
                {meal.strMeal}
              </h2>

              <div className="mb-3 flex gap-2">
                <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                  {meal.strCategory}
                </span>

                <span className="rounded-full bg-gray-200 px-3 py-1 text-sm text-gray-700">
                  {meal.strArea}
                </span>
              </div>

              <p className="line-clamp-3 text-sm text-gray-600">
                {meal.strInstructions}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;