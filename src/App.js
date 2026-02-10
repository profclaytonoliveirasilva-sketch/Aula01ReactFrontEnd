import './App.css';
import Header from './components/Header';
import TarefaForm from './components/TarefaForm';
import TarefaLista from './components/TarefaLista';
import { useState } from 'react';

function App() {
  const [tarefas, setTarefas] = useState([])

  function addTarefa(tarefa) {
    setTarefas([...tarefas, tarefa])
  }

  return (
    <div className="container mt-4">
      <Header titulo="Gerenciador de Tarefas" />
      <TarefaForm onAdd={addTarefa} />
      <TarefaLista tarefas={tarefas} />
    </div>
  )
}

export default App;
