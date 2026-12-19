/* eslint-disable @next/next/no-img-element -- rendered inside the Payload admin */
export function AdminLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <img src="/images/logo-192.png" alt="" width={56} height={56} />
      <div style={{ lineHeight: 1.2 }}>
        <div style={{ fontSize: 22, fontWeight: 700 }}>Shree Pure Chem</div>
        <div style={{ fontSize: 13, opacity: 0.7 }}>Website admin</div>
      </div>
    </div>
  )
}
