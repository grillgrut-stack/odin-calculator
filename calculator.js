function add (intOne, intTwo) 
{

    return intOne += intTwo;
};

function subtract (intOne, intTwo) 
{
    return intOne -= intTwo;
};

function multiply (intOne, intTwo) 
{
    return intOne *= intTwo;
};

function divide (intOne, intTwo) 
{
    return intOne /= intTwo;
};

let inputOne = "";
let inputTwo = "";

let operator = "";

function operate (inputOne, operator, inputTwo)
{
    let complete;
    inputOne = parseInt(inputOne);
    inputTwo = parseInt(inputTwo);


    switch (operator)
    {
        case "+":
            complete = add (inputOne, inputTwo);
            break;
        case "-":
            complete = subtract (inputOne, inputTwo);
            break;
        case "x":
            complete = multiply (inputOne, inputTwo);
            break;
        case "/":
            complete = divide (inputOne, inputTwo);
            break;
    }

    return complete;
};

function getInputs (text) 
{

        for (let i = 0; i < text.length; i++)
        {
            if (text[i] === "+" || text[i] === "-" || text[i] === "x" || text[i] === "/")
            {
                operator = text[i];
                for (let z = i+1; z < text.length-1; z++)
                {
                    inputTwo += text[z];
                }
                break;
            }
            inputOne += text[i];
        }
        return inputOne, inputTwo, operator
}

function clearInputs () 
{
    inputOne = "";
    inputTwo = "";
    operator = "";
}

displayText = document.getElementById("display");

buttons = document.querySelectorAll("button");

buttons.forEach(function (i) 
{
    i.addEventListener("click", function() {
        displayText.textContent += i.textContent;
    });
})

btnClear = document.querySelector(".clear");

btnClear.addEventListener("click", (e) => {
    displayText.textContent = "";
    inputOne = "";
    inputTwo = "";
    operator = "";
    count = 0;

});

btnEqual = document.querySelector(".equal");

let count = 0;

btnEqual.addEventListener("click", (e) => {
    count = 0;
    let text = displayText.textContent.split("");
    clearInputs();
    getInputs(text);
    displayText.textContent = operate(inputOne, operator, inputTwo);
});

btnPlus = document.querySelectorAll (".op")


btnPlus.forEach(function (i) 
{
    i.addEventListener("click", () => {
            count++;
            if (count > 1)
            {
                clearInputs();

                let text = displayText.textContent.split("");

                getInputs(text);

                displayText.textContent = operate(inputOne, operator, inputTwo);

                console.log(operator);

                operator = i.textContent;
                switch (operator) 
                {
                    case "+":
                        displayText.textContent = displayText.textContent + "+"
                        break;
                    case "-":
                        displayText.textContent = displayText.textContent + "-"
                        break;
                    case "x":
                        displayText.textContent = displayText.textContent + "x"
                        break;
                    case "/":
                        displayText.textContent = displayText.textContent + "/"
                        break;
                }
                count = 1;
            }
        });
});