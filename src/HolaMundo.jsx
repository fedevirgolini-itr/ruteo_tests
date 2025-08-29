import React from 'react'

function HolaMundo(props) {

  let saludo = props.saludo;
  console.log(saludo)
  return (
    <div>
    aca deberia estar hola: 
      {saludo}
    </div>
  )
}

export default HolaMundo;