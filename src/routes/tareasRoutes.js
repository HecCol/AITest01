const router = require('express').Router()
const controller = require('../controllers/tareasController')

// GET  /api/tareas         → Obtener todas las tareas
router.get('/', controller.obtenerTareas)

// POST /api/tareas         → Crear una nueva tarea manualmente
router.post('/', controller.crearTarea)

// POST /api/tareas/filtrar → Filtrar tareas por criterio usando IA
router.post('/filtrar', controller.filtrarPorIA)

module.exports = router