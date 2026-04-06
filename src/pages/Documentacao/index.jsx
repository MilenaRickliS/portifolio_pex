import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./style.css";
import { FaGithub, FaFileAlt, FaVideo, FaFilePowerpoint } from "react-icons/fa";
import entrega from "../../assets/entrega.jpg";
import dia_teste from "../../assets/dia-teste2.jpg";
import page_inicio_balanca from "../../assets/page_inicio_balanca.png";
import balanca_gif from "../../assets/gif_balanca.gif";
import balanca_instituto from "../../assets/balanca-instituto.jpg";
import video_teste from "../../assets/test_balanca_prato.mp4";

export default function Documentacao() {
  return (
    <div>
      <Header />

      <main className="doc">

        <h1>Documentação do Projeto</h1>

        <section className="doc-section">
          <h2>Repositório Principal</h2>
          <a href="https://github.com/MilenaRickliS/plataforma-dom-bosco" target="_blank" className="doc-link">
            <FaGithub /> Acessar GitHub do Projeto
          </a>
        </section>

    
        <section className="doc-section">
          <h2>Documentação Completa</h2>

          <div className="doc-grid">
            <a href="https://drive.google.com/file/d/1OFkU-LkrJBe-8yBIQsWhnIQXoUkRpyax/view?usp=sharing" className="doc-card">
              <FaFileAlt />
              <p>Requisitos</p>
            </a>

            <a href="https://drive.google.com/file/d/1FDVTNqnEtcUv17-4GzPvUbf32ZJJpTiA/view?usp=sharing" className="doc-card">
              <FaFileAlt />
              <p>Arquitetura e Design</p>
            </a>

            <a href="https://drive.google.com/file/d/1fzbH8UdKLSKF9afYHVTmuayiJndxZkp9/view?usp=sharing" className="doc-card">
              <FaFileAlt />
              <p>Manual do Usuário</p>
            </a>

            <a href="https://drive.google.com/file/d/1ooC35xyljfXct6Wc2GyE1M02XIvp_Wxf/view?usp=sharing" className="doc-card">
              <FaFileAlt />
              <p>Manual Técnico</p>
            </a>

            <a href="https://drive.google.com/file/d/16L3YIaUOtU9eyRCFbOne5rl7hw3ZiDXD/view?usp=sharing" className="doc-card">
              <FaFileAlt />
              <p>Guia Rápido de Uso</p>
            </a>
          </div>
        </section>

  
        <section className="doc-section">
          <h2>Vídeos de Demonstração</h2>

          <div className="doc-grid">
            <a href="https://drive.google.com/file/d/1Wp7KL11ZcYGgPDB_tuJywtMAJQ5RDu4L/view?usp=sharing" className="doc-card">
              <FaVideo />
              <p>Sprint 1</p>
            </a>

            <a href="https://drive.google.com/file/d/12hrvs0UOb5ON4A_ZZ6FdkRbX0W500sbq/view?usp=sharing" className="doc-card">
              <FaVideo />
              <p>Sprint 2</p>
            </a>

            <a href="https://drive.google.com/file/d/1JyKPuN7j2xrRN49YRfo3Rk52DglTZVpB/view?usp=sharing" className="doc-card">
              <FaVideo />
              <p>Sprint 2 - Controle de Refeições</p>
            </a>

            <a href="https://drive.google.com/file/d/1x27xtMM0RNMAYUblTgoG9s8GXzBHgA3b/view?usp=sharing" className="doc-card">
              <FaVideo />
              <p>Sprint 3</p>
            </a>

            <a href="https://drive.google.com/file/d/1PRe6b0UYNfjcpl8MpC6R3PmthxRsqWx3/view?usp=sharing" className="doc-card destaque">
              <FaVideo />
              <p>Vídeo Final</p>
            </a>
          </div>
        </section>

    
        <section className="doc-section">
          <h2>Relatórios de Sprint</h2>

          <div className="doc-grid">
            <a href="https://drive.google.com/file/d/19WH_0MD1upzH-MooUEInulRx5wNfjYbu/view?usp=sharing" className="doc-card">
              <FaFileAlt />
              <p>Sprint 1</p>
            </a>

            <a href="https://drive.google.com/file/d/1StRUEUUwmNundhqyx37mqkSX4oOuDxBp/view?usp=sharing" className="doc-card">
              <FaFileAlt />
              <p>Sprint 2</p>
            </a>

            <a href="https://drive.google.com/file/d/1UqpiDUPrRkxNM_z5I1Upm5MFBaAecU4j/view?usp=sharing" className="doc-card">
              <FaFileAlt />
              <p>Sprint 3</p>
            </a>
          </div>
        </section>

       
        <section className="doc-section">
          <h2>Apresentação Final</h2>

          <a 
            href="https://drive.google.com/file/d/19ZHGJoWESO23jLXEVczpv3WQe_NKBN6d/view?usp=sharing"
            className="doc-link"
            download
          >
            <FaFilePowerpoint /> Baixar Slides da Apresentação
          </a>
        </section>

      
        <section className="doc-section">
          <h2>Registro do Projeto</h2>

          <div className="doc-images">
            <img src={entrega}/>
            <img src={dia_teste} />
            <img src={page_inicio_balanca} />
            <img src={balanca_instituto} />
            <img src={balanca_gif} />
           
            <video
                src={video_teste}
                controls
                className="doc-video"
                />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}