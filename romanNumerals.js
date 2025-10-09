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
  while (num > 0){
    for (let char of romanNumeralPriorityOrder){
      let newChar = romanNumeralToArabic[char];
      while (num >= newChar){
          output += char;
          num -= newChar
        }
      }
    }
    return output;    
  } 
  
  

function toRoman(num) {
   let output = "";
  const romanNumeralToArabic = {
    I : 1,
    IV : 4,
    V : 5,
    IX : 9,
    X : 10,
    XL : 40,
    L : 50,
    C : 100,
    CD : 400,
    D : 500,
    CM : 900,
    M : 1000
  }

  let romanNumeralPriorityOrder = ['M', 'CM', 'D', 'CD', 'C', 'L', 'XL', 'X', 'IX', 'V','IV','I'];
  while (num > 0){
    for (let char of romanNumeralPriorityOrder){
      let newChar = romanNumeralToArabic[char];
        if (num >= newChar){
          output += char
          num -= newChar
        }
      
    }
      
  } 
  return output;

}

module.exports = { toRoman, toRomanLazy };
