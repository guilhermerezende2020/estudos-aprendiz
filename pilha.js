class Pilha {
    constructor() {
        this.itens = []
        this.tamanho = 0
    }

    estaVazia() {
        return this.tamanho === 0
    }

    obterTamanho() {
        return this.tamanho
    }

    topo() {
        if (this.estaVazia()) {
            throw new Error('Erro: a pilha está vazia; não há nunhum elemento no topo.')
        }
        return this.itens[0]
    }

    empilhar(valor) {
        for (let i = this.tamanho; i > 0; i--) {
            this.itens[i] = this.itens[i - 1]
        }

        this.itens[0] = valor
        this.tamanho++
    }

    desempilhar() {
        if (this.estaVazia()) {
            throw new Error('Erro: não é possível desempilhar uma pilha vazia.')
        }

        const removido = this.itens[0]

        for (let i = 0; i < this.tamanho - 1; i++) {
            this.itens[i] = this.itens[i + 1]
        }

        this.tamanho--
        this.itens.length = this.tamanho

        return removido
    }

    clonar() {
        if (this.estaVazia()) {
            throw new Error('Erro: não é possível clonar uma pilha vazia')
        }

        const copia = new Pilha()
        for (let i = 0; i < this.tamanho; i++) {
            copia.itens[i] = this.itens[i]
        }
        copia.tamanho = this.tamanho
        return copia
    }

    reverter() {
        if (this.tamanho <= 1) {
            return
        }
        let esquerda = 0
        let direita = this.tamanho - 1

        while (esquerda < direita) {
            const temp = this.itens[esquerda]
            this.itens[esquerda] = this.itens[direita]
            this.itens[direita] = temp

            esquerda++
            direita--
        }
    }

    imprimir() {
        if (this.estaVazia()) {
            console.log('Pilha vazia (tamanho: 0)')
            return
        }

        console.log(`Pilha (tamanho: ${this.tamanho}):`)
        for (let i = 0; i < this.tamanho; i++) {
            const marcador = i === 0 ? ' <-- TOPO' : i === this.tamanho - 1 ? ' (base)' : ''
            console.log(`[${i}] ${this.itens[i]}${marcador}`)
        }
    }
}

const pilha = new Pilha()
console.log('Está vazia?', pilha.estaVazia())
pilha.imprimir()

pilha.empilhar('A')
pilha.empilhar('B')
pilha.empilhar('C')
pilha.imprimir()

console.log('Topo:', pilha.topo())
console.log('Tamanho:', pilha.obterTamanho())

const clone = pilha.clonar()
console.log('Removido:', pilha.desempilhar())
console.log('Original após desempilhar:')
pilha.imprimir()

console.log('Clone (deve manter C no topo):')
clone.imprimir()

pilha.reverter()
console.log('Original após reverter:')
pilha.imprimir()

const vazia = new Pilha()
try {
    vazia.desempilhar()
} catch (erro) {
    console.log(erro.message)
}

try {
    vazia.clonar()
} catch (erro) {
    console.log(erro.message)
}