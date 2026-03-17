// let array = ["texto1","texto2","texto3","texto4"]

// for (let index = 0; index < array.length; index++) {
// console.log(array[index]);

// }

// let listanumeros = [1, 2, 3, 4, 5, 6, 86, 54, 445, 666, 999, 224, 55, 335]

// let batata = 0
// for (let index = 0; index < listanumeros.length; index++) {
//     if (batata < listanumeros[index]) {
//         batata = listanumeros[index]
//     };

// }
// console.log(batata)

// const numeros [-10, -5, -1, 0, 2, 4, 7, 15]
// let array = []

// for (let index = 0; index < numeros.length; index++) {

// if (numeros[index] > 0) {
//     Array.push(numeros[index])
// } 

// }
// console.log(array);

// const carros = [
//   { marca: "Ford", ano: 2010 },
//   { marca: "Chevrolet", ano: 2020 },
//   { marca: "Fiat", ano: 2005 },
//   { marca: "Volkswagen", ano: 2018 },
//   { marca: "Toyota", ano: 2015 },
//   { marca: "Honda", ano: 2012 },
//   { marca: "Nissan", ano: 2019 },
//   { marca: "Hyundai", ano: 2016 },
//   { marca: "Kia", ano: 2021 },
//   { marca: "Jeep", ano: 2008 }
// ];

// for (let index = 0; index < carros.length; index++) {
//     if(carros[index].marca === "Toyota" || carros[index].marca === "Nissan" || carros[index].marca === "Honda") {
//         console.log(carros[index]);

//     }

// }

// const nomes = ["Ana", "Carlos", "Beatriz", "Daniel", "Bianca"]

// for (let index = 0; index < nomes.length; index++) {
//     if (nomes[index][0] === "B")
//         console.log(nomes[index]);

// }

// const alunos = [
//     { nome: "Ana Beatriz", genero: "Feminino", nota: 785.40, tipo_cota: "Ampla Concorrência" },
//     { nome: "Carlos Eduardo", genero: "Masculino", nota: 692.10, tipo_cota: "L1 - Escola Pública / Renda" },
//     { nome: "Juliana Silva", genero: "Feminino", nota: 710.50, tipo_cota: "L2 - Escola Pública / Renda / PPI" },
//     { nome: "Marcos Vinícius", genero: "Masculino", nota: 658.90, tipo_cota: "L5 - Escola Pública" },
//     { nome: "Fernanda Lima", genero: "Feminino", nota: 812.30, tipo_cota: "Ampla Concorrência" },
//     { nome: "Gabriel Santos", genero: "Masculino", nota: 740.00, tipo_cota: "L6 - Escola Pública / PPI" },
//     { nome: "Alex Souza", genero: "Não-binário", nota: 685.25, tipo_cota: "L1 - Escola Pública / Renda" },
//     { nome: "Larissa Rocha", genero: "Feminino", nota: 725.60, tipo_cota: "L9 - PCD / Escola Pública" },
//     { nome: "Ricardo Alves", genero: "Masculino", nota: 770.15, tipo_cota: "Ampla Concorrência" },
//     { nome: "Beatriz Costa", genero: "Feminino", nota: 699.80, tipo_cota: "L2 - Escola Pública / Renda / PPI" },
//     { nome: "Tiago Oliveira", genero: "Masculino", nota: 642.40, tipo_cota: "L13 - PCD / PPI" },
//     { nome: "Camila Pires", genero: "Feminino", nota: 805.00, tipo_cota: "Ampla Concorrência" },
//     { nome: "Davi Lucca", genero: "Masculino", nota: 674.90, tipo_cota: "L5 - Escola Pública" },
//     { nome: "Samara Vieira", genero: "Feminino", nota: 733.20, tipo_cota: "L6 - Escola Pública / PPI" },
//     { nome: "Morgana Freire", genero: "Feminino", nota: 718.45, tipo_cota: "Ampla Concorrência" }
// ];

