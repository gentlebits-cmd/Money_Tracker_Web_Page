
let expenses = [];     
let totalAmount = 0;  


const categorySelect   = document.getElementById('category-select');
const amountInput      = document.getElementById('amount-input');
const dateInput        = document.getElementById('date-input');
const addBtn           = document.getElementById('add-btn');
const expenseTableBody = document.getElementById('expense-table-body');
const totalAmountCell  = document.getElementById('total-amount');
const errorMessage     = document.getElementById('error-message');



function saveExpenses() {
  try {
    
    localStorage.setItem('expenses', JSON.stringify(expenses));
  } catch (error) {
    console.error('Could not save:', error);
  }
}

function loadExpenses() {
  try {
    const saved = localStorage.getItem('expenses');
    if (saved) {
      expenses = JSON.parse(saved);    
    }
  } catch (error) {
    console.error('Could not load:', error);
    expenses = [];                     
  }
}


function addRowToTable(expense) {
  const newRow = expenseTableBody.insertRow();

  const categoryCell = newRow.insertCell();
  const amountCell   = newRow.insertCell();
  const dateCell     = newRow.insertCell();
  const deleteCell   = newRow.insertCell();

  categoryCell.textContent = expense.category;
  amountCell.textContent   = expense.amount;
  dateCell.textContent     = expense.date;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.classList.add('delete-btn');

  
  deleteBtn.addEventListener('click', function () {
    expenses.splice(expenses.indexOf(expense), 1);   
    totalAmount -= expense.amount;                   
    totalAmountCell.textContent = totalAmount;
    expenseTableBody.removeChild(newRow);            
    saveExpenses();                                 
  });

  deleteCell.appendChild(deleteBtn);
}


addBtn.addEventListener('click', function () {
  errorMessage.textContent='';
                  

  const category = categorySelect.value;
  const amount   = Number(amountInput.value);
  const date     = dateInput.value;

  if (category === '') {
    errorMessage.textContent='Please select a category';
    return;
  }

  if (isNaN(amount) || amount <= 0) {
    errorMessage.textContent='Please enter a valid amount';
    return;
  }

  if (date === '') {
    errorMessage.textContent='Please select a date';
    return;
  }

  const expense = { category, amount, date };

  expenses.push(expense);
  totalAmount += amount;
  totalAmountCell.textContent = totalAmount;

  addRowToTable(expense);
  saveExpenses();                  
});


loadExpenses();

for (const expense of expenses) {
  totalAmount += expense.amount;
  addRowToTable(expense);
}

totalAmountCell.textContent = totalAmount;