import './styles/Card.css';

const Card = ({nombre, edad, estaActivo}) => {
    /* let estado;
    if (estaActivo) {
        estado = "ACTIVO"
    } else {
        estado = "INACTIVO"
    } */
   const estado = estaActivo ?  "Activo" : "Inactivo";
   const estadoColor = estaActivo ?  "green" : "red";
   const estadoIcono = estaActivo ?  "✅" : "❌";

   /* 
   <div style={{
        border: "1px solid #ccc",
        borderRadius: "15px",
        padding: "15px",
        width: "200px",
        backgroundColor: "#FAEFCF",
        boxShadow: "2px 5px 8px rgba(50,50,50,0.4)"
    }}></div>
    */


 return (
    <div className='bordeCard'>
        <h3>Estudiante</h3>
        <p>Nombre: {nombre}</p>
        <p>Edad: {edad}</p>
        <p style={{color: estadoColor, fontWeight: "bold"}}>Estado: {estadoIcono} {estado}</p>
    </div>
 )
}

export default Card