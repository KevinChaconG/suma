import { useState } from "react";
import Swal from "sweetalert2";

const useSuma =() =>{
    const [numero1, setNumero1] = useState('');
    const [numero2, setNumero2] = useState('');
    const [numero3, setNumero3] = useState('');
    const [resultado, setResultado] = useState('');

    const Suma = () => {
        if (numero1 === ''){
            alert("Ingrese el primer numero")
        }else if (numero2 === ''){
            alert("Ingrese el segundo numero")
        } else{
            let suma = Number(numero1) + Number(numero2);
            setResultado(suma);
        }
    }

    const Limpiar = () => {
        setNumero1('');
        setNumero2('');
        setResultado('');
    }

    return {
        numero1, 
        setNumero1,
        numero2,
        setNumero2,
        resultado,
        Suma,
        Limpiar
    }

}

export default useSuma;