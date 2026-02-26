let graficaActual;

function calcularLaplace() {

    let tipo = document.getElementById("tipoFuncion").value;

    let formula = "";
    let pasos = "";
    let resultado = "";

    let n, K, a;

    function evaluarExpresion(valor) {

        if (!valor) return NaN;

        valor = valor.toLowerCase();
        valor = valor.replace(/π/g, "Math.PI");
        valor = valor.replace(/pi/g, "Math.PI");

        // Solo permitir números, operadores básicos y Math.PI
        if (!/^[0-9+\-*/().\sMathPI]*$/.test(valor)) {
            return NaN;
        }

        try {
            return Function("return " + valor)();
        } catch {
            return NaN;
        }
    }

    function gamma(z) {
        const g = 7;
        const C = [
            0.99999999999980993,
            676.5203681218851,
            -1259.1392167224028,
            771.32342877765313,
            -176.61502916214059,
            12.507343278686905,
            -0.13857109526572012,
            9.9843695780195716e-6,
            1.5056327351493116e-7
        ];

        if (z < 0.5) {
            return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
        }

        z -= 1;
        let x = C[0];

        for (let i = 1; i < g + 2; i++) {
            x += C[i] / (z + i);
        }

        const t = z + g + 0.5;
        return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
    }
    
    // ==========================
    // CONSTANTE
    // ==========================
    if (tipo === "constante") {

        let nTexto = document.getElementById("n").value;
        let n = evaluarExpresion(nTexto);

        if (isNaN(n)) {
            alert("Ingrese un valor válido para la constante.");
            return;
        }

        formula = "\\( L\\{c\\} = \\frac{c}{s} \\)";

        pasos = `
        <b>Paso 1:</b> Identificamos que la función es constante (${nTexto}).<br><br>

        <b>Paso 2:</b> Aplicamos la definición:
        \\[
        L\\{${nTexto}\\} = \\int_0^{\\infty} e^{-st} (${nTexto}) dt
        \\]

        <b>Paso 3:</b> Sacamos la constante:
        \\[
        = ${nTexto} \\int_0^{\\infty} e^{-st} dt
        \\]

        <b>Paso 4:</b> Evaluamos la integral:
        \\[
        = ${nTexto} \\left( \\frac{1}{s} \\right)
        \\]

        <b>Paso 5:</b> Resultado final:
        \\[
        = \\frac{${nTexto}}{s}
        \\]
        `;

        resultado = `\\( \\frac{${nTexto}}{s} \\)`;
    }

    // ==========================
    // POTENCIA
    // ==========================
    if (tipo === "potencia") {

        let nTexto = document.getElementById("n").value;
        n = evaluarExpresion(nTexto);

        if (isNaN(n)) {
            alert("Ingrese un valor válido para n");
            return;
        }

        let fact;
        let resultadoNumerico;
        let exponente;
        let formulaGeneral;
        let formulaPaso2;
        let formulaPaso3;
        let expresionFactorial;

        if (Number.isInteger(n)) {

            fact = factorial(n);
            resultadoNumerico = fact;
            exponente = n + 1;

            formulaGeneral = "\\( L\\{t^n\\} = \\frac{n!}{s^{n+1}} \\)";
            formulaPaso2 = "L\\{t^n\\} = \\frac{n!}{s^{n+1}}";
            formulaPaso3 = `\\frac{${n}!}{s^{${exponente}}}`;
            expresionFactorial = `${n}!`;

        } else {

            fact = gamma(n + 1);
            resultadoNumerico = fact.toFixed(6);
            exponente = (n + 1).toFixed(3);

            formulaGeneral = "\\( L\\{t^n\\} = \\frac{\\Gamma(n+1)}{s^{n+1}} \\)";
            formulaPaso2 = "L\\{t^n\\} = \\frac{\\Gamma(n+1)}{s^{n+1}}";
            formulaPaso3 = `\\frac{\\Gamma(${exponente})}{s^{${exponente}}}`;
            expresionFactorial = `\\Gamma(${exponente})`;
        }

        formula = formulaGeneral;

        pasos = `
        <b>Paso 1:</b> Identificamos:
        \\[
        t^{${nTexto}}
        \\]

        <b>Paso 2:</b> Aplicamos la fórmula general:
        \\[
        ${formulaPaso2}
        \\]

        <b>Paso 3:</b> Sustituimos n = ${nTexto}:
        \\[
        = ${formulaPaso3}
        \\]

        <b>Paso 4: Evaluamos ${
            Number.isInteger(n) 
                ? "el factorial porque n es un número entero"
                : "la función Gamma porque n no es entero"
        }</b>
        \\[
        ${expresionFactorial} = ${resultadoNumerico}
        \\]

        <b>Paso 5:</b> Resultado final:
        \\[
        = \\frac{${resultadoNumerico}}{s^{${exponente}}}
        \\]
        `;

        resultado = `\\( \\frac{${resultadoNumerico}}{s^{${exponente}}} \\)`;
    }

    // ==========================
    // CONSTANTE × POTENCIA
    // ==========================
    if (tipo === "constantePotencia") {

        let KTexto = document.getElementById("K").value;
        let nTexto = document.getElementById("n").value;

        K = evaluarExpresion(KTexto);
        n = evaluarExpresion(nTexto);

        if (isNaN(K) || isNaN(n)) {
            alert("Ingrese valores válidos.");
            return;
        }

        let fact;
        let resultadoNumerico;
        let exponente;
        let formulaGeneral;
        let formulaPaso3;
        let expresionFactorial;

        if (Number.isInteger(n)) {

            fact = factorial(n);
            resultadoNumerico = (K * fact);
            exponente = n + 1;

            formulaGeneral = "\\( L\\{K t^n\\} = K \\frac{n!}{s^{n+1}} \\)";
            formulaPaso3 = `${KTexto} \\frac{${n}!}{s^{${exponente}}}`;
            expresionFactorial = `${n}!`;

        } else {

            fact = gamma(n + 1);
            resultadoNumerico = (K * fact).toFixed(6);
            exponente = (n + 1).toFixed(3);

            formulaGeneral = "\\( L\\{K t^n\\} = K \\frac{\\Gamma(n+1)}{s^{n+1}} \\)";
            formulaPaso3 = `${KTexto} \\frac{\\Gamma(${exponente})}{s^{${exponente}}}`;
            expresionFactorial = `\\Gamma(${exponente})`;
        }

        formula = formulaGeneral;

        pasos = `
        <b>Paso 1: Identificamos la función</b>
        \\[
        f(t) = ${KTexto}t^{${nTexto}}
        \\]

        <b>Paso 2: Aplicamos linealidad</b>
        \\[
        L\\{K t^n\\} = K L\\{t^n\\}
        \\]

        <b>Paso 3: Usamos la fórmula general</b>
        \\[
        L\\{t^n\\} = ${
            Number.isInteger(n)
                ? "\\frac{n!}{s^{n+1}}"
                : "\\frac{\\Gamma(n+1)}{s^{n+1}}"
        }
        \\]

        <b>Paso 4: Evaluamos ${
            Number.isInteger(n)
                ? "el factorial porque n es entero"
                : "la función Gamma porque n no es entero"
        }</b>
        \\[
        ${expresionFactorial} = ${fact}
        \\]

        <b>Paso 5: Multiplicamos por K</b>
        \\[
        ${KTexto} \\cdot ${fact} = ${resultadoNumerico}
        \\]

        <b>Paso 6: Resultado final</b>
        \\[
        \\frac{${resultadoNumerico}}{s^{${exponente}}}
        \\]
        `;

        resultado = `\\( \\frac{${resultadoNumerico}}{s^{${exponente}}} \\)`;
    }

    // ==========================
    // EXPONENCIAL POSITIVA
    // ==========================
    if (tipo === "exponencialPositiva") {

        a = evaluarExpresion(document.getElementById("a").value);

        formula = "\\( L\\{e^{at}\\} = \\frac{1}{s-a} \\)";

        pasos = `
        <b>Paso 1:</b> Identificamos una función exponencial:
        \\[
        e^{${a}t}
        \\]

        <b>Paso 2:</b> Aplicamos la fórmula:
        \\[
        L\\{e^{at}\\} = \\frac{1}{s-a}
        \\]

        <b>Paso 3:</b> Sustituimos a = ${a}:
        \\[
        = \\frac{1}{s-${a}}
        \\]

        <b>Paso 4:</b> Resultado final:
        \\[
        \\frac{1}{s-${a}}
        \\]
        `;

        resultado = `\\( \\frac{1}{s-${a}} \\)`;
    }

    // ==========================
    // EXPONENCIAL NEGATIVA N
    // ==========================
    if (tipo === "expPotenciaNegativa") { 

        let aTexto = document.getElementById("a").value;
        let nTexto = document.getElementById("n").value;

        a = evaluarExpresion(aTexto);
        n = evaluarExpresion(nTexto);

        if (isNaN(a) || isNaN(n)) {
            alert("Ingrese valores válidos.");
            return;
        }

        let fact;
        let resultadoNumerico;
        let exponente;
        let formulaGeneral;
        let formulaPaso3;
        let expresionFactorial;

        if (Number.isInteger(n)) {

            fact = factorial(n);
            resultadoNumerico = fact;
            exponente = n + 1;

            formulaGeneral = "L\\{e^{-at} t^n\\} = \\frac{n!}{(s+a)^{n+1}}";
            formulaPaso3 = `\\frac{${n}!}{(s+${aTexto})^{${exponente}}}`;
            expresionFactorial = `${n}!`;

        } else {

            fact = gamma(n + 1);
            resultadoNumerico = fact.toFixed(6);
            exponente = (n + 1).toFixed(3);

            formulaGeneral = "L\\{e^{-at} t^n\\} = \\frac{\\Gamma(n+1)}{(s+a)^{n+1}}";
            formulaPaso3 = `\\frac{\\Gamma(${exponente})}{(s+${aTexto})^{${exponente}}}`;
            expresionFactorial = `\\Gamma(${exponente})`;
        }

        formula = `\\( ${formulaGeneral} \\)`;

        pasos = `
        <b>Paso 1: Identificamos la función</b>
        \\[
        f(t) = e^{-${aTexto}t} t^{${nTexto}}
        \\]
        Es una función del tipo \\( e^{-at} t^n \\).

        <br><br>

        <b>Paso 2: Aplicamos la fórmula general</b>
        \\[
        ${formulaGeneral}
        \\]

        <br><br>

        <b>Paso 3: Sustituimos los valores de a y n</b></br>
        Primero calculamos:
        \\[
        ${n} + 1 = ${exponente}
        \\]

        Entonces:
        \\[
        = ${formulaPaso3}
        \\]

        <br><br>

        <b>Paso 4: Evaluamos la función ${Number.isInteger(n) ? "factorial" : "Gamma"}</b>
        \\[
        ${expresionFactorial} = ${resultadoNumerico}
        \\]

        <br><br>

        <b>Paso 5: Resultado final</b>
        \\[
        = \\frac{${resultadoNumerico}}{(s+${aTexto})^{${exponente}}}
        \\]
        `;

        resultado = `\\( \\frac{${resultadoNumerico}}{(s+${aTexto})^{${exponente}}} \\)`;
    }
    
    // ==========================
    // EXPONENCIAL NEGATIVA
    // ==========================

    if (tipo === "exponencialNegativa") {

        let aTexto = document.getElementById("a").value;
        let a = evaluarExpresion(aTexto);

        if (isNaN(a)) {
            alert("Ingrese un valor válido para a");
            return;
        }

        formula = "\\( L\\{e^{-at}\\} = \\frac{1}{s+a} \\)";

        pasos = `
        <b>Paso 1:</b>
        \\[
        e^{-${aTexto}t}
        \\]

        <b>Paso 2:</b> Aplicamos la fórmula:
        \\[
        L\\{e^{-at}\\} = \\frac{1}{s+a}
        \\]

        <b>Paso 3:</b> Sustitu  imos:
        \\[
        = \\frac{1}{s+${aTexto}}
        \\]
        `;

        resultado = `\\( \\frac{1}{s+${aTexto}} \\)`;
    }

    // ==========================
    // SENO
    // ==========================
    if (tipo === "seno") {

        a = evaluarExpresion(document.getElementById("a").value);

        formula = "\\( L\\{\\sin(at)\\} = \\frac{a}{s^2 + a^2} \\)";

        pasos = `
        <b>Paso 1:</b> Identificamos función seno:
        \\[
        \\sin(${a}t)
        \\]

        <b>Paso 2:</b> Aplicamos la fórmula:
        \\[
        L\\{\\sin(at)\\} = \\frac{a}{s^2 + a^2}
        \\]

        <b>Paso 3:</b> Sustituimos a = ${a}:
        \\[
        = \\frac{${a}}{s^2 + ${a}^2}
        \\]

        <b>Paso 4:</b> Elevamos al cuadrado:
        \\[
        ${a}^2 = ${a**2}
        \\]

        <b>Paso 5:</b> Resultado final:
        \\[
        = \\frac{${a}}{s^2 + ${a**2}}
        \\]
        `;

        resultado = `\\( \\frac{${a}}{s^2 + ${a**2}} \\)`;
    }

    // ==========================
    // COSENO
    // ==========================
    if (tipo === "coseno") {

        a = evaluarExpresion(document.getElementById("a").value);

        formula = "\\( L\\{\\cos(at)\\} = \\frac{s}{s^2 + a^2} \\)";

        pasos = `
        <b>Paso 1:</b> Identificamos función coseno:
        \\[
        \\cos(${a}t)
        \\]

        <b>Paso 2:</b> Aplicamos la fórmula:
        \\[
        L\\{\\cos(at)\\} = \\frac{s}{s^2 + a^2}
        \\]

        <b>Paso 3:</b> Sustituimos a = ${a}:
        \\[
        = \\frac{s}{s^2 + ${a}^2}
        \\]

        <b>Paso 4:</b> Elevamos al cuadrado:
        \\[
        ${a}^2 = ${a**2}
        \\]

        <b>Paso 5:</b> Resultado final:
        \\[
        = \\frac{s}{s^2 + ${a**2}}
        \\]
        `;

        resultado = `\\( \\frac{s}{s^2 + ${a**2}} \\)`;
    }

    document.getElementById("formula").innerHTML = formula;
    document.getElementById("pasos").innerHTML = pasos;
    document.getElementById("resultadoFinal").innerHTML = resultado;

    MathJax.typeset();
}

