var box = document.querySelectorAll('.box')
var turn = 'X'
var result = document.getElementById('result')
var isgameover = false
var boxContent = document.querySelectorAll('.box-content')
var btn = document.getElementById('btn')
var tap = new Audio('tap.mp3')
var musicwin = new Audio('win.mp3')
var gameback = new Audio('game.mp3')


// gameback.play()

function changeTurn() {
    return turn === 'X' ? '0' : 'X'
}

const checkwin = () => {
    let win = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [6, 4, 2],
        [8, 4, 0],
    ]

    win.forEach(e => {
        
        if (
            (boxContent[e[0]].innerText === boxContent[e[1]].innerText) &&
            (boxContent[e[2]].innerText === boxContent[e[1]].innerText) &&
            (boxContent[e[0]].innerText !== "")
        ) {
            musicwin.play()
            isgameover = true
            result.innerText = "Result : " + boxContent[e[0]].innerText + " " + 'Won the game'
            

        }
    })
}





Array.from(box).forEach(element => {
    element.addEventListener('click', () => {
        if (element.innerText === '') {
            element.querySelector('.box-content').innerText = turn
            turn = changeTurn();
            tap.play()

            checkwin();
            document.getElementById('info').innerText = 'Turn for ' + turn
           
        }
    })
}
)

btn.addEventListener('click',()=>{
    Array.from(boxContent).forEach(element => {
        element.innerText = ""
        turn = "X"
        isgameover = true
        result.innerText = 'Result :'
        document.getElementById('info').innerText = 'Turn for ' + turn
      
    }        
    )
})
        
     

