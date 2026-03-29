import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./style.css";
import { FaGithub, FaFileAlt, FaVideo, FaFilePowerpoint } from "react-icons/fa";

export default function Documentacao() {
  return (
    <div>
      <Header />

      <main className="doc">

        <h1>Documentação do Projeto</h1>

        <section className="doc-section">
          <h2>Repositório Principal</h2>
          <a href="#" target="_blank" className="doc-link">
            <FaGithub /> Acessar GitHub do Projeto
          </a>
        </section>

    
        <section className="doc-section">
          <h2>Documentação Completa</h2>

          <div className="doc-grid">
            <a href="#" className="doc-card">
              <FaFileAlt />
              <p>Requisitos</p>
            </a>

            <a href="#" className="doc-card">
              <FaFileAlt />
              <p>Arquitetura e Design</p>
            </a>

            <a href="#" className="doc-card">
              <FaFileAlt />
              <p>Manual do Usuário</p>
            </a>

            <a href="#" className="doc-card">
              <FaFileAlt />
              <p>Manual Técnico</p>
            </a>
          </div>
        </section>

  
        <section className="doc-section">
          <h2>Vídeos de Demonstração</h2>

          <div className="doc-grid">
            <a href="#" className="doc-card">
              <FaVideo />
              <p>Sprint 1</p>
            </a>

            <a href="#" className="doc-card">
              <FaVideo />
              <p>Sprint 2</p>
            </a>

            <a href="#" className="doc-card">
              <FaVideo />
              <p>Sprint 3</p>
            </a>

            <a href="#" className="doc-card destaque">
              <FaVideo />
              <p>Vídeo Final</p>
            </a>
          </div>
        </section>

    
        <section className="doc-section">
          <h2>Relatórios de Sprint</h2>

          <div className="doc-grid">
            <a href="#" className="doc-card">
              <FaFileAlt />
              <p>Sprint 1</p>
            </a>

            <a href="#" className="doc-card">
              <FaFileAlt />
              <p>Sprint 2</p>
            </a>

            <a href="#" className="doc-card">
              <FaFileAlt />
              <p>Sprint 3</p>
            </a>
          </div>
        </section>

       
        <section className="doc-section">
          <h2>Apresentação Final</h2>

          <a href="#" className="doc-link">
            <FaFilePowerpoint /> Baixar Slides da Apresentação
          </a>
        </section>

      
        <section className="doc-section">
          <h2>Registro do Projeto</h2>

          <div className="doc-images">
            <img src="https://picsum.photos/300/200?1" />
            <img src="https://picsum.photos/300/200?2" />
            <img src="https://picsum.photos/300/200?3" />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}