let secreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;
document.getElementById("adivinar").addEventListener("click", function () {
    let numero = Number(document.getElementById("numero").value);
    if (!Number.isInteger(numero) || numero < 1 || numero > 100) {
        document.getElementById("mensaje").textContent = "Ingresa un numero valido entre 1 y 100";
        return;
    }
    intentos++;
    document.getElementById("intentos").textContent = "Intentos realizados: "+ intentos;
    if (numero === secreto) {
        document.getElementById("mensaje").textContent = "Ganaste!";
        document.getElementById("secreto").textContent = secreto;
        document.getElementById("adivinar").disabled = true;
    } else if (numero < secreto) {
        document.getElementById("mensaje").textContent = "El numero secreto es mayor";
    } else {
        document.getElementById("mensaje").textContent = "El número secreto es menor";
    }
});
document.getElementById("reiniciar").addEventListener("click", function () {
    secreto = Math.floor(Math.random() * 100) + 1;
    intentos = 0;

    document.getElementById("secreto").textContent = "?";
    document.getElementById("numero").value = "";
    document.getElementById("mensaje").textContent = "";
    document.getElementById("intentos").textContent = "Intentos realizados: 0";
    document.getElementById("adivinar").disabled = false;
});