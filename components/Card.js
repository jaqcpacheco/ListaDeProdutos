export function Card(produto, index) {
  return `
    <div class="card">
      <img src="${produto.imagem}" class="card-img" />
      
      <div class="card-content">
        <h3>${produto.nome}</h3>
        <p class="price">R$ ${produto.preco}</p>
        <button onclick="adicionar(${index})">Adicionar</button>
      </div>
    </div>
  `;
}