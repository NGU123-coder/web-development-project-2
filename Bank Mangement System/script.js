let users = JSON.parse(localStorage.getItem("users")) || {};
let currentUser = null;

function saveUsers() {
  localStorage.setItem("users", JSON.stringify(users));
}

function register() {
  const uname = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();

  if (!uname || !pass) {
    alert("Fill in all fields.");
    return;
  }

  if (users[uname]) {
    alert("User already exists.");
    return;
  }

  users[uname] = {
    password: pass,
    balance: 0,
    transactions: []
  };
  saveUsers();
  alert("Account created! You can now log in.");
}

function login() {
  const uname = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();

  if (!users[uname] || users[uname].password !== pass) {
    alert("Invalid credentials.");
    return;
  }

  currentUser = uname;
  document.getElementById("bank-section").classList.remove("hidden");
  document.getElementById("user").innerText = currentUser;
  alert("Logged in successfully.");
}

function logout() {
  currentUser = null;
  document.getElementById("bank-section").classList.add("hidden");
  alert("Logged out.");
}

function deposit() {
  if (!currentUser) return alert("Please login.");

  const amt = parseFloat(document.getElementById("amount").value);
  if (amt <= 0 || isNaN(amt)) return alert("Invalid amount.");

  users[currentUser].balance += amt;
  users[currentUser].transactions.push(`Deposited ₹${amt}`);
  saveUsers();
  alert("Deposit successful!");
}

function withdraw() {
  if (!currentUser) return alert("Please login.");

  const amt = parseFloat(document.getElementById("amount").value);
  if (amt <= 0 || isNaN(amt)) return alert("Invalid amount.");
  if (users[currentUser].balance < amt) return alert("Insufficient funds.");

  users[currentUser].balance -= amt;
  users[currentUser].transactions.push(`Withdrew ₹${amt}`);
  saveUsers();
  alert("Withdrawal successful!");
}

function checkBalance() {
  if (!currentUser) return alert("Please login.");

  const balance = users[currentUser].balance;
  document.getElementById("output").innerText = `Current Balance: ₹${balance}`;
}

function viewTransactions() {
  if (!currentUser) return alert("Please login.");

  const txns = users[currentUser].transactions;
  document.getElementById("output").innerText = "Transaction History:\n" + txns.join("\n");
}

function transfer() {
  if (!currentUser) return alert("Please login.");

  const receiver = document.getElementById("transferTo").value.trim();
  const amt = parseFloat(document.getElementById("transferAmount").value);

  if (!receiver || isNaN(amt) || amt <= 0) {
    alert("Enter valid recipient and amount.");
    return;
  }

  if (!users[receiver]) {
    alert("Recipient does not exist.");
    return;
  }

  if (users[currentUser].balance < amt) {
    alert("Insufficient balance.");
    return;
  }

  users[currentUser].balance -= amt;
  users[receiver].balance += amt;

  users[currentUser].transactions.push(`Transferred ₹${amt} to ${receiver}`);
  users[receiver].transactions.push(`Received ₹${amt} from ${currentUser}`);

  saveUsers();
  alert("Transfer successful!");
}
