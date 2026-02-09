import type { Alumno } from "../api/interfaces/alumno"

export const ArregloAlumno = () => {
    const listaAlumno: Alumno[] = [
        {
            name: 'Viviana',
            edad: 19,
            calificacion: 10
        },
        {
            name: 'Wendy',
            edad: 20,
            calificacion: 8,
        },
        {
            name: 'Gerson',
            edad: 18,
            calificacion: 9,
        }
    ];

    const promedio = (lista: Alumno[]): number => {
        let valorInicial = 0;
        return lista.reduce((a, b) => a + b.calificacion, valorInicial) / lista.length;
    }

    return (
        <div>
            <h3 className="font-bold text-xl my-4">Crear un arreglo con objetos "alumno" y sus propiedades son nombre, edad y calificaciones. Luego, escribir una función que calcule el promedio de las calificaciones.  </h3>
            <p>El Promedio de los alumnos es:</p> 
            <span className="text-green-500 font-bold text-lg">{promedio(listaAlumno)}</span>
        </div>
    )
}