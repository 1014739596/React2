import { useState } from "react";

function Lista(){
    const [nombres,setNombres] = useState(["Maicol","Juan","Luis","Carlos","Daniel","Grabiel"]); // Estado con array

    return(
        <div>
            <h3>Lista de Nombres:</h3>
                <ul>
                    {nombres.map((nombre, index)=> (
                        <li key ={index}>{nombre}</li>
                    ))}
                </ul>
                <button onClick={() => setNombres(nombre.slice(0, -1))}>
                Eliminar ultimo 
                </button>
        </div>
    );
}
export default Lista;
//lista