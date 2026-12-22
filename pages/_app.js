import Layout from '../components/layouts/main'
import '../styles/ink.css'
import { AnimatePresence } from 'framer-motion'
import Chakra from '../components/chakra'

function Website({ Component, pageProps, router }) {
  return (
    <Chakra>
      <Layout router={router}>
        <AnimatePresence
          mode="wait"
          initial={true}
          onExitComplete={() => {
            if (typeof window !== 'undefined') {
              window.scrollTo({ top: 0 })
            }
          }}
        >
          <Component {...pageProps} key={router.route} />
        </AnimatePresence>
      </Layout>
    </Chakra>
  )
}

export default Website
