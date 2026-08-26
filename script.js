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
    constructor(){
        this.pagamento = 0;//Toda o parquímetro, sempre iniciará com R$ 0,00 no valor de seu pagamento. 
        this.tempo = 0;//Toda o parquímetro, sempre iniciará com R$ 0,00 no valor de tempo.         
        this.periodo1 = 30;
        this.periodo2 = 60;
        this.periodo3 = 120;
        this.precoPeriodo1 = 1.00;
        this.precoPeriodo2 = 1.75;
        this.precoPeriodo3 = 2.00;
    }

    //Métodos
    pagar(valor){
        this.pagamento += valor;
        this.tempo += valor;
    }

    checaTempo(valor){    
        if(this.tempo < this.periodo1 || this.tempo == this.periodo1){
            checaTempo = (this.tempo * valor) / this.periodo1;
        }else if(this.tempo < this.periodo2 || this.tempo == this.periodo2){
            checaTempo = (this.tempo * valor) / this.periodo2;
        }else if(this.tempo < this.periodo3 || this.tempo == this.periodo3){
            checaTempo = (this.tempo * valor) / this.periodo3;
        } 
    }

    troco(valor){
        if(this.pagamento > this.precoPeriodo1){
            troco = this.pagamento - this.precoPeriodo1;
        }
        if(this.pagamento > this.precoPeriodo2){
            troco = this.pagamento - this.precoPeriodo1;
        }
        if(this.pagamento > this.precoPeriodo3){
            troco = this.pagamento - this.precoPeriodo3;
        }
    }
}

class displayParquimetro(){
    
}

//Mostrar o valor 
//        const valorTroco = parseFloat(document.getElementById("valorTroco").value)
