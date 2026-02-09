export const SumaArreglo = () => {
  const suma = (lista: number[]): number => {
    const valorInicial = 0;

    return lista.reduce((a, b) => a + b, valorInicial);
  };

  return(
    <div>
        <h3 className="font-bold text-xl my-4">Desarrolle una función que reciba un arreglo como parámetro y como resultado retorne la suma de los elementos del arreglo.</h3>
        <span>La suma de un array es: <br/></span>
        <span className="text-green-500 font-bold text-lg">{suma([1,2,3,4,5,6,7,8,9])}</span> 
    </div>
  )
};
