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

function operate (inputOne, inputTwo, operator)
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