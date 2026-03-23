import { produtos } from "./data.js";
import { Header } from "./components/Header.js";
import { Footer } from "./components/Footer.js";
import { ListCards } from "./components/ListCards.js";

let carrinho = [];

const app = document.getElementById("app");


window.adicionar = function(index) {
  carrinho.push(produtos[index]);
  render();
};

function calcularTotal() {
  return carrinho.reduce((acc, item) => acc + item.preco, 0);
}

function render() {
  const total = calcularTotal();
  const quantidade = carrinho.length;

  app.innerHTML = `
    ${Header()}
    ${ListCards(produtos)}
    ${Footer(total, quantidade)}
  `;
}

render();