import { NextPage } from 'next'
import Head from 'next/head'
import { useEffect, useRef } from 'react'
import styled from 'styled-components'
import { DefaultLoadingManager } from 'three'
import ServiceJourney from '~/src/components/journey/serviceJourney'
import { Canvas, Worldmap } from '~/src/pages/journey'

/**
 * only the earth, to put in an iframe of other sites
 * 他のサイトにiframeで埋め込む用 (ロード画面・タイトル・NEWSなし)
 */
const Embed: NextPage & { isEmbed?: boolean } = () => {
  const appRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    // tell the parent page that all images of the earth are ready
    DefaultLoadingManager.onLoad = () => {
      window.parent.postMessage('kaziu-globe-ready', '*')
    }
    new ServiceJourney(appRef, canvasRef, 500)
  }, [])

  return (
    <>
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <SmallWorldmap ref={appRef}>
        <Canvas ref={canvasRef} openNewsModal={null} />
      </SmallWorldmap>
    </>
  )
}
Embed.isEmbed = true

// country info is smaller than the main page
const SmallWorldmap = styled(Worldmap)`
  div[class^='name-visible'] {
    font-size: 32px;
  }

  div[class^='desc-visible'] {
    max-width: 200px;
    padding: 12px;
    font-size: 14px;
  }
`

export default Embed
