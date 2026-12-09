// Dados volante CSL ELITE PORSCHE

const nomeVereda ="Mochila Vereda 18";
const precoVereda = 3990;
const stockVereda = 8;

let quantidadeVereda =2;

const subtotalVereda =
precoVereda * quantidadeVereda;
const stockSuficienteVereda =
quantidadeVereda <= stockVereda;
const saldoVereda =
stockVereda - quantidadeVereda;

console.log("Produto:", nomeVereda);
console.log("Preço unitário:",
precoVereda /100, "€");
console.log("Quantidade:", quantidadeVereda);
console.log("Subtotal:",
subtotalVereda /100, "€");
console.log("Stock suficiente:",

stockSuficienteVereda);
console.log("Saldo:", saldoVereda);