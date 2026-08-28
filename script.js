/*
A) Receber o valor inserido pelo usuário

B e D) Validação do valor
se (valor == 1.00)
 	retorna 30 minutos
	
se não (valor > 1.00 || valor == 1.75)
	retorna 60 minutos
se não (valor > 1.75 || valor == 3.00)
	retorna 120 minutos (tempo máximo permitido)
 
se não
	retorna "Valor insuficiente".

C) Calcular o tempo e valor, se houver troco
valor = 5, valor digitado durou 120 minutos, houve troco de 2 reais!
*/


//Organização de Classes

//1 - Classe Parquímetro: 

    //A - Responsável por manipular o pagamento do parquímetro
class Parquimetro{
    //paremetros
    constructor(){        
        this.pagamento = 0;//Toda o parquímetro, sempre iniciará com R$ 0,00 no valor de seu pagamento.         
    }

    //metodos
    depositarPagamento(valor){
        this.pagamento = valor;
    }

    calcularTempo_Troco(valor){
        if(isNaN(valor) || valor <= 1.00){
            return "Valor insuficiente. O valor mínimo é R$ 1,00.";
        }

        let tempo = 0;
        let troco = 0;

        

    }

   







}

class displayParquimetro{
    //parametros
    constructor(dados){
        this.dados = dados;
    }

    //metodos
    depositarPagamento(){
        const valorPagamento = parseFloat(document.getElementById("valorPagamento").value)
        
        this.dados.depositarPagamento(valorPagamento);

        this.mostrarSaldo(this.dados.pagamento);
    }

    mostrarSaldo(pagamento){
        document.getElementById("pagamento").textContent = `Pagamento: R$ ${pagamento.toFixed(2)}`;
        document.getElementById("valorPagamento").value = '';
    }














}
