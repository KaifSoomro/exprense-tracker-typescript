const transaction_modal =
  document.querySelector<HTMLDivElement>("#transaction-modal");
const add_transaction_btn = document.querySelector<HTMLButtonElement>(
  "#add_transaction_button",
);
const close_transaction_btn =
  document.querySelector<HTMLButtonElement>("#close-modal");
const cancel_transaction_btn = document.querySelector<HTMLButtonElement>(
  "#cancel-transaction",
);
const transcation_type_btn = document.querySelectorAll<HTMLButtonElement>(
  ".transcation-type-btn",
);
const income_type_btn =
  document.querySelector<HTMLButtonElement>("#income-type");
const expense_type_btn =
  document.querySelector<HTMLButtonElement>("#expense-type");
const input_amount = document.querySelector<HTMLInputElement>("#amount");
const input_title = document.querySelector<HTMLInputElement>("#title");
const select_category = document.querySelector<HTMLSelectElement>("#category");
const input_date = document.querySelector<HTMLSelectElement>("#date");
const description_input =
  document.querySelector<HTMLTextAreaElement>("#description");
const saveTransactionBtn =
  document.querySelector<HTMLButtonElement>("#save-transaction");
const displayTotalBalance = document.querySelector<HTMLHeadingElement>(
  ".displayTotalBalance",
);
const displayTotalIncome =
  document.querySelector<HTMLHeadingElement>(".totalIncome");
const displayTotalExpense =
  document.querySelector<HTMLHeadingElement>(".totalExpense");
const displaySavings = document.querySelector<HTMLHeadingElement>(".savings");
const displayIncomePercentage =
  document.querySelector<HTMLHeadingElement>(".incomePercentage");
const displayExpensePercentage =
  document.querySelector<HTMLHeadingElement>(".expensePercentage");
const displaySavingsPercentage =
  document.querySelector<HTMLParagraphElement>(".savingsPercentage");
const dashboardParentTable = document.querySelector<HTMLTableSectionElement>(
  ".dashboardParentTable",
);
const showIncome = document.querySelector<HTMLHeadingElement>(".showIncome");
const incomeSources =
  document.querySelector<HTMLHeadingElement>(".incomeSources");
const incomePagePercentage = document.querySelector<HTMLParagraphElement>(
  ".incomePagePercentage",
);
const incomeShow = document.querySelector<HTMLHeadingElement>(".incomeShow");
const income_model = document.querySelector<HTMLDivElement>(
  "#income-transaction-modal",
);
const add_income_btn =
  document.querySelector<HTMLButtonElement>(".income_open_btn");
const close_income_modal = document.querySelector<HTMLButtonElement>(
  "#close-income-modal",
);
const cancel_income_modal = document.querySelector<HTMLButtonElement>(
  "#cancel-income-transaction",
);
const income_tbody =
  document.querySelector<HTMLTableSectionElement>(".income_table");

let isTransactionModalOpen: boolean = false;
let isIncomeTransactionModalOpen: boolean = false;

type TransactionType = "income" | "expense";

type Transaction = {
  type: "income" | "expense";
  amount: number;
  title: string;
  category: string;
  date: string;
  description?: string;
};

type IncomeTransaction = {
  type: "income";
  amount: number;
  title: string;
  category: string;
  date: string;
  description?: string;
};

type ExpenseTransaction = {
  type: "expense";
  amount: number;
  title: string;
  category: string;
  date: string;
  description?: string;
};

let allTransactions: Transaction[] = JSON.parse(
  localStorage.getItem("transaction") || "[]",
);

let incomeTransactions: IncomeTransaction[] = [];

let expenseTransactions: ExpenseTransaction[] = [];
let totalIncome: number = 0;
let totalExpense: number = 0;
let totalBalance: number = 0;
let incomePercentage: number = 0;
let expensePercentage: number = 0;
let savingsPercentage: number = 0;

const incomeActiveClasses: string = `
  flex items-center justify-center gap-2 py-3 rounded-xl
  border border-green-300 bg-green-50 text-green-700
  font-semibold text-sm transcation-type-btn
`;

const expenseActiveClasses: string = `
  flex items-center justify-center gap-2 py-3 rounded-xl border  text-red-500 bg-red-50 border-red-300 font-semibold text-sm transition transcation-type-btn
`;

const incomeInActiveClasses: string = `
  flex items-center justify-center gap-2 py-3 rounded-xl
  border border-gray-200 text-gray-500
  hover:bg-green-50 hover:border-green-300
  font-semibold text-sm transition transcation-type-btn
`;

const expenseInActiveClasses: string = `
  flex items-center justify-center gap-2 py-3 rounded-xl
  border border-gray-200 text-gray-500
  hover:bg-red-50 hover:border-red-300
  font-semibold text-sm transition transcation-type-btn
`;

localStorage.setItem("transaction_type", "income");

function closeTransactionModal(): void {
  isTransactionModalOpen = false;
  transaction_modal?.classList.add("hidden");
  transaction_modal?.classList.remove("flex");
}

function clearTransactionModalInputs(): void {
  input_amount!.value = "";
  input_title!.value = "";
  select_category!.value = "";
  input_date!.value = "";
  description_input!.value = "";
}

add_transaction_btn?.addEventListener("click", (): void => {
  if (isTransactionModalOpen == false) {
    isTransactionModalOpen = true;
    transaction_modal?.classList.add("flex");
    transaction_modal?.classList.remove("hidden");
  }
});

close_transaction_btn?.addEventListener("click", (): void => {
  closeTransactionModal();
});

cancel_transaction_btn?.addEventListener("click", (): void => {
  closeTransactionModal();
});

