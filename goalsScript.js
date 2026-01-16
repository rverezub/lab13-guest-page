var income;
var expense;
var surplus;
var totalGoalPayments = 0;

const incomeInput = document.querySelector("#incomeInput");
const expenseInput = document.querySelector("#expensesInput");

// Function to calculate biweekly goal cost
function calculateBiweeklyPayment(goalAmount, goalTime) {
    // Calculate based on biweekly payments over the goal time in months
    const biweeklyPeriods = goalTime * 2; // Two payments per month
    return goalAmount / biweeklyPeriods;
}

// Function to extract goal data from HTML goal cards and calculate total goal payments
function extractGoalData() {
    income = parseFloat(incomeInput.value) || 0;
    expense = parseFloat(expenseInput.value) || 0;
    surplus = income - expense; // Initial surplus before goal deductions
    totalGoalPayments = 0; // Reset total goal payments

    const goalCards = document.querySelectorAll('.goalCard');
    const goalNames = [];
    const goalCosts = [];

    goalCards.forEach(card => {
        const name = card.querySelector('h3').innerText;
        const costText = card.querySelector('.goalInfo p').innerText;
        const cost = parseFloat(costText.replace(/[^0-9.]/g, '')); // Extract numeric value
        const goalTime = parseFloat(card.querySelector('.goalTime').innerText.replace(/[^0-9.]/g, ''));
        const biweeklyPayment = calculateBiweeklyPayment(cost, goalTime);

        totalGoalPayments += biweeklyPayment; // Add each goal’s biweekly payment to total
        goalNames.push(name);
        goalCosts.push(biweeklyPayment.toFixed(2));
    });

    // Update surplus after accounting for biweekly goal payments
    surplus -= totalGoalPayments;

    return { goalNames, goalCosts };
}

// Function to create the pie chart with extracted data
function createPieChart() {
    const { goalNames, goalCosts } = extractGoalData();

    // Main chart values: expenses, surplus, and total biweekly goal payments
    const mainLabels = ['Expenses', 'Surplus', ...goalNames];
    const mainValues = [expense, surplus, ...goalCosts.map(Number)];

    const data = [{
        values: mainValues,
        labels: mainLabels,
        type: 'pie',
        textinfo: 'label+percent',
        hoverinfo: 'label+value'
    }];

    const layout = {
        title: 'Proportion of Biweekly Costs',
        height: 300,
        width: 350,
        margin: { t: 60, b: 30, l: 20, r: 20 }
    };

    Plotly.newPlot('goalDiv', data, layout);
}

// Function to add a goal card
function addGoal() {
    const goalName = document.getElementById('goalNameInput').value.trim();
    const goalCost = parseFloat(document.getElementById('goalCostInput').value.trim());
    const goalTime = parseFloat(document.getElementById('goalTimeInput').value.trim());

    if (goalName && goalCost > 0 && goalTime > 0) {
        const biweeklyPayment = (goalCost / (2 * goalTime)).toFixed(2);

        const goalCardsContainer = document.querySelector('.goalCards');
        const card = document.createElement('div');
        card.classList.add('goalCard');
        card.innerHTML = `
            <h3>${goalName}</h3>
            <div class="goalDetails">
                <div class="goalInfo">
                    <p><strong>Cost:</strong> $${goalCost}</p>
                    <p><strong>Time:</strong> <span class="goalTime">${goalTime} months</span></p>
                </div>
                <div class="goalInfo">
                    <p><strong>Bi-Weekly Payment:</strong> $${biweeklyPayment}</p>
                </div>
            </div>
            <div class="progressSection">
                <div class="progressContainer">
                    <div class="progressBar" style="width: 0%;"></div>
                </div>
                <p class="progressText">0% saved</p>
            </div>
        `;
        goalCardsContainer.appendChild(card);

        // Clear input fields after adding the card
        document.getElementById('goalNameInput').value = '';
        document.getElementById('goalCostInput').value = '';
        document.getElementById('goalTimeInput').value = '';

        // Update the pie chart with the new data
        createPieChart();
    } else {
        alert('Please ensure all fields have valid numbers before adding a goal.');
    }
}

// Event listener for the "Add" button to add a goal and update the pie chart
document.querySelector('.addNewGoal').addEventListener('click', addGoal);
