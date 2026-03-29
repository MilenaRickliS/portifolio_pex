import { Routes, Route } from 'react-router-dom'

import Inicio from '../pages/Inicio';
import Arquitetura from '../pages/Arquitetura';
import Documentacao from '../pages/Documentacao';
import Contato from '../pages/Contato';


function RoutesApp(){
  return(
    <Routes>  
      <Route path="/" element={<Inicio/>}/>
      <Route path="/arquitetura" element={<Arquitetura/>}/>
      <Route path="/documentacao" element={<Documentacao/>}/>
      <Route path="/contato" element={<Contato/>}/>  
    </Routes>
  )
}

export default RoutesApp;