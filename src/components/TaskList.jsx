import { useState, useEffect } from 'react'

// function TaskList() {
//     const [items, setItems] = useState(['Design Login Page', 'Design Logo', 'Test App', 'Push Codes'])
//     const [input, setInput] = useState('')
function TaskList() {
    const [items, setItems] = useState(() => {
        const saved = localStorage.getItem('tasks')
        return saved ? JSON.parse(saved) : ['Design Login Page', 'Design Logo', 'Test App', 'Push Codes']
    })
    const [input, setInput] = useState('')

    // runs every time items changes — updates the page title
    useEffect(() => {
        document.title = `Tasks (${items.length})`
    }, [items])

    // runs every time items changes — saves to localStorage
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(items))
    }, [items])

    function addItem() {
        if (input.trim() === '') return
        setItems([...items, input])
        setInput('')
    }
    function removeItem(index) {
        setItems(items.filter((_, i) => i !== index))
    }


    return (
        <div className="list-container">
            <h1 className="list-title">Task List: {items.length}</h1>

            <div className="list-input">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addItem()}
                    placeholder="Add a task..."
                />
                <button onClick={addItem}>Add</button>
            </div>

            <ul className="list-items">
                {items.map((item, index) => (
                    <li key={index} className="list-item">{item}
                        <button onClick={() => removeItem(index)}>✕</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default TaskList