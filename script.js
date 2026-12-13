
 // Selects every element with the class .user-input
const userInput = document.querySelectorAll(".user-input");
// select bill amount input element id 
const inputBillAmountValue = document.getElementById("bill-amount");
// select  every element  with the class .btn-percentage
const tipSelectionBtns = document.querySelectorAll(".btn-percentage");
// select the people count element by id
const countPeople = document.getElementById("people-count");
// select the add person button by id
const addPersonBtn = document.getElementById("btn-addperson");
// select the remove person button by id
const removePersonBtn = document.getElementById("btn-removeperson");
// select each-person-pays element by id 
const eachPersonPays = document.getElementById("each-person-pays");
// select custom-tip element by id
const customTip = document.getElementById("custom-tip");
// select the tip-total element by its id 
const tipTotalamount = document.getElementById("tip-total");
// select the total-bill element by its id
const billTipAmount = document.getElementById("total-bill");
// select the clear button by its id
const clearBtn = document.getElementById("btn-clear");



let count = 1;
let getUserBill = 0;
let tipPercent = 0;



// both user bill amount and custom tip input
// loop through each element in user-input array, one at a time
// (input) represent current element   
userInput.forEach((input) => {
    
    //  When an input element receives focus, add this "has-border" CSS class style
    input.addEventListener("focus", () => {
    input.classList.add("has-border"); 
    
});

// When an input element loses focus, remove this "has-border" CSS class style
  input.addEventListener("blur",() =>{
   input.classList.remove("has-border");
});
  


});



// Add a input event listener to the inputBillAmountValue input
inputBillAmountValue.addEventListener("input",()=>{
    // Convert the input value to a number
    getUserBill = Number(inputBillAmountValue.value)
        calculate()
});




// loop through all tip buttons
// tipbutton represents the current button
tipSelectionBtns.forEach((tipbutton) => {

    // when the current button is clicked:
    // add the css addbgcolor class 
    tipbutton.addEventListener("click", () =>{
        tipbutton.classList.add("addbgcolor");
        // Read the data-tip value and convert it to a number  
        tipPercent = Number(tipbutton.dataset.tip)
    // call calculate() so the result is recalculated every time something changes  
        calculate()

        });
    

     // when current button loses focus (user clicks elsewhere), remove the css addbgcolor class
    tipbutton.addEventListener("blur", ()=> {
        tipbutton.classList.remove("addbgcolor");
    }); 
   
});


// Add a change event listener to the custom tip input
customTip.addEventListener("change",()=>{
    // Convert the customTip input value to a number
    tipPercent = Number(customTip.value)
    
     calculate()

});



// add click eventlistener to addPersonBtn
addPersonBtn.addEventListener("click",()=>{
    // increase count by 1 when button is clicked
    count++;
    // update the displayed count
    countPeople.textContent = count
    calculate()

});


// add click eventlistener to removePersonBtn
removePersonBtn.addEventListener("click",()=>{
    // decrease count by 1 when button is clicked 
    count--;
    // when count less than 1, set count to 1
    if(count < 1){
      count = 1;

    }

    // update the displayed count
    countPeople.textContent = count

    calculate()
});



    function calculate(){
    // Calculate the tip amount based on the bill and selected tip percentage 
    let tipamount = getUserBill * (tipPercent / 100)
    // Calculate the total of the user bill and tip amount
    let total = getUserBill + tipamount
   // Calculate how much each person pays
    let eachpersonpays = total / count


    // Display how much each person pays in the eachPersonPays element, rounded to 2 decimals
    eachPersonPays.textContent = eachpersonpays.toFixed(2);

   // Display the tip amount in the tip-total element, rounded to 2 decimals 
    tipTotalamount.textContent = tipamount.toFixed(2);

    // Display the bill plus tip in the billTipAmount element, rounded to 2 decimals
    billTipAmount.textContent = total.toFixed(2);   

    }


    // clear button
clearBtn.addEventListener("click",() =>{
 // reset variables
     count = 1;
    getUserBill = 0;
    tipPercent = 0;

     // reset inputs
    inputBillAmountValue.value = ""
    customTip.value = ""

    // reset count people
    countPeople.textContent = count;

    // calling calculate() so its recalculate the outputs to show 0.00
    calculate()
   
});












