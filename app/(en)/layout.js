import RootShell from '../components/RootShell'
import { metadataEn } from '../data/siteMetadata'

export const metadata = metadataEn

export default function RootLayout({ children }) {
  return <RootShell lang="en">{children}</RootShell>
}
