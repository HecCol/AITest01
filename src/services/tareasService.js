const tareasModel = require('../models/tareasModel')

exports.getAll = async () => {
    return await tareasModel.findAll()
}

exports.create = async (titulo, prioridad) => {
    return await tareasModel.create(titulo, prioridad)
}

exports.filtrarPorPrioridadIA = async (criterio) => {
    console.log('GROQ KEY:', process.env.GROQ_API_KEY)
    const tareas = await tareasModel.findAll()
    const API_KEY = process.env.GROQ_API_KEY

    const prompt = `
        Tengo esta lista de tareas en JSON:
        ${JSON.stringify(tareas)}

        El usuario quiere filtrar por: "${criterio}"
        
        Devuelve ÚNICAMENTE un JSON válido con este formato, sin texto adicional, sin bloques de código:
        {
            "tareasFiltradas": [...],
            "explicacion": "breve explicación del criterio aplicado"
        }
    `

    const respuesta = await fetch(
        'https://api.groq.com/openai/v1/chat/completions',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                messages: [{ role: 'user', content: prompt }],
                temperature: 0.3
            })
        }
    )

    const data = await respuesta.json()
    console.log('Respuesta Groq:', JSON.stringify(data))

    const texto = data.choices[0].message.content
    const limpio = texto.replace(/```json|```/g, '').trim()

    return JSON.parse(limpio)
}