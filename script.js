// task 1
const user = {
  name: "Ivan",
  age: 20,
  hobby: "football",
  premium: true
};

user.mood = "happy";

user.hobby = "skydiving";

user.premium = false;

for (const key of Object.keys(user)) {
  console.log(key + ":" + user[key]);
}

// task 2
function countProps(obj) {
  return Object.keys(obj).length;
}

console.log(countProps(user));

// task 3
function findBestEmployee(employees) {
  let bestName = "";
  let Tasks = 0;

  for (const name in employees) {
    if (employees[name] > Tasks) {
      Tasks = employees[name];
      bestName = name;
    }
  }

  return bestName;
}

const employees = {
  Ivan: 10,
  Petro: 23,
  Olena: 18,
  Max: 6
};

console.log(findBestEmployee(employees));

// task 4
function countTotalSalary(employees) {
  let total = 0;

  for (const name in employees) {
    total += employees[name];
  }

  return total;
}

const salaries = {
  Ivan: 1000,
  Petro: 2000,
  Olena: 1500,
  Max: 2001
};

console.log(countTotalSalary(salaries));

// task 5
function getAllPropValues(arr, prop) {
  const values = [];

  for (const obj of arr) {
    if (prop in obj) {
      values.push(obj[prop]);
    }
  }

  return values;
}

const products = [
  { name: "Apple", price: 30 },
  { name: "Banana", price: 20 },
  { name: "Orange", price: 25 }
];

console.log(getAllPropValues(products, "name"));

// task 6
function calculateTotalPrice(allProducts, productName) {
  for (const product of allProducts) {
    if (product.name === productName) {
      return product.price * product.quantity;
    }
  }
  return 0;
}

const goods = [
  { name: "Apple", price: 30, quantity: 4 },
  { name: "Banana", price: 20, quantity: 6 }
];

console.log(calculateTotalPrice(goods, "Apple"));