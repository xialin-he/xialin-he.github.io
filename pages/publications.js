import Layout from '../components/layouts/article'
import PublicationTabs from '../components/publication-tabs'

export default function Publications() {
  return (
    <Layout title="Publications">
      <div className="site-width publication-page">
        <PublicationTabs page />
      </div>
    </Layout>
  )
}
