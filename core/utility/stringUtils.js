const fromCharCode = code => String.fromCharCode(code)

const padStartText = (str, targetLength, padString) =>
  str.padStart(targetLength, padString)

const padEndText = (str, targetLength, padString) =>
  str.padEnd(targetLength, padString)

module.exports = {
  fromCharCode,
  padStartText,
  padEndText
}