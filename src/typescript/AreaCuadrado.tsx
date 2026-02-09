import { useState, type KeyboardEvent} from "react";

export const AreaCuadrado = () => {
    const [lado, setLado] = useState<number>(0)
    const [resultado, setResultado] = useState(0)

    //funciones con parametros return
    const calcularArea = (num1: number): void => {
        let a = num1 ** 2;
        setResultado(a);
    }

    const ingresoLado=(event: KeyboardEvent<HTMLInputElement>)=>{
        event.preventDefault()
        const value = (event.target as HTMLInputElement).value;
        setLado(Number(value));
    }


    return (
        <div>
            <h3 className="font-bold text-xl my-4">Crear una función con parámetros que permita calcular el área de un cuadrado. </h3>
            <input className="border" type="text" onKeyUp={(e)=>ingresoLado(e)}/> 
            <button className="px-4 py-1 text-white bg-pink-300 mx-4" onClick={()=>calcularArea(lado)}>Calcular</button>
            <br />
            <span>El resultado del area de un cuadrado cuyos lados son de {lado} es: {resultado}</span>
            <br />
            
        </div>
        
    )
}

