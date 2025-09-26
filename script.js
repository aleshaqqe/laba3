let profit = 0;
let expenses = {
};
let budget = 0;
let answer;

function structureData() {
  const input = prompt("Який місячний дохід?:  ");
  profit = parseFloat(input);
  if (isNaN(profit)) profit = 0;
  budget = profit;
}

function addCategory() {
  while (true) {
    const category = prompt("Яка категорія витрат (їжа, спорт, побут і т.д.): ");
    if (!category) break;

    const amountInput = prompt(`Скільки витратили на '${category}' грошей: `);
    let amount = parseFloat(amountInput);
    if (isNaN(amount)) amount = 0;

    if (!expenses[category]) {
      expenses[category] = 0;
    }
    expenses[category] += amount;

    let stop;
    do{
      stop=prompt("Це все? + чи -: ");

    }while(stop!=="+"&&stop!=="-")
    if(stop==="+"){
      break;
    }else if(stop==="-"){
      continue;
    }


  }
}

function calcBudget() {
  let totalExpenses = 0;
  for (let category in expenses) {
    totalExpenses += expenses[category];
  }
  budget = profit - totalExpenses;

  if (budget < 0) {
    answer="Бюджет негативний(";
    console.log("Бюджет негативний(");
  } else if (budget === 0) {
    answer="Бюджет нульовий (анлак)";
    console.log("Бюджет нульовий (анлак)");
  } else if (budget > 0) {
    answer="Бюджет позитивний!";
    console.log("Бюджет позитивний!");
  } else {
    answer="Сталась помилка або некоректно введено дані";
    console.log("Сталась помилка або некоректно введено дані");
  }
}

function showDetails() {
  console.log("Дохід: " + profit);
  console.log("Витрати по категоріях:");
  for (let category in expenses) {
    console.log(category + ": " + expenses[category]);
  }
  console.log("Залишок бюджету: " + budget);
}

structureData();
addCategory();
calcBudget();
showDetails();

