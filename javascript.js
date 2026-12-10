const gameBoard = (function() {
    const boardArray = [
                        11, 12, 13,
                        21, 22, 23,
                        31, 32, 33
                       ];
    let turn = 0;
    return { boardArray, turn, };
})();

function players(playerOne, playerTwo){
    let scoreOne = 0;
    let scoreTwo = 0;

    return { playerOne, scoreOne, playerTwo, scoreTwo, };
}

function playMove(playerChoice, playerTurn){
    if (playerTurn % 2 === 0){
        gameBoard.boardArray[playerChoice] = "X";
        gameBoard.turn++;
        return "X";
    }else{
        gameBoard.boardArray[playerChoice] = "O";
        gameBoard.turn++;
        return "O";
    }
}


function checkBoard(playerTurn){
    let mark;
    const board = gameBoard.boardArray;
    const firstRow = board[0] === board[1] && board[1] === board[2];
    const secondRow = board[3] === board[4] && board[4] === board[5];
    const thirdRow = board[6] === board[7] && board[7] === board[8];
    const firstColumn = board[0] === board[3] && board[3] === board[6];
    const secondColumn = board[1] === board[4] && board[4] === board[7];
    const thirdColumn = board[2] === board[5] && board[5] === board[8];
    const firstCross = board[0] === board[4] && board[4] === board[8];
    const secondCross = board[2] === board[4] && board[4] === board[6];
    if (playerTurn % 2 === 0){
        mark = "X";
    }else{
        mark = "O"
    }

    if (firstRow || secondRow || thirdRow || firstColumn || secondColumn || thirdColumn || firstCross || secondCross){
        return mark;
    }else if (playerTurn == 9){
        return "TIE";
    }
}



const divs = document.querySelectorAll("#gameBoard > div");
const board = document.querySelector("#gameBoard");
divs.forEach(div => {
    div.addEventListener("click", function(e){
        let mark;
        if (div.id === "one"){
            if (!Number(gameBoard.boardArray[0])){
                return
            }
            mark = playMove(0, gameBoard.turn);
        }else if (div.id === "two"){
            if (!Number(gameBoard.boardArray[1])){
                return
            }
            mark = playMove(1, gameBoard.turn);
        }else if (div.id === "three"){
            if (!Number(gameBoard.boardArray[2])){
                return
            }
            mark = playMove(2, gameBoard.turn);
        }else if (div.id === "four"){
            if (!Number(gameBoard.boardArray[3])){
                return
            }
            mark = playMove(3, gameBoard.turn);
        }else if (div.id === "five"){
            if (!Number(gameBoard.boardArray[4])){
                return
            }
            mark = playMove(4, gameBoard.turn);
        }else if (div.id === "six"){
            if (!Number(gameBoard.boardArray[5])){
                return
            }
            mark = playMove(5, gameBoard.turn);
        }else if (div.id === "seven"){
            if (!Number(gameBoard.boardArray[6])){
                return
            }
            mark = playMove(6, gameBoard.turn);
        }else if (div.id === "eight"){
            if (!Number(gameBoard.boardArray[7])){
                return
            }
            mark = playMove(7, gameBoard.turn);
        }else if (div.id === "nine"){
            if (!Number(gameBoard.boardArray[8])){
                return
            }
            mark = playMove(8, gameBoard.turn);
        }
        if (checkBoard(gameBoard.turn) === "O"){
            playersObject.scoreOne++;
            board.style.display = "none";
            firstPlayer.textContent = `${playersObject.playerOne} Score: ${playersObject.scoreOne}`;
            secondPlayer.textContent = `${playersObject.playerTwo} Score: ${playersObject.scoreTwo}`;
            endGame.style.display = "flex";
        }else if (checkBoard(gameBoard.turn) === "X"){
            playersObject.scoreTwo++;
            board.style.display = "none";
            firstPlayer.textContent = `${playersObject.playerOne} Score: ${playersObject.scoreOne}`;
            secondPlayer.textContent = `${playersObject.playerTwo} Score: ${playersObject.scoreTwo}`;
            endGame.style.display = "flex";
        }else if (checkBoard(gameBoard.turn) === "TIE"){
            board.style.display = "none";
            endGame.style.display = "flex";
        } 
        div.textContent = mark;
    })
})

const startButton = document.querySelectorAll(".differentPlayers");
const formSubmit = document.querySelector("#form");
const submitButton = document.querySelector("#submitButton");
const startingDisplay = document.querySelector("#startingScreen");
const endGame = document.querySelector("#endGame");
const displayBoard = document.querySelector("#gameBoard");
const displayDivs = document.querySelectorAll("#gameBoard > div");
const firstPlayer = document.querySelector("#firstPlayer");
const secondPlayer = document.querySelector("#secondPlayer");
const playAgain = document.querySelector("#samePlayers");
let inputOne = document.querySelector("#playerOne");
let inputTwo = document.querySelector("#playerTwo");

startButton.forEach(button => {
    button.addEventListener("click", function(e){
        gameBoard.boardArray = [
                        11, 12, 13,
                        21, 22, 23,
                        31, 32, 33
                       ];
        gameBoard.turn = 0;
        players.scoreOne = 0;
        players.scoreTwo = 0;
        formSubmit.style.display = "flex";
        startingDisplay.style.display = "none";
        endGame.style.display = "none";
        displayDivs.forEach(display =>{
            display.textContent = "";
        })
    })
})

let playersObject;

submitButton.addEventListener("click", function(e){
    playersObject = players(inputOne.value, inputTwo.value);
    displayBoard.style.display = "grid";
    formSubmit.style.display = "none";
})

playAgain.addEventListener("click", function(e){
    gameBoard.boardArray = [
                        11, 12, 13,
                        21, 22, 23,
                        31, 32, 33
                       ];
    displayBoard.style.display = "grid";
    startingDisplay.style.display = "none";
    endGame.style.display = "none";
    gameBoard.turn = 0;
    players.scoreOne = 0;
    players.scoreTwo = 0;
    displayDivs.forEach(display =>{
        display.textContent = "";
    })
})