transcation_type_btn?.forEach((btn): void => {
  btn.addEventListener("click", (): void => {
    if (btn.id === "income-type") {
      income_type_btn!.className = incomeActiveClasses;

      expense_type_btn!.className = expenseInActiveClasses;

      localStorage.setItem("transaction_type", "income");
    } else if (btn.id == "expense-type") {
      income_type_btn!.className = incomeInActiveClasses;

      expense_type_btn!.className = expenseActiveClasses;

      localStorage.setItem("transaction_type", "expense");
    }
  });
});

saveTransactionBtn?.addEventListener("click", (): void => {
  if (
    !input_amount?.value ||
    !input_title?.value ||
    !select_category?.value ||
    !input_date?.value
  ) {
    alert("All fields are required");
    return;
  }

  const storedType = localStorage.getItem("transaction_type");

  const t: TransactionType = storedType === "income" ? "income" : "expense";

  const data: Transaction = {
    type: t,
    amount: Number(input_amount.value),
    title: input_title.value,
    category: select_category.value,
    date: input_date.value,
    description: description_input?.value,
  };

  createTransactionData(data);
});

function createTransactionData(T: Transaction): void {
  allTransactions.push(T);
  localStorage.setItem("transaction", JSON.stringify(allTransactions));

  clearTransactionModalInputs();
  closeTransactionModal();
  calculateTotalBalance();
}

function calculateTotalBalance(): void {
  incomeTransactions = allTransactions.filter(
    (t): t is IncomeTransaction => t.type === "income",
  );
  expenseTransactions = allTransactions.filter(
    (t): t is ExpenseTransaction => t.type === "expense",
  );

  totalIncome = incomeTransactions.reduce(
    (acc: number, current: IncomeTransaction) => {
      return acc + current.amount;
    },
    0,
  );

  totalExpense = expenseTransactions.reduce(
    (acc: number, current: ExpenseTransaction) => {
      return acc + current.amount;
    },
    0,
  );

  totalBalance = totalIncome - totalExpense;
  generateBalancePercentages();
  renderBalanceTable();
}

function generateBalancePercentages(): void {
  incomePercentage = (totalIncome / totalIncome) * 100;
  expensePercentage = (totalExpense / totalIncome) * 100;
  savingsPercentage = (totalBalance / totalIncome) * 100;
}

function renderDashboardTransactions(): void {
  allTransactions.slice(0, 3).forEach((T: Transaction) => {
    dashboardParentTable!.innerHTML += `
      <tr class="border-b border-gray-50">
                      <td class="py-4 font-semibold capitalize">${T.title}</td>
                      <td class="py-4 text-gray-500">${T.category}</td>
                      <td class="py-4 text-gray-500">${T.date}</td>
                      <td class="py-4 ${T.type === "income" ? "text-green-600" : "text-red-600"} font-bold">
                        ${T.type === "income" ? `+ Rs. ${T.amount}` : `- Rs. ${T.amount}`}
                      </td>
                      <td class="py-4">
                        <span
                          class="${T.type === "income" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"} px-3 py-1 rounded-full text-[10px] font-bold capitalize"
                        >${T.type}</span
                        >
                      </td>
                    </tr>
    `;
  });
}

function renderIncomePage(): void {
  showIncome!.innerText = `Rs. ${totalIncome || 0}`;
  incomeSources!.innerText = `${incomeTransactions.length || 0}`;
  incomePagePercentage!.innerText = `↑ ${incomePercentage || 0}% from last month`;
  incomeShow!.innerText = `${totalIncome || 0}`;
}

function renderBalanceTable(): void {
  displayTotalBalance!.innerText = `Rs. ${totalBalance || 0}`;
  displayTotalIncome!.innerText = `Rs. ${totalIncome || 0}`;
  displayTotalExpense!.innerText = `Rs. ${totalExpense || 0}`;
  displaySavings!.innerText = `Rs. ${totalBalance || 0}`;

  displayIncomePercentage!.innerHTML = `
   ↑ ${incomePercentage.toFixed(0) || 0}%
   <span class="text-gray-400 font-normal">this month</span>
  `;

  displayExpensePercentage!.innerHTML = `
   ↑ ${expensePercentage.toFixed(0) || 0}%
   <span class="text-gray-400 font-normal">this month</span>
  `;

  displaySavingsPercentage!.innerText = `${savingsPercentage.toFixed(0)}% of your income`;

  renderDashboardTransactions();
  renderIncomePageTable();
  renderIncomePage();
}

calculateTotalBalance();

add_income_btn?.addEventListener("click", (): void => {
  if (isIncomeTransactionModalOpen == false) {
    income_model?.classList.add("flex");
    income_model?.classList.remove("hidden");
  }
});

function closeIncomeModal(): void {
  isIncomeTransactionModalOpen = false;
  income_model?.classList.add("hidden");
  income_model?.classList.remove("flex");
}

close_income_modal?.addEventListener("click", (): void => {
  closeIncomeModal();
});

cancel_income_modal?.addEventListener("click", (): void => {
  closeIncomeModal();
});

function renderIncomePageTable(): void {
  incomeTransactions.forEach((T: IncomeTransaction) => {
    income_tbody!.innerHTML += `
      <tr class="border-b border-gray-50">
            <td class="py-5 font-semibold capitalize">${T.title}</td>
            <td class="py-5 text-gray-500 capitalize">${T.type}</td>
            <td class="py-5 text-gray-500">${T.date}</td>
            <td class="py-5 font-bold text-green-600">
                + Rs. ${T.amount}
            </td>
            <td class="py-5">
              <span
              class="text-green-700 bg-green-50 rounded-full px-3 py-1 text-xs"
              >Received</span>
            </td>
      </tr>
    `;
  });
}
