 function calcularValorDaCompra(valor, desconto) {
    const ValorDaCompraComDesconto = (valor - (desconto/100))
    return ValorDaCompraComDesconto;
 }

 function calcularValorDesconto(valor, desconto) {
    //calcular somente valor de desconto 
    const valorDoDesconto = (valor * (desconto/100))

    return valorDoDesconto;
 }

module.exports = {
    calcularValorDesconto
 };