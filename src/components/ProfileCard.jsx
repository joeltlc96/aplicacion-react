import './styles/ProfileCard.css'

const ProfileCard = ({ usuarios }) => {
    return (
        <>
            {usuarios.map((usuario, index) => (
                /* Agregamos key para evitar errores de React */
                <div key={index} id="profile-card" className='profile-card-container'>
                    
                    {/* Encabezado */}
                    <div className='profile-card-encabezado'>
                        <h3>User Profile</h3>
                        <div><img src='../assets/dots.png' width={20} alt="menu" /></div>
                    </div>
                    
                    {/* Avatar y Nombre */}
                    <div className='profile-card-avatar-nombre'>
                        <img className='avatar-mask' src={usuario.avatar} alt="avatar" />
                        <div>
                            <h3>{usuario.name}</h3>
                            <div className="estrellas">⭐️⭐️⭐️⭐️⭐️</div>
                        </div>
                    </div>
                    
                    {/* Datos: Email, Teléfono, Dirección */}
                    <div className='profile-card-datos'>
                        {/* Fila 1: Email */}
                        <div className="dato-fila">
                            <div className="icono">✉️</div>
                            <div className="texto">{usuario.email}</div>
                        </div>

                        {/* Fila 2: Teléfono (Nuevo) */}
                        <div className="dato-fila">
                            <div className="icono">📱</div>
                            {/* Usamos usuario.phone o un texto de ejemplo si no existe */}
                            <div className="texto">{usuario.phone || "+593 91262721"}</div>
                        </div>

                        {/* Fila 3: Dirección (Nuevo) */}
                        <div className="dato-fila direccion">
                            <div className="icono">📍</div>
                            {/* Usamos usuario.address o un texto de ejemplo */}
                            <div className="texto">
                                {usuario.address || "La 33 portete y venezuela."}
                            </div>
                        </div>
                    </div>
                    
                    {/* Botones */}
                    <div className='profile-card-botones'>
                        <button className='boton-follow'>follow</button>
                        <button className='boton-message'>message</button>
                    </div>
                </div>
            ))}
        </>
    )
}

export default ProfileCard