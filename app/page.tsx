import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-green-50 flex flex-col justify-center items-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden p-8 text-center">
        
        {/* Ikon / Logo Sederhana */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
          <span className="text-4xl">♻️</span>
        </div>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
          Bank Sampah Digital
        </h1>
        <p className="text-gray-500 mb-8">
          Ubah sampahmu menjadi pundi-pundi rupiah. Mari jaga lingkungan sambil menabung!
        </p>

        <div className="space-y-4">
          <Link 
            href="/login" 
            className="block w-full py-3 px-4 border border-transparent rounded-lg shadow-sm text-md font-bold text-white bg-green-600 hover:bg-green-700 transition duration-200"
          >
            Masuk Akun
          </Link>
          
          <Link 
            href="/register" 
            className="block w-full py-3 px-4 border-2 border-green-600 rounded-lg shadow-sm text-md font-bold text-green-600 bg-white hover:bg-green-50 transition duration-200"
          >
            Daftar Sekarang
          </Link>
        </div>
        
      </div>
      
      <p className="mt-8 text-sm text-gray-400">
        Program Kerja Mahasiswa IF © 2026
      </p>
    </div>
  );
}