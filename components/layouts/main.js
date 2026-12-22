import Head from 'next/head'
import Navbar from '../navbar'
import Footer from '../footer'

const Main = ({ children, router }) => {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Xialin He - PhD student at UIUC, researching Reinforcement Learning, Robot Learning, and Computer Vision" />
        <meta name="author" content="Xialin He" />
        <meta property="og:site_name" content="Xialin He" />
        <meta name="og:title" content="Xialin He" />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico" />
        <title>Xialin He - Homepage</title>
      </Head>

      <Navbar path={router.pathname} />

      <main>{children}</main>
      <Footer />
    </>
  )
}

export default Main
