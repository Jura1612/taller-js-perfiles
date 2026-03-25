//Pide al usuario su nombre completo y guárdalo en una variable const.

const nombre = prompt("Ingresa tu nombre");

//Pide su ocupación y guárdala en otra variable const.

const ocupacion = prompt("Cuál es tu ocupación?");

//Pide su edad y guárdala en una variable let.

let edad = prompt("Que edad tienes?");

//Pide que confirme su edad (ej. "Ingresa de nuevo tu edad"). Usa let para almacenar esta nueva edad y explica cómo se reasigna el valor.

let edadConfirmacion = prompt("Ingresa de nuevo tu edad");

function confirmarEdad(edad, edadConfirmacion) {
    if (edad !== edadConfirmacion) {
        alert("Las edades no coinciden, se tomará la segunda como válida");
    }
    return edadConfirmacion;
}

edad = confirmarEdad(edad, edadConfirmacion);

/* 
Es una reasignación un poco más compleja que la que se podría haber hecho (let edad = confirmaredad) pero lo hice de esta manera para que no
funcionara siegamente confiando en que la edad "confirmada fuera la correcta" con el nuevo funcionamiento al menos se alerta que no coincidieron
pero sin restringir el acceso/registro, pero tambien se podría plantear que si se escribieron mal o no coinciden se tiene que corregir la edad
pero como el enunciado habla de reasignar lo dejé así 
*/

//Convierte la edad a Number usando parseInt() o Number().

edad = Number(edad);

//Usa una estructura if/else para comprobar si la edad es un número válido y si es mayor o igual a 18.
//Si el usuario es menor de 18, muestra una alerta (alert()) y usa throw new Error() para detener el programa, explicando el manejo de excepciones.

if (edad >= 18) {
    alert("Acceso permitido");
} else if (isNaN(edad) || edad <= 0) {
    alert("La edad ingresada no es válida, inténtelo nuevamente");
    throw new Error("Edad inválida");
} else {
    alert("Debes ser mayor de 18 años");
    throw new Error("Usuario menor de edad");
}

/* 
En caso de que la edad sea inválida o el usuario sea menor de 18,
se muestra un mensaje con alert() y se utiliza throw new Error()
para lanzar una excepción y detener la ejecución del programa.
*/ 

//Define una función llamada crearPerfil(nombre, edad, ocupacion).
//Usa un operador de comparación (===) para verificar que el nombre no esté vacío.
//Usa un operador de concatenación (+ o ``) para construir un mensaje de bienvenida. Por ejemplo: Hola, ${nombre}. Tienes ${edad} años y eres un/a ${ocupacion}.


function crearPerfil(nombre, edad, ocupacion) {

    if (nombre === null || nombre.trim() === "") { // nombre.trim() === "", no solo valida si el nombre está compuesto solo de espacios, sino que también elimina los espacios del inicio y final del texto
        throw new Error("El nombre no puede estar vacío");
    }

    const mensaje = `Hola, ${nombre}. Tienes ${edad} años y eres ${ocupacion}.`;

    return mensaje;
}

//Llama a la función y muestra el resultado en la consola.

const perfil = crearPerfil(nombre, edad, ocupacion);

console.log(perfil);

//Crea un Array vacío llamado hobbies.

const hobbies = []; // // Se crea un array vacío llamado hobbies para almacenar los datos ingresados por el usuario.


//Usa un ciclo for o while para pedir al usuario 3 hobbies. Cada hobby ingresado debe ser agregado al Array con push().

for (let i = 1; i <= 3; i++) { 
    const hobby = prompt(`Ingresa el hobby #${i}:`);
    hobbies.push(hobby);
}

/*
Se utiliza un ciclo for para pedir tres hobbies. En cada iteración,
el usuario ingresa un hobby que se agrega al array usando el método push(hobby).
*/

//Ahora, usa el método forEach() o un for...of para iterar sobre el Array y mostrar cada hobby en la consola.

hobbies.forEach((hobby, index) => {
    console.log(`${index + 1}. ${hobby}`);
});

//Crea un objeto llamado perfilUsuario que contenga las propiedades nombre, edad, ocupacion y hobbies. Asigna los valores que recopilaste.

const perfilUsuario = {nombre: nombre, edad: edad, ocupacion: ocupacion, hobbies: hobbies};


//Selecciona el div con el id="perfil-container" usando document.getElementById().

const contenedor = document.getElementById("perfil-container");


//se obtiene el elemento del HTML con id "perfil-container" usando document.getElementById().

//Usa innerHTML para inyectar el HTML con la información del perfilUsuario, usando una estructura de plantilla de string (template literal) para que sea más legible.

contenedor.innerHTML = `
    <h2>Perfil de Usuario</h2>
    <p><strong>Nombre:</strong> ${perfilUsuario.nombre}</p>
    <p><strong>Edad:</strong> ${perfilUsuario.edad}</p>
    <p><strong>Ocupación:</strong> ${perfilUsuario.ocupacion}</p>
    <p><strong>Hobbies:</strong></p>
    <ul>
        ${perfilUsuario.hobbies.map(hobby => `<li>${hobby}</li>`).join("")}
    </ul>
`;

//se usa innerHTML para insertar dinámicamente en la página la información almacenada en el objeto, incluyendo la lista de hobbies.

//Fin del taller