import { useState } from 'react'
import './App.css'

import {BrowserRouter, Route, Routes} from "react-router-dom";

import ItemListContainer from './components/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer'; 
import Error from './components/Error';
import Layout from './components/Layout';


function App() {

  return(
    <>
      <Layout />
        <Routes>
          <Route index element={<ItemListContainer/>} />

          <Route path="/:categoryId" element={<ItemListContainer/>} />

          <Route path="/item/:itemId" element={<ItemDetailContainer/>} />

          <Route path="*" element={<Error/>} />
          
          
        </Routes>
    </>
    );
}

export default App
