function ladrao(carteira) {
    const alvo = 150;

    for (let i = 0; i < carteira.length; i++) {
        for( let j = i + 1; j < carteira.length; j++){
            if (carteira[i] + carteira[j] === alvo){
                return true;
            }
        }
    }
    return false
}

console.log(ladrao([10, 20, 50, 70, 80, 100, 150]));
console.log(ladrao([5, 25, 50, 100, 200]));
console.log(ladrao([1, 2, 3, 147, 148, 149]));
console.log(ladrao([75]));
console.log(ladrao([150]));
console.log(ladrao([]));