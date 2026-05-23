// src/App.jsx
import { useState } from 'react'
import Header from './componentes/header'
import Guitar from './componentes/guitarras'
import Footer from './componentes/footer'
import { db } from './datos/db'

export default function App() {
  const [datos] = useState(db)

  return (
    <>
      <Header />

      <main className="container-xl mt-5">
        <h2 className="text-center my-5">Nuestra Colección</h2>

        <div className="row mt-5">
          {datos.map((guitarra) => (
            <Guitar 
              key={guitarra.id} 
              guitarra={guitarra} 
            />
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}