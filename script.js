function signup() {

  let user = document.getElementById("signupuser").value;
  let pass = document.getElementById("signuppass").value;

  // VALIDATION

  if (user === "" || pass === "") {
document.getElementById("msg").innerText ="Fill All Fields";
 return;
  }

if (!user.includes("@") || !user.includes(".com")) {
document.getElementById("msg").innerText ="Invalid Email";
 return;
  }

  if (pass.length < 6) {
document.getElementById("msg").innerText ="Password Must Be Minimum 6 Characters";
return;
  }

  // STORE DATA

  localStorage.setItem("username", user);
  localStorage.setItem("password", pass);
document.getElementById("msg").innerText =
    "Signup Successful!";
document.getElementById("pages").style.display = "none";
}

function login() {

  let user = document.getElementById("loginuser").value;
  let pass = document.getElementById("loginpass").value;

  let storedUser = localStorage.getItem("username");
  let storedPass = localStorage.getItem("password");

  if (user === storedUser && pass === storedPass) {
let now = new Date().toLocaleString();
localStorage.setItem("loginTime", now);
document.getElementById("pages").style.display = "none";
document.getElementById("msg").innerText ="Login Successful : " + now;
  }
 else {
document.getElementById("msg").innerText ="Invalid Login!";
  }
}

// SALE TIMER

let endTime =
  new Date().getTime() + (2 * 24 * 60 * 60 * 1000);

let interval = setInterval(function () {
let now = new Date().getTime();
let remaining = endTime - now;
let days =Math.floor(remaining / (1000 * 60 * 60 * 24));
let hours =Math.floor((remaining % (1000 * 60 * 60 * 24))/ (1000 * 60 * 60));
let minutes =Math.floor((remaining % (1000 * 60 * 60))/ (1000 * 60));
let seconds =Math.floor((remaining % (1000 * 60)) / 1000);

  document.getElementById("timer").innerText =days + "d " +hours + "h " +minutes + "m " +seconds + "s";


  if (remaining < 0) {
clearInterval(interval);
document.getElementById("timer").innerText ="Sale Ended!";
  }
}, 1000);

// PRODUCTS

let products = [

  {
    propertyImage: "./images/smartwatch.jpg",
    propertyName: "Smart Watch",
    Price: 5000,
    instock: true
  },

  {
    propertyImage: "./images/ladies bag.webp",
    propertyName: "Ladies Handbag",
    Price: 2000,
    instock: false
  },

  {
    propertyImage: "./images/iphone.jpg",
    propertyName: "Iphone",
    Price: 80000,
    instock: true
  },

  {
    propertyImage: "./images/laptop.jpg",
    propertyName: "Dell 16",
    Price: 70000,
    instock: true
  },

  {
    propertyImage: "./images/earbuds.jpg",
    propertyName: "JBL Earbuds",
    Price: 8500,
    instock: false
  }

];

// CART

let count = 0;
let total = 0;

// DISPLAY PRODUCTS

let container =document.getElementById("container");


for (let i = 0; i < products.length; i++) {

  container.innerHTML += `
  <div class="bg-white rounded-2xl shadow-lg p-5 m-5 flex flex-col hover:scale-105 duration-300">

    <img
      src="${products[i].propertyImage}"
      class="w-full h-48 object-cover rounded-xl"
    >

    <h3 class="text-2xl font-bold mt-3">
      ${products[i].propertyName}
    </h3>

    <p class="text-xl text-indigo-600 font-bold mt-2">
      ₹${products[i].Price}
    </p>

    <p class="mt-2 font-semibold
      ${products[i].instock ? 'text-green-600' : 'text-red-600'}">

      ${products[i].instock ? 'Available' : 'Out Of Stock'}

    </p>

    <button onclick="addToCart(
      '${products[i].propertyName}',
      ${products[i].instock},
      ${products[i].Price}
      )"
      class="bg-indigo-600 text-white px-5 py-2 rounded-lg mt-4 hover:bg-indigo-700 duration-300 w-full"
    > Add To Cart</button>

  </div>

  `;
}

// ADD TO CART

function addToCart(name, instock, price) {

  if (!instock) {

    alert("This Product Is Out Of Stock");

    return;
  }

  count++;
  total += price;

  document.getElementById("cartcount").innerText =count;
 document.getElementById("total").innerText =total;

  // CREATE CART ITEM

  let cart = document.getElementById("cartitems");

  cart.innerHTML += `

  <div id="${name}" class="flex justify-between items-center border-b py-3">

    <div><h3 class="text-xl font-bold">${name}</h3>
    <p>₹${price}</p>
    </div>

    <button

      onclick="removeItem('${name}', ${price})"

      class="bg-red-500 text-white px-4 py-2 rounded-lg"

    > Remove </button>

  </div>

  `;

  alert(name + " Added To Cart");
}
function removeItem(name, price) {

  let item = document.getElementById(name);

  item.remove();

  count--;
  total -= price;

  document.getElementById("cartcount").innerText =count;
document.getElementById("total").innerText =total;

  alert(name + " Removed From Cart");
}