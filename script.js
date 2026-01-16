//import Plotly from 'plotly.js-dist'
var income;
var expense;
var surplus;

const incomeInput = document.querySelector("#incomeInput");

const expenseInput = document.querySelector("#expensesInput");

const graphArea = document.querySelector(".graphArea");

const overviewBtn = document.querySelector(".visualizeBtn");

const incomeSpan = document.querySelector("#incomeSpan");
const expenseSpan = document.querySelector("#expenseSpan");
const surplusSpan = document.querySelector("#surplusSpan");

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// Format the amount

function createPieChart() {
  
  income = incomeInput.value;
  expense = expenseInput.value;
  surplus = income - expense;
  
  if(surplus<0){
    alert("Expenses Exceed Income!");
  
  }
  else{
    const data = [
    {
      values: [expense, surplus],
      labels: ["Expenses", "Surplus"],
      type: "pie",
      textinfo: "label+percent",
      hoverinfo: "label+value",
      marker: {
        colors: ["#F44336", "green"],
      },
    },
  ];
  
    const layout = {
      title: "Expenses vs. Surplus",
      height: 310, // Increased height to fit the container better
      width: 360, // Increased width for better visibility
      margin: { t: 30, b: 30, l: 20, r: 20 }, // Adjusted margin for better spacing
    };
  
    Plotly.newPlot("scriptDiv", data, layout);  
  }

  
}

// Call this function to generate the chart after adding a goal
document.querySelector(".visualizeBtn").addEventListener("click", () => {
  
  if (incomeInput.value > 0 && expenseInput.value > 0) {
    
    createPieChart(); // Update the chart with the new data

    const formattedIncome = formatter.format(income);
    const formattedExpense = formatter.format(expense);
    const formattedSurplus = formatter.format(surplus);

    incomeSpan.innerText = formattedIncome;
    expenseSpan.innerText = formattedExpense;
    surplusSpan.innerText = formattedSurplus;
    
  } else {
    
    alert("Please ensure all field have valid numbers");
    
  }
  
});

document.addEventListener('keydown', function(event) {
  
  if (event.key === 'Enter') {
    
    if (incomeInput.value > 0 && expenseInput.value > 0) {
    
    createPieChart(); // Update the chart with the new data

    const formattedIncome = formatter.format(income);
    const formattedExpense = formatter.format(expense);
    const formattedSurplus = formatter.format(surplus);

    incomeSpan.innerText = formattedIncome;
    expenseSpan.innerText = formattedExpense;
    surplusSpan.innerText = formattedSurplus;
    
  } else {
    
    alert("Please ensure all field have valid numbers");
    
  }
    
  }
});

//overviewBtn.addEventListener("click", initializeGraphOverview);

// function initializeGraphOverview(){
//   income = incomeInput.value;
//   expense = expenseInput.value;

//   surplus = income - expense;

//   var data = [{
//   values: [expense, surplus],
//    labels: ['Expenses', 'Surplus'],
//    type: 'pie'
//    }];

//    var layout = [{

//    }]

//    Plotly.newPlot('myDiv', data, layout, true);

// }

function showError() {}

