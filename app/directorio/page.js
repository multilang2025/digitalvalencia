import { Breadcrumbs, AnswerBox } from '../components/ui'
import { PROVIDERS } from '../data/sample'
import DirectoryList from './DirectoryList'

export const metadata = {
  alternates: { canonical: '/directorio/' },
  title: 'Agencias de marketing digital en Valencia',
  description: 'Directorio de agencias de marketing digital, SEO, diseño web y publicidad en Valencia, con precios y servicios.',
}

export default function Directorio() {
  return (
    <main>
      <div className="container">
        <Breadcrumbs items={[['/', 'Inicio'], ['', 'Directorio']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Agencias de marketing digital en Valencia</h1>
          <AnswerBox updated="diciembre 2026">
            <p>
              Filtra agencias por servicio, barrio y presupuesto. Solo marcamos como “Verificado” a quien nos ha
              enseñado CIF, web propia y al menos un caso real. Las fichas propiedad de Digital Valencia llevan una
              etiqueta visible.
            </p>
          </AnswerBox>
          <DirectoryList providers={PROVIDERS} />
        </div>
      </div>
    </main>
  )
}
