function derivar() {
    let funcion = document.getElementById("funcion").value;
    let orden = parseInt(document.getElementById("orden").value);
    let resultadoDiv = document.getElementById("resultado");

    if (!funcion) {
        resultadoDiv.textContent = "Por favor ingresa una función.";
        return;
    }

    try {
        // Reemplazamos ** por ^ para Math.js
        let funcionProcesada = funcion.replace(/\*\*/g, '^');

        // Calculamos derivada de cualquier orden
        let derivada = math.derivative(funcionProcesada, 'x');
        for (let i = 1; i < orden; i++) {
            derivada = math.derivative(derivada, 'x');
        }

        resultadoDiv.textContent = `f(x) = ${funcion}\n` +
                                   `${orden === 1 ? "f'(x)" : `f^(${orden})(x)`} = ${derivada.toString()}`;

    } catch (error) {
        resultadoDiv.textContent = "Error al calcular la derivada. Revisa la sintaxis de la función.";
        console.error(error);
    }
}

function descargarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let resultado = document.getElementById("resultado").textContent || "No hay resultado";
    doc.text(resultado, 10, 10);
    doc.save("derivada.pdf");
}
