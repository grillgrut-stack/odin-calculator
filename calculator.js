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
    



    switch (operator)
    {
        case "+":
            return complete = add (inputOne, inputTwo);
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
    inputOne = "";
    inputTwo = "";
    operator = "";

});


btnEqual = document.querySelector(".equal");

btnEqual.addEventListener("click", (e) => {
    let text = displayText.textContent.split("");
    
    for (let i = 0; i < text.length; i++)
    {
        if (text[i] === "+" || text[i] === "-" || text[i] === "*" || text[i] === "/")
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

    displayText.textContent = operate(inputOne, operator, inputTwo);

    
});