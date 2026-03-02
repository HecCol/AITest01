let tareas = [
    { id: 1, titulo: "Estudiar backend", prioridad: "alta" },
    { id: 2, titulo: "Hacer API", prioridad: "media" }
]

exports.findAll = async () => {
    return tareas
}

exports.create = async (titulo, prioridad = "media") => {
    const nueva = {
        id: tareas.length + 1,
        titulo,
        prioridad
    }
    tareas.push(nueva)
    return nueva
}