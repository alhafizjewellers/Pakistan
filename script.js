
async function searchReceipt(){
 const code=document.getElementById("code").value;
 const res=await fetch("data.json");
 const data=await res.json();
 const out=document.getElementById("output");
 if(data.receipts[code]){
  const r=data.receipts[code];
  out.innerHTML=`
  <p><b>Customer:</b> ${r.customer}</p>
  <p><b>Product:</b> ${r.product}</p>
  <p><b>Weight:</b> ${r.weight}</p>
  <p><b>Price:</b> ${r.price}</p>
  <p><b>Date:</b> ${r.date}</p>`;
 }else{
  out.innerHTML="No record found";
 }
}
