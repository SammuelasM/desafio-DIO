// Nome quant XP dps uma mensagem 

let nomeP = "Zelda"
let xpP = 1000000

if (xpP <= 1000) {
    console.log("Você é Ferro ")
}
else if (xpP <= 2000) {
    console.log("Você é Bronze ")
}
else if (xpP <= 5000) {
    console.log("Você é Prata ")
}
else if (xpP <= 7000) {
    console.log("Você é Ouro ")
}
else if (xpP <= 8000) {
    console.log("Você é Platina ")
}
else if (xpP <= 9000) {
    console.log("Você é Ascendente ")
}
else if (xpP <= 10000) {
    console.log("Você é Imortal ")
}
else if (xpP <= 10001) {
    console.log("Você é Radiante ")
}
else {
    console.log("ZEROU O JOGO ")
}   
console.log("O Heroi de nome " + nomeP + " está no nivel de " + xpP)