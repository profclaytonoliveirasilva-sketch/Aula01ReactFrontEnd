import { useState } from 'react'

function TarefaForm({ onAdd }) {
  const [texto, setTexto] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!texto) return

    onAdd(texto)
    setTexto('')
  }

  return (
    <div>
        <form onSubmit={handleSubmit} className="mb-3">
        <div className="input-group">
            <input
            className="form-control "
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Digite uma tarefa" 
            />
            <button className="btn btn-success">
            Adicionar
            </button>
        </div>
        </form>
    </div>
  )
}

export default TarefaForm
