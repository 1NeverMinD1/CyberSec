// npm init -y
// npm install eslint --save-dev
// npx eslint --init

// npx eslint app.js

const fs = require("fs");

var usersCache = [];

function getUsers() {
  const data = fs.readFileSync("users.json", "utf-8");
  return JSON.parse(data);
}

function saveUsers(users) {
  fs.writeFileSync("users.json", JSON.stringify(users));
}

function addUser(user) {
  let users = getUsers();

  if (user.name == "" || user.name == null) {
    console.log("Invalid name");
    return;
  }

  users.push(user);
  saveUsers(users);
}

function findUser(name) {
  let users = getUsers();

  for (let i = 0; i < users.length; i++) {
    if (users[i].name == name) {
      return users[i];
    }
  }

  return null;
}

function deleteUser(name) {
  //убрать
  let users = getUsers();
  users = users.filter((u) => u.name != name);
  saveUsers(users);
}

function printAdminUsers() {
  for (user of getUsers()) {
    if (user.age > 18) {
      console.log(user.name);
    }
  }
}

function unusedFunction() {
  console.log("Hello");
}

console.log("Starting app...");

addUser({ name: "Alex", age: 25 });
printAdminUsers();
