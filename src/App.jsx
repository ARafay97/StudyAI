import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Planner from './pages/Planner'
import FirebaseTest from "./pages/FirebaseTest.jsx";






export default function App() {
  return (
    <BrowserRouter>
      <header className="w-full bg-gray-900 text-white p-4 flex justify-between items-center">
        {/* Logo / Title */}
        <Link to="/" className="font-semibold text-lg">StudyAI</Link>

        {/* Navigation Links */}
        <nav className="flex gap-6">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/planner" className="hover:underline">Planner</Link>
        </nav>
      </header>

      <main className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/test" element={<FirebaseTest />} />
          
        </Routes>
      </main>
    </BrowserRouter>
  )
}















/*import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Planner from './pages/Planner'

export default function App() {
  return (
    <BrowserRouter>
      <header className="w-full p-4 border-b flex gap-4">
        <Link to="/" className="font-semibold">StudyAI</Link>
        <nav className="flex gap-3 w-full">
          <Link to="/">Home</Link>
          <Link to="/planner">Planner</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/planner" element={<Planner />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
*/