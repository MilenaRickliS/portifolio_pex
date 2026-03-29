import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./style.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import balanca from "../../assets/balanca_sem_fundo.png";
import entrega from "../../assets/entrega.jpg";
import dia_teste from "../../assets/dia-teste2.jpg";
import page_inicio_balanca from "../../assets/page_inicio_balanca.png";
import balanca_gif from "../../assets/gif_balanca.gif";
import balanca_instituto from "../../assets/balanca-instituto.jpg";
import video_teste from "../../assets/test_balanca_prato.mp4";
import logo from "../../assets/logo2.png";
import {
  FaChartBar,
  FaWeight,
  FaFileAlt,
  FaDollarSign,
  FaLeaf,
  FaUsers
} from "react-icons/fa";

export default function Inicio() {
  return (
    <div>
      <Header />

      <main className="home">
        <section className="hero">
          <div className="hero-text">
            <h1>Controle de Refeições</h1>
            <p>
              Sistema desenvolvido para o Instituto Assistencial Dom Bosco
              com integração a uma balança ESP32, permitindo controle preciso
              de refeições, pesagem e geração de relatórios.
            </p>

            <div className="hero-buttons">
              <a href="https://plataforma-dom-bosco.vercel.app/" target="_blank">
                <FaExternalLinkAlt /> Acessar Sistema
              </a>

              <a href="https://github.com/MilenaRickliS/plataforma-dom-bosco" target="_blank" className="github">
                <FaGithub /> GitHub
              </a>
            </div>
          </div>

          <div className="hero-img">
            <img
              src={balanca}
              alt="Controle de Refeições"
            />
          </div>
        </section>


        <section className="sobre">
          <h2>Sobre o Projeto</h2>
          <p>
            O projeto foi desenvolvido para o <strong>Instituto Assistencial Dom Bosco
            de Guarapuava – PR,</strong> que atende jovens em situação de vulnerabilidade
            social, oferecendo atividades educacionais e alimentação diária. A <strong>solução</strong> criada tem como objetivo melhorar o controle de refeições,
            registrando automaticamente <strong>o número de pessoas atendidas e o peso
            total dos alimentos servidos,</strong> através de uma balança integrada com ESP32.
          </p>
           
           <br/>
            <a
            href="http://iadbguarapuava.com.br/"
            target="_blank"
            rel="noreferrer"
            className="link-entidade"
            >
                <img src={logo} alt="Instituto Dom Bosco" />
                <span>Conheça mais sobre a entidade</span>
            </a>
        </section>


        <section className="features">
          <h2>Funcionalidades</h2>

          <div className="grid">
            <div className="card">
                <FaChartBar size={28} />
                <h3>Controle de Refeições</h3>
                <p>Registro automático de pessoas e peso por prato.</p>
            </div>

            <div className="card">
                <FaWeight size={28} />
                <h3>Integração com ESP32</h3>
                <p>Captura de dados em tempo real da balança.</p>
            </div>

            <div className="card">
                <FaFileAlt size={28} />
                <h3>Relatórios</h3>
                <p>Geração de relatórios detalhados por refeição.</p>
            </div>

            <div className="card">
                <FaDollarSign size={28} />
                <h3>Controle de Custos</h3>
                <p>Cálculo de custo médio por refeição.</p>
            </div>

            <div className="card">
                <FaLeaf size={28} />
                <h3>Planejamento</h3>
                <p>Organização de cardápios nutricionais.</p>
            </div>

            <div className="card">
                <FaUsers size={28} />
                <h3>Gestão de Usuários</h3>
                <p>Controle de acesso ao sistema.</p>
            </div>
            </div>
        </section>

 
        <section className="galeria">
          <h2>Galeria do Projeto</h2>

          <div className="images">
            <img src={entrega}/>
            <img src={dia_teste} />
            <img src={page_inicio_balanca} />
            <img src={balanca_gif} />
            <img src={balanca_instituto} />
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