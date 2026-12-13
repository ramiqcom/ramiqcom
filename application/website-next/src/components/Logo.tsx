/** The ramiqcom mark and wordmark, inline so they follow the theme's colours. */
export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <span className='logo'>
      <svg viewBox='0 0 64 64' width={size} height={size} aria-hidden='true'>
        <defs>
          <clipPath id='logo-scene'>
            <circle cx='30' cy='34' r='26' />
          </clipPath>
        </defs>
        <g clipPath='url(#logo-scene)'>
          <rect width='64' height='64' className='logo-haze' />
          <circle cx='17' cy='32' r='10' className='logo-canopy' />
          <circle cx='31' cy='25' r='12' className='logo-canopy' />
          <circle cx='45' cy='32' r='10' className='logo-canopy' />
          <rect x='0' y='32' width='64' height='32' className='logo-canopy' />
          <path d='M0 44 Q7.5 40 15 44 T30 44 T45 44 T60 44 T75 44 V64 H0 Z' className='logo-flood' />
          <path
            d='M0 52 Q7.5 48 15 52 T30 52 T45 52 T60 52 T75 52'
            fill='none'
            strokeWidth='2.5'
            strokeLinecap='round'
            className='logo-ripple'
          />
        </g>
        <rect x='50' y='2' width='5' height='5' rx='1' className='logo-pixel' />
        <rect x='57' y='2' width='5' height='5' rx='1' className='logo-pixel' />
        <rect x='57' y='9' width='5' height='5' rx='1' className='logo-pixel' />
      </svg>
      <span className='logo-word'>
        ramiq<span>com</span>
      </span>
    </span>
  );
}
