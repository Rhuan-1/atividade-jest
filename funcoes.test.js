const {
  ehPar,
  temMaisDeCincoLetras,
  verificarIdade,
  somar,
  nomeComecaComA,
  campoVazio,
  senhaValida,
  tipoNumero,
  multiplicar,
  emailValido,
  podeVotar,
  estaMaiusculo,
  passou,
  entreDezEVinte,
  nomeNaLista
} = require('./funcoes');

test('ehPar: retorna true para número par e false para ímpar', () => {
  expect(ehPar(4)).toBe(true);
  expect(ehPar(7)).toBe(false);
});

test('temMaisDeCincoLetras', () => {
  expect(temMaisDeCincoLetras("abacaxi")).toBe(true);
  expect(temMaisDeCincoLetras("sol")).toBe(false);
});

test('verificarIdade', () => {
  expect(verificarIdade(18)).toBe("maior de idade");
  expect(verificarIdade(17)).toBe("menor de idade");
});

test('somar', () => {
  expect(somar(2, 3)).toBe(5);
  expect(somar(-1, -1)).toBe(-2);
});

test('nomeComecaComA', () => {
  expect(nomeComecaComA("ana")).toBe(true);
  expect(nomeComecaComA("Bruno")).toBe(false);
});

test('campoVazio', () => {
  expect(campoVazio("")).toBe(true);
  expect(campoVazio("algo")).toBe(false);
});

test('senhaValida', () => {
  expect(senhaValida("123456")).toBe(true);
  expect(senhaValida("abc")).toBe(false);
});

test('tipoNumero', () => {
  expect(tipoNumero(0)).toBe("zero");
  expect(tipoNumero(5)).toBe("positivo");
  expect(tipoNumero(-7)).toBe("negativo");
});

test('multiplicar', () => {
  expect(multiplicar(3, 4)).toBe(12);
  expect(multiplicar(0, 100)).toBe(0);
});

test('emailValido', () => {
  expect(emailValido("teste@teste.com")).toBe(true);
  expect(emailValido("semarroba.com")).toBe(false);
});

test('podeVotar', () => {
  expect(podeVotar(16)).toBe(true);
  expect(podeVotar(15)).toBe(false);
});

test('estaMaiusculo', () => {
  expect(estaMaiusculo("GRANDE")).toBe(true);
  expect(estaMaiusculo("Grande")).toBe(false);
});

test('passou', () => {
  expect(passou(7)).toBe(true);
  expect(passou(6.99)).toBe(false);
});

test('entreDezEVinte', () => {
  expect(entreDezEVinte(10)).toBe(true);
  expect(entreDezEVinte(20)).toBe(true);
  expect(entreDezEVinte(9)).toBe(false);
});

test('nomeNaLista', () => {
  expect(nomeNaLista("João")).toBe(true);
  expect(nomeNaLista("Carlos")).toBe(false);
});
