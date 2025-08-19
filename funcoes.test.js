const funcoes = require('./funcoes')

test('deve retornar Ana', function () {
    
    const resultado = funcoes.obterNome()

    expect(resultado).toBe('Ana')

})

test('A soma de 5 + 3 deve ser igual a 8', function () {
    
    const resultado = funcoes.somar()

    expect(resultado).toBe(8)
})

test('A multiplicação de 4 * 2 deve ser igual a 8', function () {
    
    const resultado = funcoes.multiplicar()

    expect(resultado).toBe(8)

})

test('A divisão de 10 / 2 deve ser igual a 5', function () {
    
    const resultado = funcoes.dividir()

    expect(resultado).toBe(5)
})