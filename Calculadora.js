// Importamos readline para leer datos de la consola
const rl = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout,
});

// Función para preguntar al usuario
const preguntar = (pregunta) => {
    return new Promise((resolver) => {
        rl.question(pregunta, (respuesta) => resolver(respuesta));
    });
};

// Función que hace las operaciones
const realizarOperacion = async (tipo) => {
    const num1 = Number(await preguntar("Ingresa el primer número: "));
    const num2 = Number(await preguntar("Ingresa el segundo número: "));
    let resultado;

    switch (tipo) {
        case "Suma":
            resultado = num1 + num2;
            break;
        case "Resta":
            resultado = num1 - num2;
            break;
        case "Multiplicacion":
            resultado = num1 * num2;
            break;
        case "Division":
            if (num2 !== 0) {
                resultado = num1 / num2;
            } else {
                console.log("❌ No se puede dividir entre 0");
                return;
            }
            break;
    }

    console.log(` ✅ El resultado de la ${tipo} es: ${resultado}` );
};

// Menú principal
const menu = async () => {
    console.log("\n==== CALCULADORA ====");
    console.log("1. Sumar");
    console.log("2. Restar");
    console.log("3. Multiplicar");
    console.log("4. Dividir");
    console.log("5. Salir\n");

    const opcion = await preguntar("Elige una opción: ");

    switch (opcion) {
        case "1":
            await realizarOperacion("Suma");
            break;
        case "2":
            await realizarOperacion("Resta");
            break;
        case "3":
            await realizarOperacion("Multiplicacion");
            break;
        case "4":
            await realizarOperacion("Division");
            break;
        case "5":
            console.log("👋 Gracias por usar la calculadora");
            rl.close();
            return;
        default:
            console.log("❌ Opción no válida");
            break;
    }

    menu(); // vuelve a mostrar el menú hasta que el usuario elija salir
};

// Iniciar el programa
menu();

