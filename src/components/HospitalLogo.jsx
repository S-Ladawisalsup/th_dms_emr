// Mock hospital logo: a white medical cross in a circle plus the hospital name.
function HospitalLogo() {
  return (
    <div className="logo">
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="17" fill="#ffffff" />
        <path d="M14 8h8v6h6v8h-6v6h-8v-6H8v-8h6z" fill="#1565c0" />
      </svg>
      <div className="logo-text">
        <span className="logo-th">โรงพยาบาลตัวอย่าง</span>
        <span className="logo-en">Sample Hospital</span>
      </div>
    </div>
  )
}

export default HospitalLogo
