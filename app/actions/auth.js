'use server'

import { createClient } from '@supabase/supabase-js'
import CryptoJS from 'crypto-js'
import { redirect } from 'next/navigation'

// Menggunakan Service Role Key untuk bypass RLS saat membuat user baru
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

export async function handleRegister(formData) {
  const email = formData.get('email')
  const password = formData.get('password')
  const nik = formData.get('nik')
  const kk = formData.get('kk')

  // 1. Enkripsi data sensitif
  const secretKey = process.env.ENCRYPTION_KEY
  const nikEncrypted = CryptoJS.AES.encrypt(nik, secretKey).toString()
  const kkEncrypted = CryptoJS.AES.encrypt(kk, secretKey).toString()

  // 2. Buat akun di sistem autentikasi
  const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
    email: email,
    password: password,
    email_confirm: true 
  })

  if (authError) throw new Error(authError.message)

  // 3. Simpan biodata ke tabel profiles
  const { error: profileError } = await supabaseAdmin.from('profiles').insert({
    id: authData.user.id,
    nama_lengkap: formData.get('nama_lengkap'),
    alamat: formData.get('alamat'),
    rt: formData.get('rt'),
    rw: formData.get('rw'),
    kecamatan: formData.get('kecamatan'),
    no_telp: formData.get('no_telp'),
    nik_encrypted: nikEncrypted,
    kk_encrypted: kkEncrypted
  })

  if (profileError) throw new Error(profileError.message)

  // 4. Arahkan ke halaman login jika sukses
  redirect('/login')
}