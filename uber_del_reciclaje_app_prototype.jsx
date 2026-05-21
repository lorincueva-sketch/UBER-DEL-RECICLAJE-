export default function UberDelReciclajeApp() {
  const estadisticas = [
    {
      titulo: "Recojos realizados",
      valor: "+1,250",
    },
    {
      titulo: "Kg reciclados",
      valor: "+8,400 kg",
    },
    {
      titulo: "Usuarios activos",
      valor: "+530",
    },
  ];
  const recicladores = [
    {
      nombre: "Juan Pérez",
      material: "Plástico y cartón",
      distancia: "1.2 km",
      estado: "Disponible",
    },
    {
      nombre: "María López",
      material: "Vidrio y papel",
      distancia: "2.1 km",
      estado: "En ruta",
    },
    {
      nombre: "Carlos Ramos",
      material: "Metales y electrónicos",
      distancia: "3.4 km",
      estado: "Disponible",
    },
  ];

  return (
    <div className="min-h-screen bg-green-50 p-6 font-sans">
      <div className="max-w-6xl mx-auto">
        <nav className="bg-white rounded-3xl shadow-lg p-5 mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-green-700">
              Uber del Reciclaje
            </h1>
            <p className="text-sm text-gray-500">
              Plataforma ambiental inteligente
            </p>
          </div>

          <div className="flex gap-3">
            <button className="bg-green-700 text-white px-5 py-2 rounded-xl hover:bg-green-800 transition">
              Iniciar sesión
            </button>

            <button className="border border-green-700 text-green-700 px-5 py-2 rounded-xl hover:bg-green-50 transition">
              Registrarse
            </button>
          </div>
        </nav>
        <div className="bg-green-700 text-white rounded-3xl p-8 shadow-xl mb-8">
          <h1 className="text-4xl font-bold mb-3">
            Uber del Reciclaje
          </h1>
          <p className="text-lg opacity-90">
            Plataforma digital para conectar usuarios con recicladores y mejorar la gestión de residuos sólidos.
          </p>

          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="bg-white/10 rounded-2xl p-4">
              <h2 className="font-semibold text-xl">Usuarios</h2>
              <p className="text-sm mt-2">
                Solicitan recolección de residuos reciclables desde casa.
              </p>
            </div>

            <div className="bg-white/10 rounded-2xl p-4">
              <h2 className="font-semibold text-xl">Recicladores</h2>
              <p className="text-sm mt-2">
                Aceptan pedidos cercanos y generan ingresos.
              </p>
            </div>

            <div className="bg-white/10 rounded-2xl p-4">
              <h2 className="font-semibold text-xl">Impacto Ambiental</h2>
              <p className="text-sm mt-2">
                Reduce contaminación y promueve economía circular.
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-green-700 mb-4">
              Solicitar Recojo
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Nombre del usuario"
                className="w-full border rounded-xl p-3"
              />

              <input
                type="text"
                placeholder="Dirección"
                className="w-full border rounded-xl p-3"
              />

              <select className="w-full border rounded-xl p-3">
                <option>Seleccionar tipo de residuo</option>
                <option>Plástico</option>
                <option>Papel</option>
                <option>Cartón</option>
                <option>Vidrio</option>
                <option>Metales</option>
                <option>Electrónicos</option>
              </select>

              <textarea
                placeholder="Descripción del residuo"
                className="w-full border rounded-xl p-3 h-28"
              />

              <button className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-xl transition">
                Solicitar reciclador
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-green-700 mb-4">
              Recicladores Cercanos
            </h2>

            <div className="space-y-4">
              {recicladores.map((item, index) => (
                <div
                  key={index}
                  className="border rounded-2xl p-4 flex justify-between items-center"
                >
                  <div>
                    <h3 className="font-bold text-lg">{item.nombre}</h3>
                    <p className="text-gray-600">{item.material}</p>
                    <p className="text-sm text-gray-500">
                      Distancia: {item.distancia}
                    </p>
                  </div>

                  <div className="text-right">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        item.estado === "Disponible"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {item.estado}
                    </span>

                    <div>
                      <button className="mt-3 bg-green-700 text-white px-4 py-2 rounded-xl hover:bg-green-800 transition">
                        Contactar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-3xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-green-700 mb-6">
            Estadísticas del Proyecto
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {estadisticas.map((item, index) => (
              <div
                key={index}
                className="bg-green-50 border border-green-100 rounded-2xl p-6 text-center"
              >
                <h3 className="text-lg font-semibold text-gray-700">
                  {item.titulo}
                </h3>
                <p className="text-3xl font-bold text-green-700 mt-2">
                  {item.valor}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-white rounded-3xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-green-700 mb-4">
            Mapa de Cobertura
          </h2>

          <div className="h-72 rounded-3xl bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center text-center p-6">
            <div>
              <h3 className="text-2xl font-bold text-green-800">
                Próximamente integración con GPS y Google Maps
              </h3>
              <p className="text-gray-700 mt-3">
                Los usuarios podrán visualizar recicladores cercanos en tiempo real.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h2 className="text-xl font-bold text-green-700 mb-2">
              Beneficio Ambiental
            </h2>
            <p className="text-gray-600">
              Disminuye la acumulación de residuos sólidos en calles y parques.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h2 className="text-xl font-bold text-green-700 mb-2">
              Economía Circular
            </h2>
            <p className="text-gray-600">
              Incentiva el reaprovechamiento de materiales reciclables.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h2 className="text-xl font-bold text-green-700 mb-2">
              Inclusión Social
            </h2>
            <p className="text-gray-600">
              Genera oportunidades de trabajo para recicladores formales.
            </p>
          </div>
        </div>
              <footer className="mt-10 text-center text-gray-600 text-sm pb-6">
          © 2026 Uber del Reciclaje | Proyecto universitario de Ingeniería Ambiental
        </footer>
      </div>
    </div>
  );
}
