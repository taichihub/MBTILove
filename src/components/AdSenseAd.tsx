import { useEffect } from 'react'
import { Box } from '@mui/material'

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

interface AdSenseAdProps {
  adSlot?: string
  adFormat?: string
  fullWidthResponsive?: boolean
  style?: React.CSSProperties
}

function AdSenseAd({
  adSlot = '2078696595', // Square広告ユニット
  adFormat = 'auto',
  fullWidthResponsive = true,
  style = { display: 'block' },
}: AdSenseAdProps) {
  useEffect(() => {
    try {
      // AdSenseスクリプトが読み込まれた後に広告をプッシュ
      if (typeof window !== 'undefined') {
        (window.adsbygoogle = window.adsbygoogle || []).push({})
      }
    } catch (error) {
      console.error('AdSense error:', error)
    }
  }, [])

  return (
    <Box sx={{ my: 2, textAlign: 'center' }}>
      <ins
        className="adsbygoogle"
        style={style}
        data-ad-client="ca-pub-2573774876803981"
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive.toString()}
      />
    </Box>
  )
}

export default AdSenseAd
