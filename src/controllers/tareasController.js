const tareasService = require('../services/tareasService')

exports.obtenerTareas = async (req, res) => {
    const tareas = await tareasService.getAll()
    res.json(tareas)
}

exports.crearTarea = async (req, res) => {
    const { titulo, prioridad } = req.body

    if (!titulo) {
        return res.status(400).json({ error: 'El campo "titulo" es requerido' })
    }

    const prioridadesValidas = ['alta', 'media', 'baja']
    if (prioridad && !prioridadesValidas.includes(prioridad)) {
        return res.status(400).json({ error: 'Prioridad debe ser: alta, media o baja' })
    }

    const nueva = await tareasService.create(titulo, prioridad)
    res.status(201).json(nueva)
}

exports.filtrarPorIA = async (req, res) => {
    console.log('Body recibido:', req.body)
    const { criterio } = req.body

    if (!criterio) {
        return res.status(400).json({ error: 'El campo "criterio" es requerido. Ej: "tareas urgentes"' })
    }

    try {
        const resultado = await tareasService.filtrarPorPrioridadIA(criterio)
        res.json(resultado)
    } catch (error) {
        res.status(500).json({ error: 'Error al procesar con IA', detalle: error.message })
    }
}