'use strict';
const rollDiceBtn = document.querySelector('.cta-row button');
const playerOneDice = document.getElementById('player-1-die');
const playerTwoDice = document.getElementById('player-2-die');
const rounds = document.querySelector('.round-badge');
const winner = document.getElementById('result');
const score1 = document.getElementById('score1');
const score2 = document.getElementById('score2');
const reset = document.getElementById('reset');


console.log(rollDiceBtn, playerOneDice, playerTwoDice, rounds, score1, score2);


let player1 = 0;
let player2 = 0;

let rollcount = 0;
let max = 5;


rollDiceBtn.addEventListener('click', (e) => {

  rollcount++;
  rounds.textContent = `Round 0${rollcount}`
  const randomNum = Math.floor(Math.random() * 6 + 1);
  const randomNum2 = Math.floor(Math.random() * 6 + 1);



  console.log(randomNum);
  console.log(`./images/dice-${randomNum}.png`);

  playerOneDice.src = './images/diceroll.gif';
  playerTwoDice.src = './images/diceroll.gif';


  setTimeout(() => {
    playerOneDice.src = `./images/dice-${randomNum}.png`;
    playerTwoDice.src = `./images/dice-${randomNum2}.png`;

    if (randomNum > randomNum2) {
      player1++;
      score1.textContent = player1;
    } else if (randomNum2 > randomNum) {
      player2++;
      score2.textContent = player2;
    }

    if (player1 === max) {
      winner.textContent = 'Player 1 Wins 😒';
    }

    if (player2 === max) {
      winner.textContent = 'Player 2 Wins 😍';
    }

  }, 2000);

});



reset.addEventListener('click', () => {
  score1.textContent = '0';
  score2.textContent = '0';

  player1 = 0;
  player2 = 0;

  rounds.textContent = 'Round 01';

  winner.textContent = '';

  rollDiceBtn.disable = false;
})
// const firstname = 'Afolabi';
// const hobby = 'Movies';
// const nationality = 'Nigerian';

// const sentence =
//   'My name ' +
//   firstname +
//   ' I love watching' +
//   hobby +
//   'and i am a ' +
//   nationality;
// console.log(sentence);

// const templateSentence = `My name is ${firstname}. I love watching ${hobby} and i am a ${nationality}`;
// console.log(templateSentence);
