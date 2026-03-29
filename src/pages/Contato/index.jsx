import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./style.css";
import { FaGithub } from "react-icons/fa";

export default function Contato() {
  const devs = [
    {
      nome: "Bruno Thomé",
      funcao: "Desenvolvedor",
      foto: "https://avatars.githubusercontent.com/u/124011928?v=4",
      github: "https://github.com/BrunoFhome",
    },
    {
      nome: "Milena Rickli Silvério Kriger",
      funcao: "Desenvolvedor",
      foto: "https://avatars.githubusercontent.com/u/141282223?s=400&u=878fd134ef0a5ab1bd0a79c307d82f5cd9b161a8&v=4",
      github: "https://github.com/MilenaRickliS",
    },
    {
      nome: "Paulo César Matsuda Almeida",
      funcao: "Desenvolvedor",
      foto: "https://avatars.githubusercontent.com/u/183543057?v=4",
      github: "https://github.com/PauloCMatsudaA",
    },
  ];

  return (
    <div>
      <Header />

      <main className="contato-container">
        <h1>Equipe de Desenvolvimento</h1>

        <div className="cards-contato">
          {devs.map((dev, index) => (
            <div className="card-contato" key={index}>
              <img src={dev.foto} alt={dev.nome} />
              <h2>{dev.nome}</h2>
              <p>{dev.funcao}</p>

              <a href={dev.github} target="_blank" rel="noreferrer">
                <FaGithub /> GitHub
              </a>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}