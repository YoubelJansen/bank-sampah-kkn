import Link from 'next/link';
import { handleRegister } from '../actions/auth';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">Daftar Bank Sampah</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          
          {/* Form terhubung ke Server Action */}
          <form className="space-y-4" action={handleRegister}>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
              <input type="text" name="nama_lengkap" required className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-900" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" name="email" required className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-900" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input type="password" name="password" required className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-900" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">NIK</label>
                <input type="text" name="nik" maxLength="16" required className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-900" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">No. KK</label>
                <input type="text" name="kk" maxLength="16" required className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-900" />
              </div>
            </div>

            {/* Input lain disederhanakan untuk contoh, Anda bisa menambahkan alamat, rt, rw di sini dengan format name="namakolom" */}

            <button type="submit" className="w-full py-2 px-4 bg-green-600 text-white rounded-md hover:bg-green-700">
              Daftar Sekarang
            </button>
          </form>

          <div className="mt-4 text-center">
            <Link href="/login" className="text-sm text-green-600 hover:underline">Ke Halaman Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}