import { useState, useEffect } from "react";
import RecipeChoices from "./RecipeChoices";
import drinksJson from "./drinks.json"

function RefreshIcon() {
    return (
        <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
            <path d="M21 3v6h-6" />
        </svg>
    );
}

const BaristaForm = () => {
    const [currentDrink, setCurrentDrink] = useState('');

    const [trueRecipe, setTrueRecipe] = useState({});

    const [correct_temp, setCheckedTemperature] = useState('');
    const [correct_syrup, setCheckedSyrup] = useState('');
    const [correct_milk, setCheckedMilk] = useState('');
    const [correct_blended, setCheckedBlended] = useState('');

    const [inputs, setInputs] = useState({
        'temperature': '',
        'milk': '',
        'syrup': '',
        'blended': ''
    });

    const ingredients = {
        'temperature' : ['hot', 'lukewarm', 'cold'],
        'syrup': ['mocha', 'vanilla', 'toffee', 'maple', 'caramel', 'other', 'none'],
        'milk': ['cow', 'oat', 'goat', 'almond', 'none'],
        'blended': ['yes', 'turbo', 'no']
    }

    const categories = [
        { key: 'temperature', title: 'Temperature', correct: correct_temp },
        { key: 'syrup', title: 'Syrup', correct: correct_syrup },
        { key: 'milk', title: 'Milk', correct: correct_milk },
        { key: 'blended', title: 'Blended', correct: correct_blended },
    ];

    const onCheckAnswer = () => {
        if (!ingredients['temperature'].includes(inputs['temperature'])) {
            alert("For temperature, that isn't even an option!")
            return
        }
        if (!ingredients['syrup'].includes(inputs['syrup'])) {
            alert("For syrup, that isn't even an option!")
            return
        }
        if (!ingredients['milk'].includes(inputs['milk'])) {
            alert("For milk, that isn't even an option!")
            return
        }
        if (!ingredients['blended'].includes(inputs['blended'])) {
            alert("For blended, that isn't even an option!")
            return
        }

        if (trueRecipe.temp != inputs['temperature']) {
            setCheckedTemperature('wrong');
        } else {
            setCheckedTemperature("correct");
        }

        if (trueRecipe.syrup != inputs['syrup']) {
            setCheckedSyrup('wrong');
        } else {
            setCheckedSyrup("correct");
        }

        if (trueRecipe.milk != inputs['milk']) {
            setCheckedMilk('wrong');
        } else {
            setCheckedMilk("correct");
        }

        if (trueRecipe.blended != inputs['blended']) {
            setCheckedBlended('wrong');
        } else {
            setCheckedBlended("correct");
        }
    }

    const onNewDrink = () => {
        setInputs({
            'temperature': '',
            'milk': '',
            'syrup': '',
            'blended': '' });

        getNextDrink();

        setCheckedTemperature('');
        setCheckedSyrup('');
        setCheckedMilk('');
        setCheckedBlended('');
    }

    const getNextDrink = () => {
        let randomDrinkIndex = Math.floor(Math.random() * drinksJson.drinks.length);
        setCurrentDrink(drinksJson.drinks[randomDrinkIndex].name);
        setTrueRecipe(drinksJson.drinks[randomDrinkIndex].ingredients);
    }

    useEffect(() => {
        getNextDrink();
    }, []);

    const handleInputChange = (e) => setInputs((prevState) => ({
        ...prevState,
        [e.target.name]: e.target.value,
    }));

    return (
        <div className="barista-form">
            <p className="order-prompt">Hi, I&apos;d like to order a:</p>
            <div className="order-bar-row">
                <div className="order-bar">{currentDrink}</div>
                <button
                    type="button"
                    className="refresh-btn"
                    onClick={onNewDrink}
                    aria-label="New drink"
                >
                    <RefreshIcon />
                </button>
            </div>
            <form className="cards-container" onSubmit={(e) => e.preventDefault()}>
                {categories.map(({ key, title, correct }) => (
                    <div key={key} className="selection-card">
                        <h3>{title}</h3>
                        <div className={`answer-space ${correct}`}>
                            {inputs[key]}
                        </div>
                        <RecipeChoices
                            handleChange={handleInputChange}
                            label={key}
                            choices={ingredients[key]}
                            currentVal={inputs[key]}
                        />
                    </div>
                ))}
            </form>
            <div className="form-footer">
                <button type="button" className="check-answer-btn" onClick={onCheckAnswer}>Check Answer</button>
            </div>
        </div>
    );
};

export default BaristaForm;
