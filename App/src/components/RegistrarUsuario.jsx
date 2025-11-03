import { useState } from 'react';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';

function RegistarUsuario({onRegister, cambiarVista}){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');}

    //Funcion para registrar
    const registrar = async() => {
        const auth = getAuth();
        createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            //Signed up
            const user = userCredential.user;
            console.log("Cuenta creada con éxito");
        })
    .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.error("Error al registrar al usuario");
    console.log(errorCode);
    console.log(errorMessage);
    });
}

return(
    <div>
        <h2>Registrar Usuario</h2> 
        <input 
        type="email"
        placeholder='Escribe tu email'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        />
        <input 
        type="password"
        placeholder='Escribe tu contraseña'
        value={password}
        onChange={(e) => serPassword(e.target.value)}
        />
        <button onClick={registrar}>Registrar</button>
     </div>
)

export default RegistarUsuario;
    