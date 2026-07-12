'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  
  // State untuk Form
  const [jenisSampah, setJenisSampah] = useState('Plastik')
  const [berat, setBerat] = useState('')
  const [fotoSampah, setFotoSampah] = useState<File | null>(null)
  const [fotoTimbangan, setFotoTimbangan] = useState<File | null>(null)
  
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // State untuk memunculkan Pop-up Custom
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  // Cek apakah user sudah login
  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.push('/login')
      } else {
        setUser(session.user)
      }
      setLoading(false)
    }
    checkUser()
  }, [router])

  // Fungsi untuk upload gambar ke Supabase Storage
  const uploadImage = async (file: File, folderName: string) => {
    const fileExt = file.name.split('.').pop()
    const fileName = `${user.id}-${Math.random()}.${fileExt}`
    const filePath = `${folderName}/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('bukti_sampah')
      .upload(filePath, file)

    if (uploadError) throw uploadError

    const { data } = supabase.storage.from('bukti_sampah').getPublicUrl(filePath)
    return data.publicUrl
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!fotoSampah || !fotoTimbangan || !berat) {
      alert('Harap lengkapi semua foto dan berat sampah!')
      return
    }

    setIsSubmitting(true)

    try {
      const urlFotoSampah = await uploadImage(fotoSampah, 'sampah')
      const urlFotoTimbangan = await uploadImage(fotoTimbangan, 'timbangan')

      const { error } = await supabase.from('setoran').insert({
        user_id: user.id,
        jenis_sampah: jenisSampah,
        berat: parseFloat(berat),
        foto_sampah: urlFotoSampah,
        foto_timbangan: urlFotoTimbangan
      })

      if (error) throw error

      // Memunculkan pop-up modal
      setShowSuccessModal(true)
      
      // Reset form
      setBerat('')
      setFotoSampah(null)
      setFotoTimbangan(null)
      setJenisSampah('Plastik')

    } catch (error: any) {
      console.error(error)
      alert('Terjadi kesalahan saat mengupload data.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) return <div className="text-center mt-20 text-gray-500">Memuat data...</div>
  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      
      {/* Header Profile */}
      <div className="bg-green-600 text-white p-6 shadow-md rounded-b-3xl max-w-md mx-auto">
        <h1 className="text-2xl font-bold">Halo, Warga! 👋</h1>
        <p className="text-green-100 mt-1">Mari setor sampahmu hari ini.</p>
      </div>

      <div className="max-w-md mx-auto mt-6 px-4">
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Form Setoran</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Sampah</label>
              <select 
                value={jenisSampah}
                onChange={(e) => setJenisSampah(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-900 focus:ring-green-500 focus:border-green-500"
              >
                <option value="Plastik">Plastik (Botol, Gelas)</option>
                <option value="Kardus">Kardus / Kertas</option>
                <option value="Logam">Logam / Kaleng</option>
                <option value="Kaca">Kaca</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">📸 Foto Tumpukan Sampah</label>
              <input 
                type="file" 
                accept="image/*" 
                capture="environment" 
                onChange={(e) => setFotoSampah(e.target.files?.[0] || null)}
                className="w-full border border-gray-300 rounded-lg p-2 text-sm text-gray-900 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">⚖️ Foto Angka Timbangan</label>
              <input 
                type="file" 
                accept="image/*" 
                capture="environment" 
                onChange={(e) => setFotoTimbangan(e.target.files?.[0] || null)}
                className="w-full border border-gray-300 rounded-lg p-2 text-sm text-gray-900 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Berat Sesuai Timbangan (Kg)</label>
              <div className="relative">
                <input 
                  type="number" 
                  step="0.1" 
                  placeholder="Misal: 2.5"
                  value={berat}
                  onChange={(e) => setBerat(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-900 focus:ring-green-500 focus:border-green-500"
                />
                <span className="absolute right-4 top-2.5 text-gray-500">Kg</span>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`w-full py-3 px-4 rounded-xl text-white font-bold transition-all ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 shadow-lg hover:shadow-xl'}`}
            >
              {isSubmitting ? 'Mengunggah Data...' : '🚀 Kirim Setoran'}
            </button>
          </form>
        </div>
        
        <button 
          onClick={async () => { await supabase.auth.signOut(); router.push('/login'); }}
          className="mt-6 w-full text-center text-sm font-bold text-red-500 hover:underline"
        >
          Keluar dari Akun
        </button>
      </div>

      {/* MODAL POP-UP */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center transform transition-all">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
              <span className="text-3xl">🎉</span>
            </div>
            
            <h3 className="text-xl font-extrabold text-gray-900 mb-2">Setoran Berhasil!</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Terima kasih sudah datang ke bank sampah kami, silakan datang kembali lain hari.
            </p>
            
            <button
              onClick={() => setShowSuccessModal(false)}
              className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-xl hover:bg-green-700 transition-colors shadow-md"
            >
              Tutup & Kembali
            </button>
          </div>
        </div>
      )}

    </div>
  )
}