function mysFunc () {
 const rand = Math.random();
  if (rand >= 0.5) {
    return function () {
      console.log ('You won $10,000.00!')
      console.log (`Winning number is : ${rand}`)
    }
  } else {
    return function () {
      alert(`You have lost!!!; Losing number is : ${rand}`) 
    }
  }
}

let mys = mysFunc ();