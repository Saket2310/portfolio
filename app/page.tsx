import { PortfolioPage } from '@/components/portfolio'
import { cms } from '@/lib/cms'

export default async function Page() {
  const portfolio = await cms.getEntry('portfolio', 'main')
  if (!portfolio) return null
  return <PortfolioPage data={portfolio.data} />
}
