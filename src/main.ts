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

let isTransactionModalOpen: boolean = false;

type Transaction = {
  type: string | null;
  amount: number;
  title: string;
  category: string;
  date: string;
  description?: string;
};

let allTransactions: Transaction[] = [];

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

localStorage.setItem("transaction", "income");

function closeTransactionModal(): void {
  isTransactionModalOpen = false;
  transaction_modal?.classList.add("hidden");
  transaction_modal?.classList.remove("flex");
}

function clearTransactionModalInputs(): void {
  input_amount!.value = ""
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

  const t: string | null = localStorage.getItem("transaction_type");

  const data: Transaction = {
    type: t || "income",
    amount: Number(input_amount.value),
    title: input_title.value,
    category: select_category.value,
    date: input_date.value,
    description: description_input?.value,
  };

  createTransactionData(data);
});

function createTransactionData(T: Transaction): void {
  const newData: Transaction = {
    type: T.type,
    amount: T.amount,
    title: T.title,
    category: T.category,
    date: T.date,
    description: T.description,
  };

  allTransactions.push(newData);
  localStorage.setItem("transaction", JSON.stringify(allTransactions));
  clearTransactionModalInputs();
  closeTransactionModal();
}
