function toRomanLazy(num) {
  let output = "";
  const romanNumeralToArabic = {
    I : 1,
    V : 5,
    X : 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000
  }
  let romanNumeralPriorityOrder = ['M', 'D', 'C', 'L', 'X', 'V','I'];
  for(let i = 0; i < romanNumeralPriorityOrder.length; i++){
    
  }
  return "";
}

function toRoman(num) {
  return "";
}

module.exports = { toRoman, toRomanLazy };
