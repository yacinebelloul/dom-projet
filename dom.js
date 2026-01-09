var plusbtns = document.querySelectorAll(".fa-plus-circle");
var minusbtns = document.querySelectorAll(".fa-minus-circle");
var deletebtns = document.querySelectorAll(".fa-trash-alt");
var likebtns = document.querySelectorAll(".fa-heart");

plusbtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    var quantityElement = btn.parentElement.querySelector(".quantity");
    var quantity = parseInt(quantityElement.innerText);
    quantityElement.innerText = quantity + 1;
    updateTotal();
  });
});
minusbtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    var quantityElement = btn.parentElement.querySelector(".quantity");
    var quantity = parseInt(quantityElement.innerText);
    if (quantity > 0) {
      quantityElement.innerText = quantity - 1;
      updateTotal();
    }
  });
});
deletebtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    var productElement = btn.closest(".card");
    productElement.remove();
    updateTotal();
  });
});
likebtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    btn.classList.toggle("liked");
  });
});

function updateTotal() {
  let total = 0;
  const cards = document.querySelectorAll(".card");
  console.log(cards);
  const totalPriceElement = document.querySelector(".total");

  cards.forEach(card => {
    let unitPrice = card.querySelector(".unit-price").innerText;
    console.log(unitPrice);
    let quantity = card.querySelector(".quantity").innerText;
    console.log(quantity);
    unitPrice = parseFloat(unitPrice);
    quantity = parseInt(quantity);

    total += unitPrice * quantity;
  });
  console.log(total);

  totalPriceElement.innerText = total + " $";
}
document.querySelectorAll(".fa-plus-circle").forEach(btn => {
  btn.addEventListener("click", function () {
    const card = btn.closest(".card");
    const quantity = card.querySelector(".quantity");

    quantity.innerText++;
    card.classList.add("active");

    updateTotal();
  });
});
const themes = ["theme-1", "theme-2", "theme-3"];
let index = 0;

document.addEventListener("click", () => {
  document.body.classList.remove(themes[index]);
  index = (index + 1) % themes.length;
  document.body.classList.add(themes[index]);
});
