
function login(){
 if(document.getElementById("pass").value==="admin123"){
  document.getElementById("panel").style.display="block";
 }else{alert("Wrong password")}
}
async function addReceipt(){
 const res=await fetch("data.json");
 const data=await res.json();
 data.receipts[rcode.value]={
  customer:customer.value,
  product:product.value,
  weight:weight.value,
  price:price.value,
  date:date.value
 };
 alert("Demo only: real saving needs backend");
}
