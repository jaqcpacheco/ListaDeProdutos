import { Card } from "./Card.js";

export function ListCards(produtos) {
  return `
    <div class="container">
      ${produtos.map((produto, index) => Card(produto, index)).join("")}
    </div>
  `;
}