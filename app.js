// ArrowDynamic Paper Aviation starter storefront.
// Replace sample products/prices with your real aircraft before publishing.
const products = [
  {id:"AD-01",name:"Raptor",type:"Fighter",price:8.00,method:"Folded design",difficulty:"Beginner",description:"A sleek fighter-inspired paper aircraft for your first flight."},
  {id:"AD-02",name:"Blackbird",type:"Glider",price:12.00,method:"Glue-assembled",difficulty:"Intermediate",description:"A long, streamlined reconnaissance-inspired display and flying model."},
  {id:"AD-03",name:"Phantom",type:"Experimental",price:10.00,method:"Fold + glue",difficulty:"Intermediate",description:"A delta-wing experimental design with a distinctive silhouette."}
];
let cart = JSON.parse(localStorage.getItem("arrowdynamic-cart") || "[]");
let activeFilter = "All";

const money = n => "$" + n.toFixed(2);
function saveCart(){ localStorage.setItem("arrowdynamic-cart", JSON.stringify(cart)); renderCart(); }
function renderProducts(){
  const list = document.getElementById("products");
  const shown = activeFilter === "All" ? products : products.filter(p=>p.type===activeFilter);
  list.innerHTML = shown.map(p=>`
    <article class="product-card">
      <div class="product-art"><span class="model-tag">${p.id} / ${p.type.toUpperCase()}</span></div>
      <div class="product-info">
        <div class="product-top"><h3>${p.name}</h3><span class="price">${money(p.price)}</span></div>
        <p>${p.description}</p>
        <div class="product-meta">${p.method} &nbsp; • &nbsp; ${p.difficulty}</div>
        <button class="add-button" data-add="${p.id}">ADD TO HANGAR +</button>
      </div>
    </article>`).join("");
  list.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>addToCart(btn.dataset.add)));
}
function addToCart(id){
  const item=cart.find(x=>x.id===id);
  if(item)item.qty++; else cart.push({id,qty:1});
  saveCart();
}
function renderCart(){
  const host=document.getElementById("cart-items");
  const count=cart.reduce((n,x)=>n+x.qty,0);
  document.getElementById("cart-count").textContent=count;
  const total=cart.reduce((sum,x)=>sum+products.find(p=>p.id===x.id).price*x.qty,0);
  document.getElementById("cart-total").textContent=money(total);
  if(!cart.length){host.innerHTML='<p class="empty-cart">Your hangar is empty. Add an aircraft to get started.</p>';return;}
  host.innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><span><strong>${p.name}</strong> <span class="muted">(${p.id}) × ${x.qty}</span></span><strong>${money(p.price*x.qty)}</strong><button data-remove="${p.id}" aria-label="Remove ${p.name}">REMOVE</button></div>`}).join("");
  host.querySelectorAll("[data-remove]").forEach(btn=>btn.addEventListener("click",()=>{cart=cart.filter(x=>x.id!==btn.dataset.remove);saveCart();}));
}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");activeFilter=btn.dataset.filter;renderProducts();
}));
document.getElementById("clear-cart").addEventListener("click",()=>{cart=[];saveCart();});
document.getElementById("paypal-checkout").addEventListener("click",()=>{
  const message=document.getElementById("checkout-message");
  if(!cart.length){message.textContent="Your cart is empty. Add an aircraft first.";return;}
  message.textContent="Your PayPal checkout is not connected yet. Next, a parent or guardian can help set up the PayPal Business account and connect a secure PayPal checkout. This demo does not take payments or collect card details.";
});
renderProducts();renderCart();
