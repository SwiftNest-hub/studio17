let cart =
JSON.parse(localStorage.getItem("cart")) || [];

function saveCart(){

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

}

function addToCart(name,price){

const product=
cart.find(item=>item.name===name);

if(product){

product.quantity++;

}

else{

cart.push({

name:name,

price:price,

quantity:1

});

}

saveCart();

updateCartCount();

}

function updateCartCount(){

const count=
cart.reduce(
(total,item)=>total+item.quantity,
0
);

const badge=
document.getElementById("cartCount");

if(badge){

badge.innerText=count;

}

}

function displayCart(){

const table=
document.getElementById("cartItems");

const subtotalElement=
document.getElementById("subtotal");

if(!table) return;

table.innerHTML="";

let subtotal=0;

cart.forEach((item,index)=>{

subtotal+=item.price*item.quantity;

table.innerHTML+=`

<tr>

<td>${item.name}</td>

<td>GH₵${item.price}</td>

<td>${item.quantity}</td>

<td>GH₵${item.price*item.quantity}</td>

<td>

<button onclick="removeItem(${index})">

X

</button>

</td>

</tr>

`;

});

subtotalElement.innerHTML=subtotal.toFixed(2);

}

function removeItem(index){

cart.splice(index,1);

saveCart();

displayCart();

updateCartCount();

}

displayCart();

updateCartCount();

const checkoutForm =
document.getElementById("checkoutForm");

if(checkoutForm){

checkoutForm.addEventListener("submit",function(e){

e.preventDefault();

const name =
document.getElementById("customerName").value;

const phone =
document.getElementById("customerPhone").value;

const address =
document.getElementById("customerAddress").value;

let message =
`Hello Studio17 Braids

NEW ORDER

Customer:
${name}

Phone:
${phone}

Address:
${address}

Products:

`;

let subtotal=0;

cart.forEach(item=>{

message +=
`${item.name}
x${item.quantity}
- GH₵${item.price*item.quantity}

`;

subtotal +=
item.price*item.quantity;

});

message +=
`\nSubtotal:
GH₵${subtotal}`;

const whatsapp =
"233245138854";

window.open(

`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,

"_blank"

);

});
}