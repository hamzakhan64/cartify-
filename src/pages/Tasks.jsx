import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import * as taskService from '../services/taskService'

function Tasks() {
    const [tasks, setTasks] = useState([])
    const [title, setTitle] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        taskService.getTasks()
            .then(setTasks)
            .catch(() => setError('Could not load tasks.'))
            .finally(() => setLoading(false))
    }, [])

    async function addTask(event) {
        event.preventDefault()
        if (!title.trim()) return
        try {
            const task = await taskService.createTask(title)
            setTasks(current => [task, ...current])
            setTitle('')
        } catch (err) {
            setError(err.response?.data?.message || 'Could not add task.')
        }
    }

    async function toggleTask(task) {
        try {
            const updated = await taskService.updateTask(task._id, { completed: !task.completed })
            setTasks(current => current.map(item => item._id === task._id ? updated : item))
        } catch (err) {
            setError(err.response?.data?.message || 'Could not update task.')
        }
    }

    async function removeTask(id) {
        try {
            await taskService.deleteTask(id)
            setTasks(current => current.filter(item => item._id !== id))
        } catch (err) {
            setError(err.response?.data?.message || 'Could not delete task.')
        }
    }

    const completed = tasks.filter(task => task.completed).length

    return (
        <div className="min-h-screen flex flex-col bg-[#fafafa] font-sans">
            <Navbar />
            <main className="flex-1 w-full max-w-[760px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Personal</p>
                <h1 className="mb-2 text-2xl sm:text-3xl font-black text-gray-950">Task manager</h1>
                <p className="mb-8 text-sm text-gray-500">{completed} of {tasks.length} completed</p>

                <form onSubmit={addTask} className="mb-5 flex gap-2 rounded-2xl border border-gray-100 bg-white p-2 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
                    <input
                        value={title}
                        onChange={event => setTitle(event.target.value)}
                        placeholder="Add a task..."
                        className="min-w-0 flex-1 px-3 text-sm outline-none"
                    />
                    <button type="submit" className="rounded-xl bg-black px-5 py-3 text-sm font-bold text-white hover:bg-gray-800">Add</button>
                </form>

                {error && <div className="mb-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}
                {loading && <div className="h-24 animate-pulse rounded-2xl bg-gray-100" />}

                <div className="space-y-3">
                    {!loading && tasks.map(task => (
                        <div key={task._id} className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4">
                            <button
                                type="button"
                                onClick={() => toggleTask(task)}
                                aria-label={task.completed ? 'Mark task incomplete' : 'Mark task complete'}
                                className={`h-6 w-6 shrink-0 rounded-full border-2 text-xs font-black ${task.completed ? 'border-green-500 bg-green-500 text-white' : 'border-gray-300 bg-white text-transparent'}`}
                            >
                                ✓
                            </button>
                            <p className={`min-w-0 flex-1 text-sm font-medium ${task.completed ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{task.title}</p>
                            <button type="button" onClick={() => removeTask(task._id)} className="rounded-lg px-2 py-1 text-xs font-bold text-red-500 hover:bg-red-50">Delete</button>
                        </div>
                    ))}
                    {!loading && tasks.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-gray-200 py-12 text-center text-sm text-gray-400">No tasks yet.</div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Tasks
