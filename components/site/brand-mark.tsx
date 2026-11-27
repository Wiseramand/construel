import Image from 'next/image'

const logoSource = '/images/construtel-logo.png'

export function BrandMark() {
  return (
    <span className="brand-mark">
      <Image
        src={logoSource}
        alt="Símbolo gráfico da Construtel"
        width={42}
        height={38}
        unoptimized
      />
    </span>
  )
}
