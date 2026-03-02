const router = require('express').Router()

router.use('/tareas', require('./tareasRoutes'))

module.exports = router