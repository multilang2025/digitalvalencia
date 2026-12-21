import ServicePage, { serviceMetadata } from '../../../components/ServicePage'

export const metadata = serviceMetadata('odoo-valencia')

export default function Page() {
  return <ServicePage slug="odoo-valencia" />
}
