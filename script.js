generateSquares(16);

const button = document.querySelector("#getSide");
button.addEventListener("click", () => getSide());

function getSide() {
    const side = prompt("Choose side length:");
    clearBoard();
    generateSquares(side);
}

function clearBoard() {
    const board = document.querySelector("#container");
    for(let i = 0; i<board.childNodes.length; i++) {
        const c = board.childNodes[i];
        if(c.nodeName === "DIV") {
            c.remove();
            i--;
        }
    }
}

function generateSquares(side) {
    side = Math.min(side, 100);
    const container = document.querySelector("#container");
    for(let i=0; i<side; i++) {
        const row = document.createElement("div");
        row.style.display = "flex";
        row.style.justifyContent = "center";
        for(let j=0; j<side; j++) {
            const square = document.createElement("div");
            square.style.border = "1px solid black";
            square.style.width = (960.0 / side) + "px";
            square.style.height = (960.0 / side) + "px";
            square.addEventListener("mouseover", (e) => darken(e));
            square.setAttribute("activated", false)
            row.appendChild(square);
        }
        container.appendChild(row);
    }
}

function random256() {
    return Math.floor(Math.random()*256);
}

function darken(obj) {
    const curr = obj.target;
    if(curr.getAttribute("activated") == 'false') {
        curr.setAttribute("activated", true);
        const r = random256(), g = random256(), b = random256();
        curr.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        curr.style.opacity = .1;
    }
    else {
        let currO = +curr.style.opacity;
        curr.style.opacity = Math.min(currO + 0.1, 1);
        console.log(curr.style.opacity);
    }
}

