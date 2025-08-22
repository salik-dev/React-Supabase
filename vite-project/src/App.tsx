import { useState } from 'react'
import AuthForm from './components/auth'

function App() {
  const [isLogin, setLogin] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Main Content */}
        <main className="bg-white rounded-lg shadow-md p-6 mt-10">
          <h1 className="text-2xl md:text-4xl font-bold text-center md:text-left text-gray-800">
            React + Supabase App
          </h1>
          {!isLogin && <AuthForm setLogin={setLogin}/>}
        </main>
      </div>
    </div>
  )
}

export default App
