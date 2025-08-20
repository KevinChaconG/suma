import useSuma from "../hooks/useSuma";

const Suma = () => {
    const {numero1, setNumero1, numero2, setNumero2, resultado, 
        Suma, Limpiar,
    } = useSuma();
    
return (

    <div className="container mt-5">
        <div className="row justify-content-center">
            <div className="col-4 mb-3">
                <label className="form-label">Ingrese el primer numero: </label>
                <input type="number" className="form-control" value={numero1} onChange={(e) => setNumero1(e.target.value)}>
                </input>
            </div>
        </div>
            <div className="row justify-content-center">
                 <div className="col-4 mb-3">
                  <label className="form-label">Ingrese el segundo numero: </label>
                   <input type="number" className="form-control" value={numero2} onChange={(e) => setNumero2(e.target.value)}>
                </input>
             </div>
         </div>
            <div className="row justify-content-center">
                 <div className="col-4 mb-3">
                  <label className="form-label">Resultado: </label>
                   <input className="form-control" value={resultado} readOnly>
                </input>
             </div>
         </div>
         
         <div className="row justify-content-center">
            <div className="col-4 mb-3">
                <button className="btn btn-success" onClick={Suma}>Sumar</button>

                <button className="btn btn-danger" onClick={Limpiar}>Limpiar</button>
            </div>

         </div>
    </div>
)
};

export default Suma;