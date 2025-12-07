import { useState, useEffect } from 'react'
import './App.css'
import Card from './components/Card.jsx'
import ProfileCard from './components/profileCard.jsx';


function App() {
  /* const [contador, setContador] = useState(0); */
  
  /* useEffect(() => {
    // console.log('El componente está cambiando '+contador)
    const timer = setTimeout(() => { console.log("temporizador con useEffect.")}, 3000);

    return () => clearTimeout(timer);
  }, []); */

//const estudiantes = [
  /* {nombre: 'Alejandro', edad: 30, status: true},
  {nombre: 'Carlos', edad: 30, status: false}, */
  /* {nombre: 'Tahis', edad: 19, status: true},
  {nombre: 'Luis Antonio', edad: 19, status: false},
  {nombre: 'Luis Ángel', edad: 19, status: true},
  {nombre: 'Samuel', edad: 19, status: true},
  {nombre: 'Eddy', edad: 19, status: false},
  {nombre: 'Elias', edad: 19, status: false},
  {nombre: 'Joel', edad: 19, status: true}, */
//];
/* const aumentoDeContador = () => {
  setContador(contador + 1)
} */

  /* return (
    <>
      <button
        style={{backgroundColor: "#eab949"}}
        onClick={aumentoDeContador}
      >{contador}</button>

      {estudiantes.map((item) => <Card nombre={item.nombre} edad={item.edad} estaActivo={item.status}/>)}
    </>
  ) */

  /* -------- */ 

  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errores, setErrores] = useState(null);

  useEffect(() => {
    
    const fetchDeUsuario = async () => {
      try {
        const respuesta = await fetch('https://68ec2c59eff9ad3b14017331.mockapi.io/apitlc/v1/users');
        if (!respuesta.ok) throw new Error("Hay un error en obtener datos");
        const data = await respuesta.json();
        setUsuarios(data);
      } catch (err) {
        setErrores(err);
      } finally {
        setLoading(false);
      }
    }
    

    fetchDeUsuario();
  }, []);

  if (loading) return <p>Cargando...</p>;
  if (errores) return <p>Error...{errores}</p>

  return (
    <>
      <ProfileCard usuarios={usuarios} />
    </>
  )
  
}

export default App
