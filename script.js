function createLabel(name, mobile, address, payment, amount) {

return `
<div class="header">
<div class="left-header">
<img src="logo.png.jpeg" class="logo">

<div>
<div class="company">SUPRAVAM</div>
<div class="biller">BILLER ID : 1942161711</div>
</div>

</div>
<div class="payment-top">
${payment} - ₹ ${amount}
</div>
</div>

<div class="section-title">TO</div>

<div class="customer-name">${name || ""}</div>

<div class="address">
${address ? address.replace(/\n/g, "<br>") : ""}
</div>

<div class="mobile">
Mobile : ${mobile || ""}
</div>

<div class="from">

<div class="section-title">FROM</div>

<div class="sender-name">SUPRAVAM</div>

<div class="address">
Flat No. 15, Rajdeep Apartment,<br>
Strawberry Hills, Chota Shimla<br>
Adjacent to Ayurvedic Hospital,<br>
Chota Shimla - 171002<br>
<b>Mobile : </b> 7807591999
</div>

</div>


`;
}

function generateLabels() {

const customers = [
{
name: document.getElementById("name1").value,
mobile: document.getElementById("mobile1").value,
address: document.getElementById("address1").value,
payment: document.getElementById("payment1").value,
amount: document.getElementById("amount1").value
},
{
name: document.getElementById("name2").value,
mobile: document.getElementById("mobile2").value,
address: document.getElementById("address2").value,
payment: document.getElementById("payment2").value,
amount: document.getElementById("amount2").value
},
{
name: document.getElementById("name3").value,
mobile: document.getElementById("mobile3").value,
address: document.getElementById("address3").value,
payment: document.getElementById("payment3").value,
amount: document.getElementById("amount3").value
},
{
name: document.getElementById("name4").value,
mobile: document.getElementById("mobile4").value,
address: document.getElementById("address4").value,
payment: document.getElementById("payment4").value,
amount: document.getElementById("amount4").value
}
];

for(let i=0; i<4; i++){

document.getElementById(`label${i+1}`).innerHTML =
createLabel(
customers[i].name,
customers[i].mobile,
customers[i].address,
customers[i].payment,
customers[i].amount
);

}

}