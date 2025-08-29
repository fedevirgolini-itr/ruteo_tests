import { useState } from "react"
import "./Nombre.css"

function Nombre() {

  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    correo: "",
    genero: ""
  })

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]:e.target.value})
    console.log(e)
  }

  return (
    <form >
      <div>
        <label>Nombre:</label>
        <input type="text" name="nombre" onChange={handleChange} />
      </div>

      <div>
        <label>Apellido:</label>
        <input type="text" name="apellido" onChange={handleChange} />
      </div>

      <div>
        <label>Correo electrónico:</label>
        <input type="email" name="correo" onChange={handleChange} />
      </div>

      <div>
        <label>Género:</label>
        <select name="genero" onChange={handleChange}>
          <option value="">Seleccionar</option>
          <option value="masculino">Masculino</option>
          <option value="femenino">Femenino</option>
          <option value="otro">Otro</option>
        </select>
      </div>

      <button type="submit">Enviar</button>
    </form>
  );
}

export default Nombre