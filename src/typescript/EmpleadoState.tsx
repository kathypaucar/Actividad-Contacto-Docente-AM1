import { useState } from "react"

export const EmpleadoState = () => {
    const [acumulador, setAcumulador] = useState<number>(0);

    const aumentar = (): void => {
        setAcumulador(acumulador + 5);
    }

    const disminuir = (): void => {
        setAcumulador(acumulador - 5);
    }

    return (
        <div className="space-y-4 flex flex-col">
            <h3 className="font-bold text-xl my-4">Empleando el hook useState crear un acumulador de 5. Se debe visualizar el valor del acumular y dos botones (incrementar - disminuir) </h3>
            <span className="px-4 border mx-auto">
                {acumulador}
            </span>
            <div className="flex w-full justify-center gap-8">
                <button className="px-4 py-1 text-white rounded-lg bg-blue-500" onClick={aumentar}>+5</button>
                <button className="px-4 py-1 text-white rounded-lg bg-blue-500" onClick={disminuir} disabled={acumulador === 0}>-5</button>
            </div>
        </div>
    )
}