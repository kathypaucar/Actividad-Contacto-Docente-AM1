export const ArregloDivido = () => {
    const division = (lista: number[]) => {
        return lista.map(numero => {
            return numero / 5
        })
    }
    return (
        <div>
            <h3 className="font-bold text-xl my-4">Del siguiente arreglo devolver un nuevo arreglo con los valores divididos para 5. 
            const arreglo = [5,10,15,20,25,30,35,40,45,50] </h3>
            <span>Estos son los valores que son divididos para 5:</span>
            <br />
            <span className="text-green-500 font-bold text-lg">
                {division([5,10,15,20,25,30,35,40,45,50])}
            </span>
        </div>
    )
}