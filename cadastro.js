/* Criando as variáveis e solicitando os dados ao usuário*/
let nome = prompt("Qual é o seu nome?");
let idade = prompt("Qual é a sua idade?");
let cidade = prompt("Em qual cidade você mora?");

/* Exibindo a mensagem formatada no console*/
console.log(`--- Ficha Cadastral ---`);
console.log(`Nome: ${nome}`);
console.log(`Idade: ${idade} anos`);
console.log(`Cidade: ${cidade}`);

/* Exibindo um resumo para o usuário via alerta */
alert(`Olá, ${nome}! Você tem ${idade} anos e mora em ${cidade}.`);