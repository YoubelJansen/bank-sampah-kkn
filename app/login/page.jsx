'use client'

import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

// Menggunakan Anon Key karena ini berjalan di browser publik
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError(null)
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

if (error) {
      console.error("Detail Error Login:", error.message)
      setError(error.message) // Memunculkan pesan error asli dari database
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">Masuk Akun</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
        <form className="space-y-6" onSubmit={handleLogin}>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          
        <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" required onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-900" />
            </div>

            <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input type="password" required onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-900" />
        </div>

          <button type="submit" className="w-full py-2 px-4 bg-green-600 text-white rounded-md hover:bg-green-700">
            Masuk
          </button>
        </form>
        
        <div className="mt-4 text-center">
            <Link href="/register" className="text-sm text-green-600 hover:underline">Belum punya akun? Daftar</Link>
        </div>
      </div>
    </div>
  )
}