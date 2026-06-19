let nome = prompt(`Nome aluno`);
let nota1 = parseFloat(prompt("Nota 1"));
let nota2 = parseFloat(prompt("Nota 2"));
let nota3 = parseFloat(prompt("Nota 3"));
let media = (nota1 + nota2 + nota3) /3;
 
if (media >= 7) {
    console.log("Aprovado");
} else if (media >= 5) {
    console.log("Recuperação");
}
 
 else if (media < 5) {
    console.log("Reprovado");
}
 