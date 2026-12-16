class Fila {
    constructor(capacidade = 10) {
        this.dados = new Array(capacidade)
        this.capacidade = capacidade
        this.tamanhoAtual = 0
    }

    estaVazia() {
        return this.tamanhoAtual === 0
    }

    tamanho() {
        return this.tamanhoAtual
    }

    inserir(valor) {
        if (this.tamanhoAtual === this.capacidade) {
            throw new Error('Erro ao inserir: a fila atingiu a capacidade máxima')
        }

        this.dados[this.tamanhoAtual] = valor
        this.tamanhoAtual = this.tamanhoAtual + 1
    }

    remover() {
        if (this.estaVazia()) {
            throw new Error('Erro ao remover: a fila está vazia.')
        }

        const elementoRemovido = this.dados[0]

        for (let i = 0; i < this.tamanhoAtual - 1; i++) {
            this.dados[1] = this.dados[i + 1]
        }

        this.dados[this.tamanhoAtual - 1] = undefined
        this.tamanhoAtual = this.tamanhoAtual - 1

        return elementoRemovido
    }

    obterPrimeiro() {
        if (this.estaVazia()) {
            throw new Error('Erro ao obter primeiro: a fila está vazia.')
        }

        return this.dados[0]
    }

    clonar() {
        if (this.estaVazia()) {
            throw new Error('Erro ao clonar: não é possível clonar uma fila vazia.')
        }

        const copia = new Fila(this.capacidade)

        for (let i = 0; i < this.tamanhoAtual; i++) {
            copia.dados[i] = this.dados[i]
        }

        copia.tamanhoAtual = this.tamanhoAtual
        return copia
    }

    imprimir() {
        if (this.estaVazia()) {
            console.log('Fila vazia. [INÍCIO] -> [FIM]')
            return
        }

        let saida = '[INÍCIO] '
        for (let i = 0; i < this.tamanhoAtual; i++) {
            saida += this.dados[i]
            if (i < this.tamanhoAtual - 1) {
                saida += ' -> '
            }
        }
        saida += ' [FIM]'

        console.log(saida)
    }
}

console.log('=== 1. Inserir três valores e imprimir ===')
const fila = new Fila(10)
fila.inserir('A')
fila.inserir('B')
fila.inserir('C')
fila.imprimir()
console.log('Tamanho:', fila.tamanho())

console.log('\n=== 2. Consultar o primeiro sem remover ===')
console.log('Primeiro:', fila.obterPrimeiro())
console.log('Tamanho após obterPrimeiro:', fila.tamanho())
fila.imprimir()

console.log('\n=== 3. Remover um elemento ===')
console.log('Removido:', fila.remover())
fila.imprimir()
console.log('Tamanho após remover:', fila.tamanho())

console.log('\n=== 4. Clonar e modificar uma fila sem alterar a outra ===')
const filaClone = fila.clonar()
filaClone.inserir('D')
filaClone.remover()

console.log('Fila original:')
fila.imprimir()

console.log('Fila clonada após modificações:')
filaClone.imprimir()

console.log('\n=== 5. Tentar remover e clonar uma fila vazia ===')
const filaVazia = new Fila(5)
console.log('estaVazia():', filaVazia.estaVazia())

try {
    filaVazia.remover()
} catch (erro) {
    console.log('Capturado no remover():', erro.message)
}

try{
    filaVazia.clonar()
} catch (erro) {
    console.log('Capturado no clonar():', erro.message)
}