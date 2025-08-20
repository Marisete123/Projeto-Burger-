const list = document.querySelector("ul");
const buttonShowAll = document.querySelector(".show-all");
const buttonMapAll = document.querySelector(".map-all");
const SumAll = document.querySelector(".sum-all");
const filterAll = document.querySelector(".filter-all");

function formatCurrency(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}



function ShowAll(productsArray) {
  let mYLi = ""
  productsArray.forEach((product) => {

   mYLi += `
  <li>
    <img src="${product.src}" alt="${product.name}">
    <p>${product.name}</p>   <!-- Faltava essa linha -->
    <p class="item-price">${formatCurrency(product.price)}</p>
  </li>
`;

  });

  list.innerHTML = mYLi;
}
function mapAllItems() {
  const newPrices = menuOptions.map((product) => ({
    ...product,
    price: product.price * 0.9
  }));
  ShowAll(newPrices);

}

function SumAllItems() {
  const totalValue = menuOptions.reduce((acc, curr) => acc + curr.price, 0);

  list.innerHTML = `
    <li>
      <p>O valor total dos itens é R$: ${formatCurrency(totalValue)}</p>
    </li>
  `;
}

function filterAllItems() {
  const filterJustVegan = menuOptions.filter((product) => Boolean(product.vegan));
  ShowAll(filterJustVegan);
}

buttonShowAll.addEventListener("click", () => ShowAll(menuOptions));
buttonMapAll.addEventListener("click", mapAllItems)
SumAll.addEventListener("click", SumAllItems)
filterAll.addEventListener("click", filterAllItems)
