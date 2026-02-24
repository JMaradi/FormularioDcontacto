import { useState } from 'react'

function App() {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [exito, setExito] = useState(false)

  const handleEnviar = () => {
    // Validar que no estén vacíos
    if (nombre.trim() && email.trim() && mensaje.trim()) {
      setExito(true) // Mostrar mensaje de éxito
      // Limpiar campos
      setNombre('')
      setEmail('')
      setMensaje('')
    } else {
      alert('Por favor, completa todos los campos.')
    }
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded shadow">
        <h1 className="text-2xl font-bold mb-6">Contacto</h1>
        <form>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Nombre</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="Tu nombre"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="tu@email.com"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Mensaje</label>
            <textarea
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="Escribe tu mensaje"
            />
          </div>

          <button
            type="button"
            onClick={handleEnviar}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Enviar
          </button>
        </form>

        {exito && (
          <p className="mt-4 text-green-600 font-semibold">
            ¡Gracias por tu mensaje!
          </p>
        )}
      </div>
    </div>
  )
}

export default App