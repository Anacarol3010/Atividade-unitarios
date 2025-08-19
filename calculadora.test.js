const calculadora = require('./calculadora')

test('A soma de 2 + 2 deve ser igual a 4', function() {

    const resultado = 2 + 2

    expect(resultado).toBe(4)
   
})

 test('A multiplicacao de 2 * 3 deve ser igual a 6', function() {

  expect(2 * 3).toBe(6)
})

test('verificando a funçaõ de somar', function() {
 
    const resultado = calculadora.somar()




})