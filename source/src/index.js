const matriz = [
    [1, 2, 2],
    ['X', 6, 7],
    [5, 8, 9] 
];

function verificarSuma() {
    let solucionCorrecta;

   
    for (let i = 0; i < 3; i++) {
    
        for (let j = 0; j < 3; j++) {
          
            if (matriz[i][j] === 'X') {
               
                if (i === 0) {
                    solucionCorrecta = matriz[2][j] - matriz[1][j];
            
                } else if (i === 1) {
                    solucionCorrecta = matriz[2][j] - matriz[0][j];
               
                } else if (i === 2) {
                    solucionCorrecta = matriz[0][j] + matriz[1][j];
                }
               
                break;
            }
        }
        if (solucionCorrecta !== undefined) {
            break;
        }
    }

    const respuestaUsuario = parseFloat(prompt("La matriz es de suma. ¿Cuál es el valor de 'X'?"));

    if (respuestaUsuario === solucionCorrecta) {
        console.log(`¡Correcto! El valor de 'X' es ${solucionCorrecta}.`);
    } else {
        console.log(`¡Incorrecto! El valor de 'X' es ${solucionCorrecta}.`);
    }
}

verificarSuma();
  