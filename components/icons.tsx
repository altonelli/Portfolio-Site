import type { SVGProps } from 'react'

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function EtsyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 54 28" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <text
        x="0"
        y="21"
        textLength={53}
        lengthAdjust="spacingAndGlyphs"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight={700}
        fontSize={24}
        fill="currentColor"
      >
        Etsy
      </text>
    </svg>
  )
}
