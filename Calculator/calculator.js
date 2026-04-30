// let input = document.querySelector(".input");
// let buttons = document.getElementsByClassName('btn');

// for (let btn of buttons) {
//     btn.addEventListener("click", (cal) => {
        
//         let value = cal.target.innerText;   

//         if (value == "c") {
//             input.value = "";               
//         }
//         else if (value == "=") {
//             input.value = eval(input.value); 
//         }
//         else {
//             input.value += value;            
//         }

//     });
// }


let inputField = document.querySelector(".input");
let buttons = document.querySelectorAll(".btn");

// SAME STYLE VARIABLES
let val_1 = null;

let val_2 = null;
let Operator = null;
let typing = "";  // for showing input

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        let value = btn.innerText;

        // CLEAR
        if (value === "c") {
            val_1 = null;
            val_2 = null;
            Operator = null;
            typing = "";
            inputField.value = "";
            return;
        }

        // OPERATOR (+ - * /)
        if (["+", "-", "*", "/"].includes(value)) {
            Operator = value;                     // SAME AS prompt()
            val_1 = Number(typing);
            console.log(val_1);               // SAME AS Number(prompt())
            typing = "";

            inputField.value = Operator;
            console.log(inputField.value);
            return;
        }

        // EQUAL BUTTON (=)
        if (value === "=") {
            val_2 = Number(typing);  
            console.log(val_2);             // SAME AS Number(prompt())
            let output;

            // SAME YOUR SWITCH CASE
            switch (Operator) {
                case '+':
                    output = val_1 + val_2;
                    break;
                case '-':
                    output = val_1 - val_2;
                    break;
                case '*':
                    output = val_1 * val_2;
                    break;
                case '/':
                    output = val_1 / val_2;
                    break;
                default:
                    output = 0;
            }

            inputField.value = output;

            // Reset for next calculation
            typing = "" + output;
            val_1 = null;
            val_2 = null;
            Operator = null;
            return;
        }

        // NUMBERS
        typing += value;
        inputField.value = typing;
    });
});
