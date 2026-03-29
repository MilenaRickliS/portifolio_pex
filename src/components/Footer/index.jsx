import "./style.css";

export default function Footer() {

  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Todos os direitos reservados</p>
    </footer>
  );
}