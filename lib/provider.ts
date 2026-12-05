// lib/provider.ts
// Fungsi buat ngobrol ke provider nomor (5sim / sms-activate dll)
// Kita bikin generik, jadi ganti api_url & api_key nya aja nanti di Admin.

type ProviderConfig = {
  api_url: string
  api_key: string
}

export async function providerBuyNumber(
  provider: ProviderConfig,
  country: string,
  service: string
) {
  try {
    const res = await fetch(
      `${provider.api_url}/getNumber?country=${country}&service=${service}`,
      { headers: { Authorization: `Bearer ${provider.api_key}` } }
    )
    const data = await res.json()
    // Normalisasi: sukses harus ada id + phone
    // Kalau provider lu beda format, ubah di sini aja
    if (data.success === false || !data.phone) {
      return { success: false, message: data.message || 'NO_NUMBERS' }
    }
    return { success: true, id: String(data.id), phone: String(data.phone) }
  } catch (e: any) {
    return { success: false, message: e.message || 'PROVIDER_ERROR' }
  }
}

export async function providerGetOtp(provider: ProviderConfig, orderIdProvider: string) {
  try {
    const res = await fetch(
      `${provider.api_url}/getSms?id=${orderIdProvider}`,
      { headers: { Authorization: `Bearer ${provider.api_key}` } }
    )
    const data = await res.json()
    return { otp: data.otp || data.code || null }
  } catch {
    return { otp: null }
  }
}

export async function providerCancel(provider: ProviderConfig, orderIdProvider: string) {
  try {
    await fetch(
      `${provider.api_url}/cancel?id=${orderIdProvider}`,
      { headers: { Authorization: `Bearer ${provider.api_key}` } }
    )
  } catch {
    // Cancel gagal di provider gak usah bikin refund gagal, biarin aja
  }
}
