const {
  fromCharCode,
  padStartText,
  padEndText
} = require('../../core/utility/stringUtils')

describe('Unit tests for string utilities', () => {
  test('fromCharCode returns A', () => {
    expect(fromCharCode(65)).toBe('A')
  })

  test('fromCharCode returns B', () => {
    expect(fromCharCode(66)).toBe('B')
  })

  test('padStartText adds zeros', () => {
    expect(padStartText('5', 3, '0')).toBe('005')
  })

  test('padEndText adds zeros', () => {
    expect(padEndText('5', 3, '0')).toBe('500')
  })

  test('padEndText keeps same string if length is enough', () => {
    expect(padEndText('hello', 3, '*')).toBe('hello')
  })
})