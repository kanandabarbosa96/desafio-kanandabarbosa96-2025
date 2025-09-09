class AbrigoAnimais {
    constructor(){
        this.animais = {
            Rex:   { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
            Mimi:  { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
            Fofo:  { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
            Zero:  { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
            Bola:  { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
            Bebê:  { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
            Louco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
        };
        this.brinquedosValidos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];
    }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const pessoa1 = brinquedosPessoa1.split(',').map(t => t.trim());
    const pessoa2 = brinquedosPessoa2.split(',').map(t => t.trim());
    const ordem = ordemAnimais.split(',').map(t => t.trim());

    if (this.temDuplicados(pessoa1) || this.temDuplicados(pessoa2)){
      return { erro: 'Brinquedo inválido' };
  }
    if (![...pessoa1, ...pessoa2].every(b => this.brinquedosValidos.includes(b))) {
        return { erro: 'Brinquedo inválido' };
}
    if (this.temDuplicados(ordem)) {
      return { erro: 'Animal inválido' };
    }
     for (const nome of ordem) {
      if (!this.animais[nome]) {
        return { erro: 'Animal inválido' };
      }
    }
    const adocoes = { 1: [], 2: [] };
    const resultado = [];
    const brinquedosGatosUsados = new Set();

    for (const nome of ordem) {
      const { tipo, brinquedos } = this.animais[nome];

      if (tipo === 'gato') {
        if (brinquedos.some(b => brinquedosGatosUsados.has(b))) {
          resultado.push(`${nome} - abrigo`);
          continue;
        }
      }
      const pessoa1Pode = nome === 'Louco'
        ? this.temTodos(pessoa1, brinquedos)
        : this.temNaOrdem(pessoa1, brinquedos);

      const pessoa2Pode = nome === 'Louco'
        ? this.temTodos(pessoa2, brinquedos)
        : this.temNaOrdem(pessoa2, brinquedos);

      let destino = 'abrigo';

      if (pessoa1Pode && !pessoa2Pode && adocoes[1].length < 3) {
        destino = 'pessoa 1';
        adocoes[1].push(nome);
      } else if (pessoa2Pode && !pessoa1Pode && adocoes[2].length < 3) {
        destino = 'pessoa 2';
        adocoes[2].push(nome);
      }

      resultado.push(`${nome} - ${destino}`);

      if (destino !== 'abrigo' && tipo === 'gato') {
        brinquedos.forEach(b => brinquedosGatosUsados.add(b));
      }
    }
    if (ordem.includes('Louco')) {
      const idx = resultado.findIndex(e => e.startsWith('Louco -'));
      const adotado = resultado[idx] !== 'Louco - abrigo';
      const totalAdotados = adocoes[1].length + adocoes[2].length;

      if (adotado && totalAdotados === 1) {
        resultado[idx] = 'Louco - abrigo';
        adocoes[1] = adocoes[1].filter(n => n !== 'Louco');
        adocoes[2] = adocoes[2].filter(n => n !== 'Louco');
      }
    }  return {
      lista: resultado.sort(),
      resumo: {
        pessoa1: adocoes[1].length,
        pessoa2: adocoes[2].length,
        abrigo: resultado.filter(e => e.includes('abrigo')).length
      }
    };
  }
  temDuplicados(arr) {
    return new Set(arr).size !== arr.length;
  }

  temTodos(lista, brinquedosAnimal) {
    return brinquedosAnimal.every(b => lista.includes(b));
  }

  temNaOrdem(lista, brinquedosAnimal) {
    let idx = 0;
    for (const b of lista) {
      if (b === brinquedosAnimal[idx]) {
        idx++;
      }
      if (idx === brinquedosAnimal.length) return true;
    }
    return false;
  }
}

export { AbrigoAnimais as AbrigoAnimais };

const abrigo = new AbrigoAnimais();
const resultado = abrigo.encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
console.log(resultado);

