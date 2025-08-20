import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-10">
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6">
        <div className="flex items-center gap-6">
          <a href="https://vite.dev" target="_blank" rel="noreferrer">
            <img src={viteLogo} className="h-16 w-16" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank" rel="noreferrer">
            <img src={reactLogo} className="h-16 w-16" alt="React logo" />
          </a>
        </div>

        <h1 className="mt-6 text-3xl font-semibold">Vite + React</h1>

        <div className="mt-4">
          <button
            className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 hover:bg-white/15 active:scale-95 transition"
            onClick={() => setCount((c) => c + 1)}
          >
            count is {count}
          </button>
          <p className="mt-2 text-neutral-300">
            Edit <code className="text-neutral-100/80">src/App.jsx</code> and save to test HMR
          </p>
        </div>

        <p className="mt-6 text-sm text-neutral-400">
          Click on the Vite and React logos to learn more
        </p>
      </div>
    </div>
  )
}
function Layout({ children }) {
  return (
    <div>
      <header className="p-4 flex justify-between">
        <h1 className="text-xl font-bold text-[#DCFC04]">Oak Hill News</h1>
        <nav className="space-x-4">
          <Link to="/news">News</Link>
          <Link to="/culture">Culture</Link>
          <Link to="/sports">Sports</Link>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}

export default App
