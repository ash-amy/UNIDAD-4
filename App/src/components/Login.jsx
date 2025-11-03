import { useState } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const iniciarSecion = async () => {
        const auth = getAuth();
    signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
        // Signed in 
        const user = userCredential.user;
        console.log("Se inició sesión");
    })
    .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log("Error al iniciar sesión")
  });

}

    return(
        <div>
            <h1>Iniciar Sesión</h1>
            <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)} 
            />

            <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)} 
            />

            <button onClick={iniciarSesion}>Iniciar Sesión</button>
        </div>
    )