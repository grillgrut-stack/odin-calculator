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

let inputOne;
let inputTwo;

let operator;

function operate (inputOne, operator, inputTwo)
{
    switch (operator)
    {
        case "+":
            add (inputOne, inputTwo);
            break;
        case "-":
            subtract (inputOne, inputTwo);
            break;
        case "x":
            multiply (inputOne, inputTwo);
            break;
        case "/":
            divide (inputOne, inputTwo);
            break;
    }
};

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
});


btnEqual = document.querySelector(".equal");

btnEqual.addEventListener("click", (e) => {
    let text = displayText.textContent.split("");
    
    let middle; 

    for (let i = 0; i < text.length; i++)
    {
        inputOne += text[i];
    }

    displayText.textContent = inputOne;
});