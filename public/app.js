const WHATSAPP_NUMBER = "91YOURNUMBER"; // Replace with your 10-digit number including 91
const products = [
 {id:"mini",name:"Mini Joy Box",price:299,desc:"Teddy, chocolates, scrunchie, keychain & message card.",tag:"LITTLE JOY",img:"https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=800&q=85"},
 {id:"birthday",name:"Birthday Surprise",price:499,desc:"A birthday-ready box with sweet treats and a little bouquet.",tag:"BESTSELLER",img:"https://images.unsplash.com/photo-1513883049090-d0b7439799bf?auto=format&fit=crop&w=800&q=85"},
 {id:"bouquet",name:"Chocolate Bouquet",price:399,desc:"A pretty bouquet of chocolates, flowers and a message tag.",tag:"SWEET PICK",img:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=85"},
 {id:"love",name:"Love Story Box",price:699,desc:"A keepsake surprise with photos, treats and thoughtful details.",tag:"MADE FOR TWO",img:"https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=85"},
 {id:"festive",name:"Festive Celebration Box",price:999,desc:"A festive hamper with candles, chocolates and decorations.",tag:"CELEBRATE",img:"https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=800&q=85"}
];
let cart = JSON.parse(localStorage.getItem("tgs-cart") || "[]");
const $ = s => document.querySelector(s);
const money = n => "₹" + Number(n).toLocaleString("en-IN");
function save(){localStorage.setItem("tgs-cart",JSON.stringify(cart));renderCart()}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function renderProducts(){
 $("#product-grid").innerHTML=products.map(p=>`<article class="product-card"><span class="tag">${p.tag}</span><img src="${p.img}" alt="${p.name}" loading="lazy"><div class="product-info"><div class="product-meta"><h3>${p.name}</h3><span class="product-price">${money(p.price)}</span></div><p>${p.desc}</p><button class="add-button" data-add="${p.id}">Add to bag +</button></div></article>`).join("");
}
function addItem(item){const found=cart.find(x=>x.id===item.id);if(found)found.qty++;else cart.push({...item,qty:1});save();toast(item.name+" added to your bag ♡")}
function renderCart(){
 $("#cart-count").textContent=cart.reduce((s,x)=>s+x.qty,0);
 $("#cart-subtotal").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));
 $("#cart-items").innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><div><h4>${x.name}</h4><small>${x.custom?x.details:"A thoughtful little surprise"}</small><div class="quantity"><button data-qty="${x.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${x.id}" data-delta="1">+</button><button class="remove" data-remove="${x.id}">Remove</button></div></div><div class="line-price">${money(x.price*x.qty)}</div></div>`).join(""):`<div class="empty-cart">Your bag is waiting for a little joy ♡</div>`;
}
function openCart(){$("#cart-drawer").classList.add("open");$("#overlay").classList.add("show");$("#cart-drawer").setAttribute("aria-hidden","false")}
function closeCart(){$("#cart-drawer").classList.remove("open");$("#overlay").classList.remove("show");$("#cart-drawer").setAttribute("aria-hidden","true")}
function orderText(extra=""){
 const lines=cart.map(x=>`${x.name} x ${x.qty} - ${money(x.price*x.qty)}${x.custom?" ("+x.details+")":""}`).join("\n");
 const total=cart.reduce((s,x)=>s+x.price*x.qty,0);
 return `Hello The Gift Story! I'd like to place an order:\n${lines}\nSubtotal: ${money(total)}${extra}`;
}
function whatsappOrder(extra=""){if(!cart.length){toast("Please add a gift to your bag first.");return}if(WHATSAPP_NUMBER.includes("YOURNUMBER")){toast("Add your WhatsApp number in app.js first.");return}window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderText(extra))}`,"_blank")}
$("#product-grid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>x.id===b.dataset.add);addItem(p)});
$("#open-cart").onclick=openCart;$("#close-cart").onclick=closeCart;$("#overlay").onclick=closeCart;
$("#cart-items").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){const item=cart.find(x=>x.id===q.dataset.qty);item.qty+=Number(q.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);save()}if(r){cart=cart.filter(x=>x.id!==r.dataset.remove);save()}});
function customPrice(){let total=Number($("#custom-box").selectedOptions[0].dataset.price);document.querySelectorAll('#custom-form input[type="checkbox"]:checked').forEach(x=>total+=Number(x.dataset.price));$("#custom-total").textContent=money(total);return total}
$("#custom-form").addEventListener("change",customPrice);
$("#custom-form").addEventListener("submit",e=>{e.preventDefault();const box=$("#custom-box").value;const chosen=[...document.querySelectorAll('#custom-form input[type="checkbox"]:checked')].map(x=>x.value);const note=$("#custom-message").value.trim();if(!chosen.length){toast("Choose at least one treat for your hamper.");return}const details=[box,...chosen,note?`Note: ${note}`:""].filter(Boolean).join(", ");addItem({id:"custom-"+Date.now(),name:"Custom Gift Hamper",price:customPrice(),custom:true,details});$("#custom-form").reset();customPrice();openCart()});
$("#whatsapp-button").onclick=()=>whatsappOrder();
$("#custom-whatsapp").href=WHATSAPP_NUMBER.includes("YOURNUMBER")?"#":`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello! I'd like to discuss a customised gift hamper.")}`;
$("#checkout-button").onclick=()=>{if(!cart.length){toast("Your bag is empty.");return}closeCart();$("#checkout-modal").classList.add("show");$("#checkout-modal").setAttribute("aria-hidden","false")};
$("#close-checkout").onclick=()=>{$("#checkout-modal").classList.remove("show");$("#checkout-modal").setAttribute("aria-hidden","true")};
$("#checkout-form").addEventListener("submit",async e=>{
 e.preventDefault();
 const customer={name:$("#customer-name").value.trim(),phone:$("#customer-phone").value.trim(),address:$("#customer-address").value.trim()};
 const amount=cart.reduce((s,x)=>s+x.price*x.qty,0);
 try{
  const response=await fetch("/api/create-order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({amount,customer,items:cart})});
  if(!response.ok)throw new Error("Payment server is not configured yet.");
  const data=await response.json();
  if(!data.keyId||!data.orderId)throw new Error("Payment setup incomplete.");
  const rzp=new Razorpay({key:data.keyId,amount:data.amount,currency:"INR",name:"The Gift Story",description:"Gift hamper order",order_id:data.orderId,prefill:{name:customer.name,contact:customer.phone},notes:{address:customer.address},theme:{color:"#853b59"},handler:async function(result){
    const verify=await fetch("/api/verify-payment",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...result,customer,items:cart})});
    if(!verify.ok){toast("Payment verification pending. Please contact us.");return}
    cart=[];save();$("#checkout-modal").classList.remove("show");toast("Payment successful. Thank you! ♡");
  }});
  rzp.open();
 }catch(err){toast("Online payment setup pending. You can place this order through WhatsApp.");console.warn(err)}
});
$("#year").textContent=new Date().getFullYear();
renderProducts();renderCart();customPrice();