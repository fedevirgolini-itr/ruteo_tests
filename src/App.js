import './App.css';

function App(props) {
  console.log(props)
  
  let curso = props.saludarA

  return (

        <h1>Hola {curso}</h1>
  );
}

export default App;