// ==========================
// FACTORIAL
// ==========================

function factorial(n) {
    if (!Number.isInteger(n) || n < 0) {
        return NaN;
    }

    let resultado = 1;
    for (let i = 1; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}

// --------------------------
// INPUTS DINÁMICOS
// --------------------------
function limpiarEntrada(input) {
    input.value = input.value.replace(/[^0-9./π]/gi, "");
}


function actualizarInputs() {

    let tipo = document.getElementById("tipoFuncion").value;
    let contenedor = document.getElementById("inputsDinamicos");

    contenedor.innerHTML = "";

    if (tipo === "constante") {
        contenedor.innerHTML =
            '<input type="text" id="n" placeholder="Valor de C" oninput="limpiarEntrada(this)">';
    }

    if (tipo === "potencia") {
        contenedor.innerHTML =
            '<input type="text" id="n" placeholder="Valor de n" oninput="limpiarEntrada(this)">';
    }

    else if (tipo === "constantePotencia") {
        contenedor.innerHTML =
            '<input type="text" id="K" placeholder="Valor de K"oninput="limpiarEntrada(this)" >' +
            '<input type="text" id="n" placeholder="Valor de n"oninput="limpiarEntrada(this)" >';
    }

    else if (tipo === "exponencialPositiva" ||
             tipo === "exponencialNegativa") {

        contenedor.innerHTML =
            '<input type="text" id="a" placeholder="Valor de a"oninput="limpiarEntrada(this)" >';
    }

    else if (tipo === "expPotenciaNegativa") {

        contenedor.innerHTML =
            '<input type="text" id="a" placeholder="Valor de a"oninput="limpiarEntrada(this)" >' +
            '<input type="text" id="n" placeholder="Valor de n"oninput="limpiarEntrada(this)" >';
    }

    else if (tipo === "seno" || tipo === "coseno") {

        contenedor.innerHTML =
            '<input type="text" id="a" placeholder="Valor de a"oninput="limpiarEntrada(this)" >';
    }
}

document.addEventListener("DOMContentLoaded", function() {

    const selector = document.getElementById("tipoFuncion");

    selector.addEventListener("change", actualizarInputs);

    actualizarInputs();
});


