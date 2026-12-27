import '../styles/Home.css';

function Home() {
  return (
    <div className='home-container'>
      <h1>Velkommen til min portolio WebApp</h1>
      <p>Dette er en app, der indeholder links til Gustav Færmann Lassens github, spil og andre projekter.</p>

      <a
        href="https://github.com/GustavFL2000"
        className="link-display-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="link-display">
          <p>GitHub</p>
          <p>Klik her!</p>
        </div>
      </a>
      

    </div>
  );
}

export default Home;