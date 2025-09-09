import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });
  test('Deve rejeitar brinquedo duplicado', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,RATO', 'BOLA', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
  });
   test('Deve rejeitar animal duplicado', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO', 'BOLA', 'Rex,Rex');
    expect(resultado.erro).toBe('Animal inválido');
  });
   test('Pessoa não pode adotar mais de 3 animais', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,LASER', 
      'BOLA,NOVELO,RATO,LASER', 
      'Rex,Bebê,Bola,Fofo'
    );
     const adotadosPessoa1 = resultado.lista.filter(a => a.endsWith('pessoa 1')).length;
    const adotadosPessoa2 = resultado.lista.filter(a => a.endsWith('pessoa 2')).length;
    expect(adotadosPessoa1).toBeLessThanOrEqual(3);
    expect(adotadosPessoa2).toBeLessThanOrEqual(3);
    expect(resultado.erro).toBeFalsy();
  });

  test('Animal Louco não se importa com ordem desde que tenha companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,SKATE', 'SKATE,RATO', 'Louco'
    );
expect(['Louco - pessoa 1', 'Louco - pessoa 2']).toContain(resultado.lista[0]);
    expect(resultado.erro).toBeFalsy();
  });

  test('Se duas pessoas podem adotar, o animal fica no abrigo', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,BOLA', 'Rex'
    );
     expect(resultado.lista[0]).toBe('Rex - abrigo');
    expect(resultado.erro).toBeFalsy();
  });
});
