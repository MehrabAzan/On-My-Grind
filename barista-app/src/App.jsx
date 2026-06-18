import './App.css'
import BaristaForm from './components/BaristaForm';

function CoffeeBagLogo() {
  return (
    <svg className="logo" viewBox="0 0 80 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 28c0-6 4-10 10-10h36c6 0 10 4 10 10v52c0 6-4 10-10 10H22c-6 0-10-4-10-10V28z" fill="#d4b896"/>
      <path d="M22 18c0-4 3-8 8-8h20c5 0 8 4 8 8v6H22v-6z" fill="#c4a882"/>
      <path d="M22 18h36v4c0 2-2 4-4 4H26c-2 0-4-2-4-4v-4z" fill="#b89870"/>
      <rect x="30" y="36" width="20" height="14" rx="2" fill="#c0392b"/>
      <ellipse cx="40" cy="58" rx="10" ry="12" fill="#5c3d2e"/>
      <path d="M36 54c2-4 8-4 8 0s-2 8-4 8-6-4-4-8z" fill="#8b6347"/>
    </svg>
  );
}

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <CoffeeBagLogo />
        <div className="header-text">
          <h1 className="title">On My Grind</h1>
          <p className="subtitle">So you think you can barista? Let&apos;s put that to the test...</p>
        </div>
      </header>
      <BaristaForm />
    </div>
  )
}

export default App
