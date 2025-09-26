btn_dibujar = document.getElementById("btn_dibujar")
input_funcion = document.getElementById("input_funcion")
input_color = document.getElementById("input_color")
canvas = document.querySelector("#mi_canvas")
ctx = canvas.getContext("2d")

canvas.width = 400
canvas.height = 400

function cart(x, y) {
    //convertir mis coordenadas cartesiano
    return [x + canvas.width / 2, -y + canvas.height / 2]
}

function punto(x, y, color = "white") {
    ctx.beginPath()
    ctx.fillStyle = color
    ctx.strokeStyle = "transparent"
    ctx.arc(x, y, 1, 0, 2 * Math.PI)
    ctx.fill()
    ctx.stroke()
}

function crear_linea(x1, y1, x2, y2, color = "white") {
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.strokeStyle = color
    ctx.stroke()
}

function crear_grilla(filas = 10, columnas = 10, color = "white") {
    const distancia_x = canvas.width / columnas
    const distancia_y = canvas.height / filas

    for (x = 0; x < columnas; x++) {
        crear_linea(x * distancia_x, 0, x * distancia_x, canvas.height, color)
    }
    for (y = 0; y < filas; y++) {
        crear_linea(0, y * distancia_y, canvas.width, y * distancia_y, color)
    }
}

function crear_ejes_cartesianos() {
    // PENDIENTE
    crear_linea(canvas.width / 2, 0, canvas.width / 2, canvas.height, "blue")
    crear_linea(0, canvas.height / 2, canvas.width, canvas.height / 2, "blue")
}

function crearPlano() {
    crear_grilla(10, 10, "gray")
    crear_ejes_cartesianos()
}

function graficar(f, freq, desde, hasta, color = "white") {
    for (i = desde; i < hasta; i += freq) {
        y = f(i)
        punto(...cart(i, y), color)
    }
}

function tranformar_string_funcion(string) {
    // Solucionar Modulo escrito como |x|
    //solucionar productos escritos como 2x o 2sen(x)
    string = string.replaceAll(" ", "")
    string = string.replaceAll("^", "**")
    string = string.replaceAll("sqrt", "Math.sqrt")
    string = string.replaceAll("sen", "Math.sin")
    string = string.replaceAll("cos", "Math.cos")
    string = string.replaceAll("tan", "Math.tan")

    string = "return " + string
    return new Function("x", string)
}

function reiniciar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    crearPlano()
}

function dibujar() {
    funcion = input_funcion.value
    funcion = tranformar_string_funcion(funcion)
    color = input_color.value
    graficar(funcion, 0.1, -400, 400, color)
}






// funciones matematicas:
function cuadratica(x) {
    return -((x / 10) ** 2)
}

function modulo(x) {
    return Math.abs(x)
}

function K(x) {
    return Math.sqrt(x) * 10
}

function lineal(x) {
    return x * 5
}

// graficar(cuadratica, 0.1, -400, 400, "red")
// graficar(lineal, 0.1, -400, 400, "brown")
// graficar(K, 0.1, -400, 400, "cyan")
// graficar(modulo, 0.1, -400, 400, "white")


btn_dibujar.addEventListener("click", dibujar)
crearPlano()
// punto(...cart(0, 10))
// punto(...cart(50, 20))
