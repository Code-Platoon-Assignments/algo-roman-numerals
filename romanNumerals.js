function toRomanLazy(num) {
  let result= [];
  const lazyRomans = {
    I : 1,
    V : 5,
    X : 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000
  }
  let lazyRomanPO = ['M', 'D', 'C', 'L', 'X', 'V','I'];
  while(num > 0){
    for(let i = 0; i < lazyRomanPO.length; i++){
      let curr = lazyRomanPO[i]
      while (lazyRomans[curr] <= num){
        result.push(curr)
        num -= lazyRomans[curr]  
      }
    }
  }
  return result.join("");
}


function toRoman(num) {
  let result = []
  const busyRomans = {
    I : 1,
    IV: 4,
    V : 5,
    IX : 9,
    X : 10,
    XL : 40,
    L: 50,
    C: 100,
    CD: 400,
    D: 500,
    CM: 900,
    M: 1000
}
let busyRomanPO = ['M', 'CM','D', 'CD', 'C', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I']

  while(num > 0){
    for(let i = 0; i < busyRomanPO.length; i++){
      let curr = busyRomanPO[i]
      while (busyRomans[curr] <= num){
        result.push(curr)
        num -= busyRomans[curr]  
      }
    }
  }
  return result.join("");
}


module.exports = { toRoman, toRomanLazy };
