import RootShell from '../components/RootShell'
import { metadataEs } from '../data/siteMetadata'

export const metadata = metadataEs

export default function RootLayout({ children }) {
  return <RootShell lang="es">{children}</RootShell>
}
