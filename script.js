// Starting

const credit = document.getElementById("credit");
const debit = document.getElementById("debit");
const balance = document.getElementById("balance");

const button = document.getElementById("analyzeBtn");

const transaction = [
  { amount: 500, type: "credit" },
  { amount: 200, type: "debit" },
  { amount: 300, type: "credit" },
  { amount: 150, type: "debit" },
];

button.addEventListener("click", () => {
  function transactionSummary(transaction) {
    let calcCredit = 0;
    let calcDebit = 0;

    for (const amt of transaction) {
      if (amt.type === "credit") {
        calcCredit += amt.amount;
      } else if (amt.type === "debit") {
        calcDebit += amt.amount;
      }
    }
    const calcBalance = calcCredit - calcDebit;

    credit.textContent = calcCredit;
    debit.textContent = calcDebit;
    balance.textContent = calcBalance;
  }
  transactionSummary(transaction);
});
