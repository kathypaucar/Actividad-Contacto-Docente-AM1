import { AreaCuadrado } from "./typescript/AreaCuadrado";
import { ArregloAlumno } from "./typescript/ArregloAlumno";
import { ArregloDivido } from "./typescript/ArregloDivido";
import { EmpleadoState } from "./typescript/EmpleadoState";
import { SumaArreglo } from "./typescript/SumaArreglo";

const App = () => {
  return(
    <div>
      <h1 className="text-2xl text-red-400 font-semibold">Métodos Arreglo</h1>
      <hr />
      {/* Ejercicio 1 */}
      <AreaCuadrado/>
      {/* Ejercicio 2 */}
      <SumaArreglo/>
      {/* Ejercicio 3 */}
      <ArregloDivido/>
      {/* Ejercicio 4 */}
      <ArregloAlumno />
      {/* Ejercicio 5 */}
      <EmpleadoState />
    </div>
  )
}

export default App;