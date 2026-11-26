import { useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import CadastroLivros from './Components/CadastroLivros'
import CadastroAlunos from './Components/CadastroAlunos'
import CadastroEmprestimos from './Components/CadastroEmprestimos'

export default function App() {
  
  return (
    <BrowserRouter>
      <nav>
        <ul>
          <li><Link to="/">Início</Link></li>
          <li><Link to="/alunos">Cadastro de Alunos</Link></li>
          <li><Link to="/livros">Cadastro de Livros</Link></li>
          <li><Link to="/emprestimos">Cadastro de Empréstimos</Link></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<p>Escolha um cadastro no menu.</p>} />
        <Route path="/alunos" element={<CadastroAlunos />} />
        <Route path="/livros" element={<CadastroLivros />} />
        <Route path="/emprestimos" element={<CadastroEmprestimos />} />
      </Routes>
    </BrowserRouter>
  )
}