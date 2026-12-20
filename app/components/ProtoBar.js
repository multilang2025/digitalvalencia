'use client'
import useLang from './useLang'

const T = {
  es: 'Prototipo de diseño: los datos, precios y fichas que ves son de ejemplo y aún no están verificados.',
  en: 'Design prototype: the data, prices and listings you see are examples and not yet verified.',
}

export default function ProtoBar() {
  const lang = useLang()
  return (
    <div className="proto-bar" role="note">
      {T[lang]}
    </div>
  )
}
