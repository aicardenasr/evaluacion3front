import { useState } from 'react'

function App() {

  const [destino, setDestino] = useState("")
  const [personas, setPersonas] = useState("")
  const [dias, setDias] = useState("")
  const [presupuesto, setPresupuesto] = useState("")
  const [resultado, setResultado] = useState(null)
  const [estado, setEstado] = useState("")
  const [mensaje, setMensaje] = useState("")

  const calcular = (e) => {
    e.preventDefault()
    if(!destino || !dias || !personas || !presupuesto){
      alert("Debe ingresar todos los campos")
      return
    }

    const calculo = personas * dias * presupuesto 
    let clasificacion

    if(calculo>1500000) clasificacion = "Alto"
    else if(calculo > 800000 && calculo < 1500000) clasificacion = "Moderado"
    else clasificacion = "Accesible"


    if (clasificacion === "Alto") setMensaje("Gasto excesivo")
    else if (clasificacion === "Moderado") setMensaje("Gasto Moderado")
    else setMensaje("Gasto apto y controlado")

    setResultado(calculo)
    setEstado(clasificacion)

  }


  const obtenerMensaje = () => {
    if (estado === "Alto") setMensaje("Gasto excesivo")
    if (estado === "Moderado") setMensaje("Gasto Moderado")
    setMensaje("Gasto excesivo")
  }

  const obtenerColor = () => {
    if (estado === "Alto") return "danger"
    if (estado === "Moderado") return "warning"
    return "secondary"
  }

  return(
    <div className="container my-3">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-head bg-dark">
              <h1 className='text-center text-light my-2'>Calculadora de presupuesto</h1>
            </div>
            <div className="card-body">
              <form onSubmit={calcular}>
                <div className='mb-3'>
                  <label className='form-label'>Destino</label>
                  <input type="text" className='form-control' value={destino} onChange={(e)=> setDestino(e.target.value)}/>
                </div>
                <div className='mb-3'>
                  <label className='form-label'>Numero de personas</label>
                  <input type="number" className='form-control' value={personas} onChange={(e)=> setPersonas(e.target.value)} />
                </div>
                <div className='mb-3'>
                  <label className='form-label'>Dias de estadia</label>
                  <input type="number" className='form-control' value={dias} onChange={(e)=> setDias(e.target.value)} />
                </div>
                <div className='mb-3'>
                  <label className='form-label'>Presupuesto diario por persona</label>
                  <input type="number" className='form-control' value={presupuesto} onChange={(e)=> setPresupuesto(e.target.value)} />
                </div>
                <div className='d-flex gap-2'>
                  <button type="submit" className='btn btn-dark'>Calcular</button>
                </div>
              </form>
              {
                resultado && (
                  <div className={`alert alert-${obtenerColor()} my-4`}>
                  <h5> Resultado </h5>

                  <p>Destino: {destino}</p>

                  <p>Numero de personas: {personas}</p>

                  <p>Cantidad de dias {dias} </p>

                  <p>Presupuesto: ${resultado}</p> 

                  <p>Clasificacion: {estado}</p> 

                  <p>{mensaje}</p>

                </div>
                )
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