// for (let index = 0; index < alunos.length; index++) {
//     if (alunos[index].tipo_cota === "Ampla Concorrência") {
//         alunos[index].novanota = Number((alunos[index].nota*1.1).toFixed(2))
//     }
// else if (alunos[index].tipo_cota === "L5 - Escola Pública") {
//         alunos[index].novanota = Number((alunos[index].nota*1.15).toFixed(2))
//     }
// }
// console.log(alunos);


// const alunos = [
//     { nome: "Ana", genero: "F", nota: 8.7, tipoCota: "Ampla concorrência" },
//     { nome: "João", genero: "M", nota: 7.5, tipoCota: "Escola pública" },
//     { nome: "Mariana", genero: "F", nota: 9.1, tipoCota: "Renda baixa" },
//     { nome: "Carlos", genero: "M", nota: 6.8, tipoCota: "PPI" },
//     { nome: "Fernanda", genero: "F", nota: 8.2, tipoCota: "Escola pública" },
//     { nome: "Lucas", genero: "M", nota: 5.9, tipoCota: "Renda baixa" },
//     { nome: "Beatriz", genero: "F", nota: 9.5, tipoCota: "Ampla concorrência" },
//     { nome: "Rafael", genero: "M", nota: 7.9, tipoCota: "PPI" }
//   ];



//   for (let index = 0; index < alunos.length; index++) {
//     if(alunos[index].tipoCota === "PPI") {
//         alunos[index].novaNota = Number((alunos[index].nota*1.1).toFixed(2))


//     }
//     else if (alunos[index].tipoCota === "Escola pública") {
//       alunos[index].novaNota = Number((alunos[index].nota*1.15).toFixed(2))
//     }
// }
// console.log(alunos);


// - Percorrer um array de objetos e mostrar somente os que tem preço maior que 30: 

// const produtos = [
//     { nome: "Camiseta", preco: 25.00 },
//     { nome: "Calça", preco: 35.00 },
//     { nome: "Boné", preco: 15.00 },
//     { nome: "Jaqueta", preco: 50.00 }
// ];

// for (let index = 0; index < produtos.length; index++) {
//     if (produtos[index].preco >30) {
//         console.log(produtos[index]);

//     }

// }

// ou se eu quiser apenas os nomes:
// const produtos = [
//     { nome: "Camiseta", preco: 25.00 },
//     { nome: "Calça", preco: 35.00 },
//     { nome: "Boné", preco: 15.00 },
//     { nome: "Jaqueta", preco: 50.00 }
// ];

// for (let index = 0; index < produtos.length; index++) {
//     if (produtos[index].preco >30) {
//         console.log(produtos[index].nome);

//     }

// }

// Dado o array const frutas = ["maçã", "banana", "morango", "abacaxi"], use for e if para imprimir apenas as frutas cujo nome tenha mais de 5 letras.

// const frutas = ["maçã", "banana", "morango", "abacaxi"]

// for (let index = 0; index < frutas.length; index++) {

//     if (frutas[index].length>5) {
//         console.log(frutas[index]);
//     }
// }

// Array de objetos:
// Dado:

// Use for e if para imprimir o nome apenas das pessoas maiores de 18 anos.
// const pessoas = [
//   { nome: "João", idade: 16 },
//   { nome: "Maria", idade: 22 },
//   { nome: "Pedro", idade: 19 }
// ];
// for (let index = 0; index < pessoas.length; index++) {
// if (pessoas[index].idade>18) {
//     console.log(pessoas[index]);
// }

// }

// Soma de valores em array de objetos:
// Dado:

const produtos = [
    { nome: "Camisa", preco: 50 },
    { nome: "Calça", preco: 80 },
    { nome: "Tênis", preco: 120 }
];

let total = 0;
for (let index = 0; index < produtos.length; index++) {
    total = total + produtos[index].preco

}
console.log(total)
