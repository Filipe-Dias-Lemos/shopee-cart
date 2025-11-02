//Quais ações meu carrinho pode fazer?

//Cassos de uso:
//Adicionar itens
async function addItem(userCart, item) {
  userCart.push(item);

}
//Calcular o valor total do carrinho
async function calculateTotal(userCart) {
  console.log("\nShopee Cart total is:");
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
  console.log(`🛒Total: R$${result}`);
}
//Deletar item do carrinho
async function deleteItem(userCart, itemName) {
  const index = userCart.findIndex((item) => item.name === itemName);
  if (index !== -1) {
    userCart.splice(index, 1);
  }
}
//Remover uma unidade de item
async function removeItem(userCart, item) {
  //Encontrar o indice do item
  const indexFound = userCart.findIndex((p) => p.name === item.name);
  //Caso não encontre o item, retornar
  if(indexFound === -1){
    console.log(`Item ${item.name} not found in cart.`);
    return;
  };
  //Item maior que 1, subtrair 1 da quantidade, item = 1 deletar item
  if(userCart[indexFound].quantity > 1){
    userCart[indexFound].quantity -= 1;
    return;
  } 
  
  if (userCart[indexFound].quantity === 1){
    userCart.splice(indexFound, 1);
    return;
  }
}

async function displayCart(userCart) {
  console.log('\nShopee cart list:');
  userCart.forEach((item, index) => {
    console.log(`${index + 1}. ${item.name} - R$${item.price} | ${item.quantity}X | Subtotal: R$${item.subtotal()}`);
  })
}

export {addItem, calculateTotal, deleteItem, removeItem, displayCart};