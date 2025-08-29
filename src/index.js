import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import Formulario from './Formulario';
import HolaMundo from './HolaMundo';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Chau from './Chau';
import SaludoGral from './SaludoGral';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/saludo' element={<SaludoGral />} >

          <Route path='hola' element={<HolaMundo />} />
          <Route path='chau' element={<Chau />} />

        </Route>


        <Route path='/super' element={<Formulario />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
