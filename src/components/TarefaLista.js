function TarefaLista({ tarefas }) {
  return (
    <div>
        <ul className="list-group">
        {tarefas.map((t, index) => (
            <li key={index} className="list-group-item">
            {t}
            </li>
        ))}
        </ul>
    </div>
  )
}

export default TarefaLista
