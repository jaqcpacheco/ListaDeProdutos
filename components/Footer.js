export function Footer(total, quantidade) {
  return `
    <footer>
      🛒 ${quantidade} itens | Total: R$ ${total}
    </footer>
  `;
}