class No {
  constructor(valor, proximo = null) {
    this.valor = valor
    this.proximo = proximo
  }
}

class ListaEncadeada {
  constructor() {
    this.cabeca = null
    this.cauda = null
    this.quantidade = 0
  }

  #obterNo(posicao) {
    let atual = this.cabeca
    let indice = 0

    while (indice < posicao) {
      atual = atual.proximo
      indice++
    }

    return atual
  }

  tamanho() {
    return this.quantidade
  }

  adicionar(valor) {
    const novoNo = new No(valor)

    if (this.quantidade === 0) {
      this.cabeca = novoNo
      this.cauda = novoNo
    } else {
      this.cauda.proximo = novoNo
      this.cauda = novoNo
    }

    this.quantidade++
    return true
  }

  remover(valor) {
    if (this.quantidade === 0) {
      console.log('Lista vazia: não é possível remover elementos.')
      return false
    }

    if (this.cabeca.valor === valor) {
      this.cabeca = this.cabeca.proximo
      this.quantidade--

      if (this.quantidade === 0) {
        this.cauda = null
      }

      return true
    }

    let anterior = this.cabeca
    let atual = this.cabeca.proximo

    while (atual !== null) {
      if (atual.valor === valor) {
        anterior.proximo = atual.proximo

        if (atual === this.cauda) {
          this.cauda = anterior
        }

        this.quantidade--
        return true
      }

      anterior = atual
      atual = atual.proximo
    }

    console.log(`Valor "${valor}" não encontrado na lista.`)
    return false
  }

  inserirNaPosicao(valor, posicao) {
    if (posicao < 0 || posicao > this.quantidade) {
      console.log(
        `Posição inválida (${posicao}) para inserção. Intervalo válido: 0 a ${this.quantidade}.`
      )
      return false
    }

    if (posicao === this.quantidade) {
      return this.adicionar(valor)
    }

    const novoNo = new No(valor)

    if (posicao === 0) {
      novoNo.proximo = this.cabeca
      this.cabeca = novoNo
      this.quantidade++
      return true
    }

    const anterior = this.#obterNo(posicao - 1)
    novoNo.proximo = anterior.proximo
    anterior.proximo = novoNo
    this.quantidade++
    return true
  }

  removerNaPosicao(posicao) {
    if (this.quantidade === 0) {
      console.log('Lista vazia: não é possível remover por posição.')
      return null
    }

    if (posicao < 0 || posicao >= this.quantidade) {
      console.log(
        `Posição inválida (${posicao}) para remoção. Intervalo válido: 0 a ${this.quantidade - 1}.`
      )
      return null
    }

    let removido

    if (posicao === 0) {
      removido = this.cabeca.valor
      this.cabeca = this.cabeca.proximo
      this.quantidade--

      if (this.quantidade === 0) {
        this.cauda = null
      }

      return removido
    }

    const anterior = this.#obterNo(posicao - 1)
    const noAlvo = anterior.proximo
    removido = noAlvo.valor
    anterior.proximo = noAlvo.proximo

    if (noAlvo === this.cauda) {
      this.cauda = anterior
    }

    this.quantidade--
    return removido
  }

  substituirElementoNaPosicao(novoValor, posicao) {
    if (this.quantidade === 0) {
      console.log('Lista vazia: não é possível substituir elemento.')
      return false
    }

    if (posicao < 0 || posicao >= this.quantidade) {
      console.log(
        `Posição inválida (${posicao}) para substituição. Intervalo válido: 0 a ${this.quantidade - 1}.`
      )
      return false
    }

    const noAlvo = this.#obterNo(posicao)
    noAlvo.valor = novoValor
    return true
  }

  posicaoDe(valor) {
    if (this.quantidade === 0) {
      console.log(`Lista vazia: valor "${valor}" não encontrado.`)
      return -1
    }

    let atual = this.cabeca
    let indice = 0

    while (atual !== null) {
      if (atual.valor === valor) {
        return indice
      }
      atual = atual.proximo
      indice++
    }

    console.log(`Valor "${valor}" não encontrado na lista.`)
    return -1
  }

  obterDe(posicao) {
    if (this.quantidade === 0) {
      console.log('Lista vazia: não há elementos para consultar.')
      return null
    }

    if (posicao < 0 || posicao >= this.quantidade) {
      console.log(
        `Posição inválida (${posicao}) para consulta. Intervalo válido: 0 a ${this.quantidade - 1}.`
      )
      return null
    }

    return this.#obterNo(posicao).valor
  }

  imprimir() {
    if (this.quantidade === 0) {
      console.log('Lista: [vazia]')
      return
    }

    let atual = this.cabeca
    let saida = ''

    while (atual !== null) {
      saida += atual.valor
      if (atual.proximo !== null) {
        saida += ' -> '
      }
      atual = atual.proximo
    }

    console.log(`Lista: ${saida}`)
  }
}

const lista = new ListaEncadeada()

console.log('=== 1. OPERAÇÕES EM LISTA VAZIA ===')
console.log('Tamanho inicial:', lista.tamanho())
lista.imprimir()
lista.remover('A')
lista.removerNaPosicao(0)
lista.substituirElementoNaPosicao('X', 0)
console.log('obterDe(0):', lista.obterDe(0))
console.log('posicaoDe("A"):', lista.posicaoDe('A'))

console.log('\n=== 2. ADICIONAR TRÊS VALORES ===')
lista.adicionar('A')
lista.adicionar('B')
lista.adicionar('C')
lista.imprimir()
console.log('Tamanho:', lista.tamanho())

console.log('\n=== 3. INSERIR NO COMEÇO, MEIO E FINAL ===')
lista.inserirNaPosicao('INICIO', 0)
lista.inserirNaPosicao('MEIO', 2)
lista.inserirNaPosicao('FIM', lista.tamanho())
lista.imprimir()
console.log('Tamanho:', lista.tamanho())

console.log('\n=== 4. SUBSTITUIR ELEMENTO ===')
lista.substituirElementoNaPosicao('MEIO_ATUALIZADO', 2)
lista.imprimir()

console.log('\n=== 5. BUSCAR EXISTENTE E INEXISTENTE ===')
console.log('Posição de "B":', lista.posicaoDe('B'))
console.log('Posição de "INEXISTENTE":', lista.posicaoDe('INEXISTENTE'))

console.log('\n=== 6. CONSULTAR POSIÇÕES VÁLIDAS E INVÁLIDAS ===')
console.log('obterDe(0):', lista.obterDe(0))
console.log('obterDe(última):', lista.obterDe(lista.tamanho() - 1))
console.log('obterDe(-1):', lista.obterDe(-1))
console.log('obterDe(tamanho):', lista.obterDe(lista.tamanho()))

console.log('\n=== 7. REMOVER POR VALOR E POR POSIÇÃO ===')
lista.remover('A')
lista.imprimir()
console.log('Removido na posição 0:', lista.removerNaPosicao(0))
lista.imprimir()
console.log('Removido na última posição:', lista.removerNaPosicao(lista.tamanho() - 1))
lista.imprimir()
console.log('Tamanho final:', lista.tamanho())