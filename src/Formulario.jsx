import { useState } from "react";
import "./Nombre.css"

function Formulario() {
  const [lista, setLista] = useState([])
  const [idactual, setIdactual] = useState(0)
  const [productoActual, setProductoActual] = useState({
    nombre: "",
    precio: 0,
    categoria: ""

  })

  const hic = (e) => {
    let { name, value } = e.target
    setProductoActual({ ...productoActual, [name]: value })
  }

  const agregarProducto = (e) => {
    e.preventDefault()
    let productoNuevo = {
      id: idactual,
      nombre: productoActual.nombre,
      precio: productoActual.precio,
      categoria: productoActual.categoria,
      comprado: false
    }
    setLista([...lista, productoNuevo])
    setIdactual(idactual + 1)
  }

  return (
    <>
      <form onSubmit={agregarProducto}>
        <div>
          <label>Nombre</label>
          <input type="Text" name="nombre" onChange={hic} required/>
        </div>

        <div>
          <label>precio:</label>
          <input type="number" name="precio" onChange={hic} />
        </div>

        <div>
          <label>Categoría:</label>
          <input type="Text" name="categoria" onChange={hic} />
        </div>

        <button type="submit">Agregar</button>
      </form>

      {lista.map((elemento) => <div>
        <p>Nombre del producto: {elemento.nombre}</p>
        <button >Eliminar</button>
        <button >Comprar</button>

      </div>)}

      <a href="/saludo" >link</a>

    </>
  );
}

export default Formulario