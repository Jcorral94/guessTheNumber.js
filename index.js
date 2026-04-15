document.addEventListener('DOMContentLoaded', (event) => {
  let errors = [];

  const players = [{
    name: 'Player_1',
    numberToGuess: '',
    opponentGuesses: []
  }, {
    name: 'Player_2',
    numberToGuess: '',
    opponentGuesses: []
  }];

  const main = document.querySelector('#game');

  // two inputs
  players.forEach(player => {
    addInputs(main, player);
  });


  // add button
  const submitButton = document.createElement('button');
  submitButton.classList.add('submitButton');
  submitButton.textContent = `Lock in`;

  main.appendChild(submitButton);


  submitButton.addEventListener('click', event => {
    errors = [];
    // when i submit i want to update the players variable with the number to guess for each
    players.forEach(player => {
      const value = document.querySelector(`#player_${player.name}`).value;
      //do some validation but just assuming its a number for now
      if (!isNaN(Number(value)) && value.trim() !== '') {
        player.numberToGuess = +value;
      } else {
        errors.push({ error: `player: ${player.name} inputted the wrong value` });
      }
    });
    console.log(errors, players);
  });

  // do something with these errors down here
});

function addInputs(element, player) {
  const container = document.createElement('div');
  container.classList.add('container');
  container.id = `player_${player.name}_container`;

  const label = document.createElement('label');
  label.for = `player_${player.name}`;
  label.innerText = `${player.name}`;

  const input = document.createElement('input');
  input.type = 'password';
  input.id = `player_${player.name}`;
  input.value = player.numberToGuess;

  container.appendChild(label);
  container.appendChild(input);
  element.appendChild(container);

}



