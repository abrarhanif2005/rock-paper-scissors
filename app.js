let score = {
    Loses: 0,
    Wins: 0,
    Ties: 0

}

function playgame(playerMove) {
    const randomNumber = Math.random();
    let computerMove = ``;

    if (randomNumber < 1 / 3) {
        computerMove = `Rock`

    } else if (randomNumber < 2 / 3) {
        computerMove = `Paper`
    } else {
        computerMove = `Scissors`
    }

    let result = ``;
    const player = playerMove.toLowerCase();
    const computer = computerMove.toLowerCase();

    if (player === computer) {
        result = `Its a Tie`
    }
    else if (
        (player === `rock` && computer === `scissors`) ||
        (player === `paper` && computer === `rock`) ||
        (player === `scissors` && computer === `paper`)
    ) {
        result = `You win`

    }
    else {
        result = `You Lose`
    }

    if (result === `You win`) {
        score.Wins += 1
    }
    else if (result === `You Lose`) {
        score.Loses += 1
    }
    else if (result === `Its a Tie`) {
        score.Ties += 1
    }
    alert(`You Choose ${playerMove} and Computer Choose ${computerMove}. So,${result}
Wins : ${score.Wins}, Loses : ${score.Loses}, Ties : ${score.Ties}`)
    return
}

function reset() {
    score = {
        Loses: 0,
        Wins: 0,
        Ties: 0

    }
    alert(`the score has been reseted.current score\n Wins : ${score.Wins}, Loses : ${score.Loses}, Ties : ${score.Ties}`)

}