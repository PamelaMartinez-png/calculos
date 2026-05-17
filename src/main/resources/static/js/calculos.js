function cambiarBoton() {
    const opcion = document.getElementById("opcionSelect").value;
    const boton = document.getElementById("btnAccion");

    if (opcion === "primo" || opcion === "par") {
        boton.textContent = "Verificar";
    } else {
        boton.textContent = "Calcular";
    }
}

function ejecutarOperacion() {
    const numero = parseInt(document.getElementById("numeroInput").value);
    const opcion = document.getElementById("opcionSelect").value;
    const resultado = document.getElementById("resultadoTexto");

    if (isNaN(numero)) {
        resultado.textContent = "Resultado: Ingrese un número válido.";
        return;
    }

    if (opcion === "primo") {
        let esPrimo = true;
        if (numero < 2) esPrimo = false;
        for (let i = 2; i < numero; i++) {
            if (numero % i === 0) esPrimo = false;
        }
        resultado.textContent = "Resultado: " + (esPrimo ? "Es primo" : "No es primo");
    }

    if (opcion === "par") {
        if (numero % 2 === 0) {
            resultado.textContent = "Resultado: Es par";
        } else {
            resultado.textContent = "Resultado: Es impar";
        }
    }

    if (opcion === "factorial") {
        let total = 1;
        for (let i = 2; i <= numero; i++) {
            total = total * i;
        }
        resultado.textContent = "Resultado: " + total;
    }

    if (opcion === "suma_pares") {
        let suma = 0;
        for (let i = 1; i <= numero; i++) {
            if (i % 2 === 0) suma = suma + i;
        }
        resultado.textContent = "Resultado: " + suma;
    }

    if (opcion === "suma_impares") {
        let suma = 0;
        for (let i = 1; i <= numero; i++) {
            if (i % 2 !== 0) suma = suma + i;
        }
        resultado.textContent = "Resultado: " + suma;
    }
}