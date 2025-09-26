canvas = document.getElementById("mi_canvas")
ctx = canvas.getContext("2d") //contexto


function colorRandom() {
    const r = Math.floor(Math.random() * 256)
    const g = Math.floor(Math.random() * 256)
    const b = Math.floor(Math.random() * 256)
    return `rgb(${r}, ${g}, ${b})`
}

function crear_linea(x1, y1, x2, y2, color = "black") {
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.strokeStyle = color
    ctx.stroke()
}


// ctx.beginPath()
// ctx.arc(200, 200, 50, 0, 3.14159 * 3 / 4)
// ctx.strokeStyle = "red"
// ctx.stroke()


function crear_cuadrado(x, y, largo, color = "black") {
    x = x - (largo / 2)
    y = y - (largo / 2)

    // cuadrado principal
    crear_linea(x, y, x + largo, y, color)
    crear_linea(x, y, x, y + largo, color)
    crear_linea(x + largo, y + largo, x + largo, y, color)
    crear_linea(x + largo, y + largo, x, y + largo, color)
}

function crear_cubo(x, y, largo, color = "black") {
    const separacion = largo / 2
    crear_cuadrado(x, y, largo, color)
    crear_cuadrado(x + separacion, y - separacion, largo, color)
    crear_linea(x, y, x - separacion, y + separacion, color)
    crear_linea(x + largo, y, x + separacion, y + separacion, color)
    crear_linea(x, y - largo, x - separacion, y - separacion, color)
    crear_linea(x + largo, y - largo, x + separacion, y - separacion, color)
}

function spawn_cubo_random() {
    const x = Math.random() * window.innerWidth
    const y = Math.random() * window.innerHeight
    const color = colorRandom()
    crear_cubo(x, y, 100, color)
}

function run() {
    setTimeout(() => { spawn_cubo_random(); run() }, 500)

}


window.addEventListener("load", () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    run()
})

canvas.addEventListener("click", (e) => {
    spawn_cubo_random()
})