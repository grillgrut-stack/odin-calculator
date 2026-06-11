let inputOne = "";
let inputTwo = "";
let count = 0;
let operator = "";
let boolEqual = false;

btnEqual = document.querySelector(".equal");
displayText = document.getElementById("display");
buttons = document.querySelectorAll("button");
btnOp = document.querySelectorAll (".op")

const digits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];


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
   if (intTwo === 0)
   {
    return "YOU MUSN'T DIVIDE BY ZERO";
   }
    return Math.round((intOne /= intTwo) * 10) / 10;
};

function operate (inputOne, operator, inputTwo)
{
    let complete;
    inputOne = parseInt(inputOne);
    inputTwo = parseInt(inputTwo);


    if(Number.isNaN(inputTwo) && (operator === "+" || operator === "-"))
    {
        inputTwo = 0 ;
    }
    else if (Number.isNaN(inputTwo) && (operator === "x" || operator === "/")) 
    {
        inputTwo = 1;
    }

        console.log(inputOne);
    console.log(inputTwo);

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

buttons.forEach(function (i) 
{
    i.addEventListener("click", function() 
    {
        

        if ((boolEqual === true) && (digits.includes(i.textContent)))
        {
            console.log(boolEqual);
            displayText.textContent = "";
            boolEqual = false;
        }

        displayText.textContent += i.textContent;
    });
})

btnClear = document.querySelector(".clear");

btnClear.addEventListener("click", (e) => 
{
    displayText.textContent = "";
    inputOne = "";
    inputTwo = "";
    operator = "";
    count = 0;

});

btnEqual.addEventListener("click", (e) => 
{
    count = 0;
    let text = displayText.textContent.split("");
    clearInputs();
    getInputs(text);
    displayText.textContent = operate(inputOne, operator, inputTwo);
    // Make an if statement for the inputTwo to check if it is empty and then clear it for number 2
    boolEqual = true;
});

btnOp.forEach(function (i) 
{
    i.addEventListener("click", () => 
    {
        count++;
        boolEqual = false;
        if (count > 1)
        {
            
            clearInputs();

            let text = displayText.textContent.split("");

            getInputs(text);

            displayText.textContent = operate(inputOne, operator, inputTwo);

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