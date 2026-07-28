import Link from 'next/link';
import { handleRegister } from '../actions/auth';

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#0b6b56] flex items-center justify-center p-6 font-sans">
      <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-xl">
        <h1 className="text-3xl font-bold text-[#0b6b56] mb-2">Daftar Akun</h1>
        <p className="text-gray-500 mb-8">Buat akun untuk mulai menabung sampah</p>

        {/* Form tetap terhubung ke Server Action aslinya */}
        <form className="space-y-4" action={handleRegister}>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
            <input type="text" name="nama_lengkap" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0b6b56] text-gray-800 transition-all" placeholder="Sesuai KTP" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" name="email" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0b6b56] text-gray-800 transition-all" placeholder="email@warga.com" />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" name="password" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0b6b56] text-gray-800 transition-all" placeholder="Minimal 6 karakter" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">NIK</label>
              <input type="text" name="nik" maxLength="16" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0b6b56] text-gray-800 transition-all" placeholder="16 Digit" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">No. KK</label>
              <input type="text" name="kk" maxLength="16" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0b6b56] text-gray-800 transition-all" placeholder="16 Digit" />
            </div>
          </div>

          <button type="submit" className="w-full bg-[#0b6b56] text-white py-3.5 rounded-xl font-bold mt-6 hover:bg-[#095947] transition-all shadow-md">
            Daftar Sekarang
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/login" className="text-sm text-[#0b6b56] hover:underline font-bold">
            Sudah punya akun? Ke Halaman Login
          </Link>
        </div>
      </div>
    </main>
  );
}