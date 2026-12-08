import api from './api'

export async function getTasks() {
    const response = await api.get('/api/tasks')
    return response.data
}

export async function createTask(title) {
    const response = await api.post('/api/tasks', { title })
    return response.data
}

export async function updateTask(id, updates) {
    const response = await api.put(`/api/tasks/${id}`, updates)
    return response.data
}

export async function deleteTask(id) {
    await api.delete(`/api/tasks/${id}`)
}
