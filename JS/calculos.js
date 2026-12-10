// Variáveis

const nomeVolante = "Volante CSL ELITE PORSCHE VISION GT";
const precoVolante = 34999;
let stockVolante = 8;
let quantidadePorsche = 3;

const nomePedaisInverted = "Pedais CLUBSPORT V3 INVERTED";
const precoPedaisInverted = 44999;
let stockPedaisInverted = 5;
let quantidadeClubsport = 2;

const nomePedaisPodium = "Pedais PODIUM SPORT";
const precoPedaisPodium = 59999;
let stockPedaisPodium = 4;
let quantidadePodium = 1;

const nomeSeletor = "Seletor CLUBSPORT SHIFTER SQ V1.5";
const precoSeletor = 29999;
let stockSeletor = 6;
let quantidadeShifter = 2;

const nomeStreamDeck = "STREAM DECK+";
const precoStreamDeck = 17999;
let stockStreamDeck = 10;
let quantidadeStream = 4;


// Cálculos da encomenda
const subtotalVolante =
    precoVolante * quantidadePorsche;
const stockSuficienteVolante =
    quantidadePorsche <= stockVolante;
const saldoVolante =
    stockVolante - quantidadePorsche;

const subtotalPedaisInverted =
    precoPedaisInverted * quantidadeClubsport;
const stockSuficientePedaisInverted =
    quantidadeClubsport <= stockPedaisInverted;
const saldoPedaisInverted =
    stockPedaisInverted - quantidadeClubsport;

const subtotalPedaisPodium =
    precoPedaisPodium * quantidadePodium;
const stockSuficientePedaisPodium =
    quantidadePodium <= stockPedaisPodium;
const saldoPedaisPodium =
    stockPedaisPodium - quantidadePodium;

const subtotalSeletor =
    precoSeletor * quantidadeShifter;
const stockSuficienteSeletor =
    quantidadeShifter <= stockSeletor;
const saldoSeletor =
    stockSeletor - quantidadeShifter;

const subtotalStreamDeck =
    precoStreamDeck * quantidadeStream;
const stockSuficienteStreamDeck =
    quantidadeStream <= stockStreamDeck;
const saldoStreamDeck =
    stockStreamDeck - quantidadeStream;

const totalUnidades =
    quantidadePorsche +
    quantidadeClubsport +
    quantidadePodium +
    quantidadeShifter +
    quantidadeStream;

const totalEncomenda =
    subtotalVolante +
    subtotalPedaisInverted +
    subtotalPedaisPodium +
    subtotalSeletor +
    subtotalStreamDeck;


// Atualizar o stock após venda
stockVolante = saldoVolante;
stockPedaisInverted = saldoPedaisInverted;
stockPedaisPodium = saldoPedaisPodium;
stockSeletor = saldoSeletor;
stockStreamDeck = saldoStreamDeck;


// Proposta 1 — SIM RACING PACK
const quantidadeVolanteRacingPack = 1;
const quantidadePedaisRacingPack = 1;

const subtotalVolanteRacingPack =
    precoVolante;
const subtotalPedaisRacingPack =
    precoPedaisInverted;

const totalRacingPack =
    subtotalVolanteRacingPack +
    subtotalPedaisRacingPack -
    9999;

const stockSuficienteVolanteRacingPack =
    quantidadeVolanteRacingPack <= stockVolante;
const stockSuficientePedaisRacingPack =
    quantidadePedaisRacingPack <= stockPedaisInverted;

const saldoVolanteRacingPack =
    stockVolante - quantidadeVolanteRacingPack;
const saldoPedaisRacingPack =
    stockPedaisInverted - quantidadePedaisRacingPack;


// Proposta 2 — ADD-ONS
const quantidadePedaisPodiumAddOns = 1;
const quantidadeSeletorAddOns = 1;

const subtotalPedaisPodiumAddOns =
    precoPedaisPodium;
const subtotalSeletorAddOns =
    precoSeletor;

const totalAddOns =
    subtotalPedaisPodiumAddOns +
    subtotalSeletorAddOns -
    10000;

const stockSuficientePedaisPodiumAddOns =
    quantidadePedaisPodiumAddOns <= stockPedaisPodium;
const stockSuficienteSeletorAddOns =
    quantidadeSeletorAddOns <= stockSeletor;

const saldoPedaisPodiumAddOns =
    stockPedaisPodium - quantidadePedaisPodiumAddOns;
const saldoSeletorAddOns =
    stockSeletor - quantidadeSeletorAddOns;


// Comparação das propostas
const diferencaPropostas =
    Math.abs(totalRacingPack - totalAddOns);

const racingPackMaisEconomico =
    totalRacingPack < totalAddOns;

const propostasMesmoPreco =
    totalRacingPack === totalAddOns;


// Resumo da encomenda
console.log("ENCOMENDA");
console.log(nomeVolante, "Preço:", (precoVolante / 100).toFixed(2), "€");
console.log("Quantidade:", quantidadePorsche);
console.log("Subtotal:", (subtotalVolante / 100).toFixed(2), "€");
console.log("Stock suficiente:", stockSuficienteVolante);
console.log("Stock após a venda:", stockVolante, '\n');

console.log(nomePedaisInverted, "Preço:", (precoPedaisInverted / 100).toFixed(2), "€");
console.log("Quantidade:", quantidadeClubsport);
console.log("Subtotal:", (subtotalPedaisInverted / 100).toFixed(2), "€");
console.log("Stock suficiente:", stockSuficientePedaisInverted);
console.log("Stock após a venda:", stockPedaisInverted, '\n');

console.log(nomePedaisPodium, "Preço:", (precoPedaisPodium / 100).toFixed(2), "€");
console.log("Quantidade:", quantidadePodium);
console.log("Subtotal:", (subtotalPedaisPodium / 100).toFixed(2), "€");
console.log("Stock suficiente:", stockSuficientePedaisPodium);
console.log("Stock após a venda:", stockPedaisPodium, '\n');

console.log(nomeSeletor, "Preço:", (precoSeletor / 100).toFixed(2), "€");
console.log("Quantidade:", quantidadeShifter);
console.log("Subtotal:", (subtotalSeletor / 100).toFixed(2), "€");
console.log("Stock suficiente:", stockSuficienteSeletor);
console.log("Stock após a venda:", stockSeletor, '\n');

console.log(nomeStreamDeck, "Preço:", (precoStreamDeck / 100).toFixed(2), "€");
console.log("Quantidade:", quantidadeStream);
console.log("Subtotal:", (subtotalStreamDeck / 100).toFixed(2), "€");
console.log("Stock suficiente:", stockSuficienteStreamDeck);
console.log("Stock após a venda:", stockStreamDeck, '\n');

console.log("Total de unidades:", totalUnidades);
console.log("Total da encomenda:", (totalEncomenda / 100).toFixed(2), "€", '\n');

console.log("\nCAMPANHA");
console.log("Total Sim Racing Pack:", (totalRacingPack / 100).toFixed(2), "€");
console.log("Total ADD-ONS:", (totalAddOns / 100).toFixed(2), "€");
console.log("Diferença entre propostas:", (diferencaPropostas / 100).toFixed(2), "€");
console.log("Sim Racing Pack é mais económica:", racingPackMaisEconomico);
console.log("As propostas têm o mesmo preço:", propostasMesmoPreco, '\n');

console.log("")