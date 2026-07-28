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

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0c6b57] flex flex-col items-center justify-center text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4"></div>
        <p className="font-bold text-sm">Memuat data warga...</p>
      </div>
    );
  }
  
  if (!user) return null

  return (
    <main className="min-h-screen bg-gray-50 pb-20 font-sans">
      
      {/* Header Profile ala Fintech */}
      <div className="bg-[#0c6b57] text-white pt-10 pb-24 px-6 rounded-b-[2rem] relative shadow-md">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl font-bold tracking-wide">Halo, Warga! 👋</h1>
          <p className="text-sm font-medium opacity-90 mt-1">Mari setor sampahmu hari ini dan kumpulkan poinnya.</p>
        </div>
        
        {/* Dekorasi Background */}
        <div className="absolute bottom-6 left-0 w-full px-6 flex items-end gap-2 opacity-20 h-16 pointer-events-none">
          <div className="w-1/6 bg-white h-[40%] rounded-t-sm"></div>
          <div className="w-1/6 bg-white h-[70%] rounded-t-sm"></div>
          <div className="w-1/6 bg-white h-[50%] rounded-t-sm"></div>
          <div className="w-1/6 bg-white h-[90%] rounded-t-sm"></div>
          <div className="w-1/6 bg-white h-[60%] rounded-t-sm"></div>
          <div className="w-1/6 bg-white h-[100%] rounded-t-sm"></div>
        </div>
      </div>

      {/* Form Setoran (Melayang di atas Header) */}
      <div className="px-6 -mt-14 relative z-10 max-w-md mx-auto">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
            <div className="bg-emerald-100 w-10 h-10 rounded-xl flex items-center justify-center text-emerald-600">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6"><path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" /></svg>
            </div>
            <h2 className="text-lg font-bold text-gray-800">Form Setoran</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Jenis Sampah</label>
              <select 
                value={jenisSampah}
                onChange={(e) => setJenisSampah(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0c6b57] text-sm font-medium text-gray-800 bg-white"
              >
                <option value="Plastik">Plastik (Botol, Gelas)</option>
                <option value="Kardus">Kardus / Kertas</option>
                <option value="Logam">Logam / Kaleng</option>
                <option value="Kaca">Kaca</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">📸 Foto Tumpukan Sampah</label>
              <input 
                type="file" 
                accept="image/*" 
                capture="environment" 
                onChange={(e) => setFotoSampah(e.target.files?.[0] || null)}
                className="w-full border border-gray-200 rounded-xl p-2 text-sm text-gray-800 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#0c6b57]/10 file:text-[#0c6b57] hover:file:bg-[#0c6b57]/20 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">⚖️ Foto Angka Timbangan</label>
              <input 
                type="file" 
                accept="image/*" 
                capture="environment" 
                onChange={(e) => setFotoTimbangan(e.target.files?.[0] || null)}
                className="w-full border border-gray-200 rounded-xl p-2 text-sm text-gray-800 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#0c6b57]/10 file:text-[#0c6b57] hover:file:bg-[#0c6b57]/20 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Berat Sesuai Timbangan (Kg)</label>
              <div className="relative flex items-center">
                <input 
                  type="number" 
                  step="0.1" 
                  placeholder="Misal: 2.5"
                  value={berat}
                  onChange={(e) => setBerat(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0c6b57] text-sm font-medium text-gray-800"
                />
                <span className="absolute right-4 font-bold text-gray-400">Kg</span>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-[#0c6b57] text-white py-3.5 rounded-xl font-bold mt-4 hover:bg-[#095947] transition-all disabled:opacity-70 flex justify-center items-center shadow-md"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                '🚀 Kirim Setoran'
              )}
            </button>
          </form>
        </div>
        
        <button 
          onClick={async () => { await supabase.auth.signOut(); router.push('/login'); }}
          className="mt-8 w-full text-center text-sm font-bold text-red-500 hover:text-red-600 transition-colors"
        >
          Keluar dari Akun
        </button>
      </div>

      {/* MODAL POP-UP (Background Blur & Redirect) */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 text-center animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
              <span className="text-3xl">🎉</span>
            </div>
            
            <h3 className="text-xl font-extrabold text-gray-900 mb-2">Setoran Berhasil!</h3>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Terima kasih sudah datang ke bank sampah kami. Poin Anda akan segera masuk setelah divalidasi admin.
            </p>
            
            <button
              onClick={() => {
                // SILAKAN GANTI URL DI BAWAH INI DENGAN LINK VERCEL DASHBOARD USER 2 ANDA
                window.location.href = 'https://bank-sampah-user.vercel.app/'
              }}
              className="w-full bg-[#0c6b57] text-white font-bold py-3 px-4 rounded-xl hover:bg-[#095947] transition-colors shadow-md"
            >
              Lihat Poin Saya
            </button>
          </div>
        </div>
      )}

    </main>
  )
}