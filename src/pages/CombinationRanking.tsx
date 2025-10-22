import { Container, Typography, Card, CardContent, Stack, Box, Chip } from '@mui/material'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import rankingData from '../data/rankingData.json'
import mbtiData from '../data/mbti.json'
import loveTypeData from '../data/loveType.json'
import AdSenseAd from '../components/AdSenseAd'

function CombinationRanking() {
  const getMBTIName = (code: string) => {
    const mbti = mbtiData.find((m) => m.code === code)
    return mbti ? mbti.name : code
  }

  const getLoveTypeName = (code: string) => {
    const loveType = loveTypeData.find((l) => l.code === code)
    return loveType ? loveType.name : code
  }

  const getRankColor = (rank: number) => {
    if (rank === 1) return '#FFD700'
    if (rank === 2) return '#C0C0C0'
    if (rank === 3) return '#CD7F32'
    return '#e0e0e0'
  }

  const getRankIcon = (rank: number) => {
    if (rank <= 3) {
      return <EmojiEventsIcon sx={{ color: getRankColor(rank), fontSize: 28 }} />
    }
    return null
  }

  return (
    <Container maxWidth="sm" sx={{ py: 3, px: 2 }}>
      <Box textAlign="center" mb={3}>
        <Typography variant="h5" component="h1" gutterBottom fontWeight="bold">
          組み合わせランキング
        </Typography>
        <Typography variant="body2" color="text.secondary">
          MBTI × Love Type の組み合わせ人数ランキング
        </Typography>
      </Box>

      <Stack spacing={1.5}>
        {rankingData.combinationRanking.map((item, index) => (
          <Card
            key={`${item.mbti}_${item.loveType}`}
            elevation={index < 3 ? 4 : 2}
            sx={{
              background: index < 3 ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'white',
              color: index < 3 ? 'white' : 'inherit',
            }}
          >
            <CardContent sx={{ py: 1.5, px: 2, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    bgcolor: index < 3 ? 'rgba(255, 255, 255, 0.2)' : getRankColor(item.rank),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    flexShrink: 0,
                  }}
                >
                  {getRankIcon(item.rank) || <Typography variant="body1">{item.rank}</Typography>}
                </Box>

                <Box flex={1}>
                  <Stack direction="row" alignItems="center" spacing={0.5} mb={0.5} flexWrap="wrap">
                    <Typography variant="subtitle2" fontWeight="bold">
                      {item.mbti}
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.7 }}>
                      ({getMBTIName(item.mbti)})
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      ×
                    </Typography>
                    <Typography variant="subtitle2" fontWeight="bold">
                      {item.loveType}
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.7 }}>
                      ({getLoveTypeName(item.loveType)})
                    </Typography>
                  </Stack>
                  <Chip
                    label={`${item.count.toLocaleString()}人`}
                    size="small"
                    sx={{
                      bgcolor: index < 3 ? 'rgba(255, 255, 255, 0.3)' : 'rgba(102, 126, 234, 0.1)',
                      color: index < 3 ? 'white' : '#667eea',
                      fontWeight: 'bold',
                    }}
                  />
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>

      <Box mt={3} textAlign="center">
        <Typography variant="caption" color="text.secondary">
          ※ 上位50位まで表示（全256通り）
        </Typography>
      </Box>

      {/* 広告 */}
      <AdSenseAd />
    </Container>
  )
}

export default CombinationRanking
