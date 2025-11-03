import { useState } from 'react'
import './App.css'
//importamos firebase
import app from './firebase'
import AddUser from './components/AddUser';
import UserList from './components/UserList';
import RegistarUsuario from './components/RegistrarUsuario';

function App() {
  console.log(app);
  
  return (
    <>
      <div className='Inicio'>
        <h1 className='Titulo'>Mi pagina web con React y Firebase</h1>
      </div>

      <AddUser />
      <hr />
      <UserList />

      <hr />
      <RegistarUsuario />
    </>
  )
}

export default App