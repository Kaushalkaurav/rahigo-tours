// Create disks with different colors
let moves = [];
let rods = {};

function start() {
    const n = parseInt(document.getElementById("disks").value);
    document.getElementById("log").innerHTML = "";
    moves = [];

    rods = {
        A: document.getElementById("A"),
        B: document.getElementById("B"),
        C: document.getElementById("C")
    };

    // Clear rods
    Object.values(rods).forEach(rod => {
        rod.querySelectorAll(".disk").forEach(d => d.remove());
    });

    // Create disks
    for (let i = n; i >= 1; i--) {
        const disk = document.createElement("div");
        disk.className = "disk";
        disk.style.width = (30 + i * 15) + "px"; // 🔽 narrower disks
        disk.dataset.size = i;
        rods.A.appendChild(disk);
    }

    generateMoves(n, "A", "B", "C");
    animateMoves();
}

function generateMoves(n, from, aux, to) {
    if (n === 1) {
        moves.push([from, to]);
        return;
    }
    generateMoves(n - 1, from, to, aux);
    moves.push([from, to]);
    generateMoves(n - 1, aux, from, to);
}

async function animateMoves() {
    for (let i = 0; i < moves.length; i++) {
        const [from, to] = moves[i];
        moveDisk(from, to);
        logMove(i + 1, from, to);
        await delay(700);
    }
}

function moveDisk(from, to) {
    const fromRod = rods[from];
    const toRod = rods[to];
    const disk = fromRod.querySelector(".disk:last-child");
    toRod.appendChild(disk);
}

function logMove(step, from, to) {
    document.getElementById("log").innerHTML +=
        `${step}. Move disk from ${from} to ${to}<br>`;
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
// Create disks with different colors
for (let i = n; i >= 1; i--) {
    const disk = document.createElement("div");
    disk.className = `disk color-${i}`;   // 🎨 color by size
    disk.style.width = (30 + i * 15) + "px";
    disk.dataset.size = i;
    rods.A.appendChild(disk);
}
