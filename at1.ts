class personagem{
    nome: string
    pontos_de_vida:number
    damage:number

    dano(valor:number){
        this.pontos_de_vida-=valor
        this.damage=valor
        if(this.pontos_de_vida<=0){
            throw Error(' 0 de vida ')
        }
    }
    constructor(n:string,i:number){
        this.nome=n
        this.pontos_de_vida=i
        
    }
    imprime(){
        console.log(`${this.nome}/ recebeu: ${this.damage} de dano/ vida restante: ${this.pontos_de_vida}`)
    }

}
const c3=new personagem('caio',100)
c3.dano(100)
c3.imprime()

