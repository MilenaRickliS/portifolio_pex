import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./style.css";
import tecnologias_esquema from "../../assets/Tecnologia PEX.png";
import reactLogo from "../../assets/React_Logo_SVG.svg.png";
import nodeLogo from "../../assets/node_logo.png";
import FirebaseLogo from "../../assets/firebase.png";
import arduinoIDE from "../../assets/arduino_ide.png";
import esp32 from "../../assets/esp32.png";
import displayLCD from "../../assets/display-lcd.png";
import pushbutton from "../../assets/button (1).png";
import hx711 from "../../assets/HX711.png";
import diagrama from "../../assets/diagrama_casos_de_uso.png";

export default function Arquitetura() {
    const tecnologias = [
        { nome: "React", img: reactLogo },
        { nome: "Node.js", img: nodeLogo },
        { nome: "Firebase", img: FirebaseLogo },
        { nome: "Arduino IDE", img: arduinoIDE },
        { nome: "ESP32", img: esp32 },
        { nome: "Display LCD 16x2", img: displayLCD },
        { nome: "Push Button", img: pushbutton },
        { nome: "HX711", img: hx711 },
    ];

  return (
    <div>
      <Header />

      <main className="arquitetura">

        <h1>Arquitetura do Sistema</h1>

        <section className="arq-section">
          <h2>Visão Geral</h2>
          <p>
            O sistema foi desenvolvido para integrar hardware e software,
            permitindo o controle automatizado de refeições através de uma
            balança conectada ao ESP32, com envio de dados para uma aplicação web.
          </p>
        </section>

        <section className="arq-section">
          <h2>Tecnologias Utilizadas</h2>

          <div className="arq-grid">
            {tecnologias.map((tec, index) => (
                <div className="arq-card" key={index}>
                <img src={tec.img} alt={tec.nome} />
                <span>{tec.nome}</span>
                </div>
            ))}
            </div>
         <div className="arq-img-container">
            <img src={tecnologias_esquema} className="arq-img" />
        </div>
        </section>

        <section className="arq-section">
          <h2>Fluxo da Arquitetura</h2>

          <div className="arq-fluxo">
            <div className="arq-box">Balança</div>
            <span>→</span>
            <div className="arq-box">ESP32</div>
            <span>→</span>
            <div className="arq-box">API</div>
            <span>→</span>
            <div className="arq-box">Sistema Web</div>
            <span>→</span>
            <div className="arq-box">Usuário</div>
          </div>
        </section>

        <section className="arq-section">
          <h2>Funcionamento</h2>
          <ul>
            <li>O prato é colocado na balança</li>
            <li>O ESP32 captura o peso</li>
            <li>Os dados são enviados para a API</li>
            <li>O sistema registra a refeição</li>
            <li>Relatórios são gerados automaticamente</li>
          </ul>
        </section>

        <section className="arq-section">
          <h2>Diagrama do Sistema</h2>

          <img
            src={diagrama}
            alt="Diagrama"
            className="arq-diagrama"
          />
        </section>

      </main>

      <Footer />
    </div>
  );
}