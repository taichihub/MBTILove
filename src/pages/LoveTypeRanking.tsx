import { Container, Typography, Card, CardContent, Stack, Box, Chip } from '@mui/material'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import rankingData from '../data/rankingData.json'
import AdSenseAd from '../components/AdSenseAd'

function LoveTypeRanking() {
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
          Love Typeランキング
        </Typography>
        <Typography variant="body2" color="text.secondary">
          各Love Typeの人数ランキング
        </Typography>
      </Box>

      <Stack spacing={1.5}>
        {rankingData.loveTypeRanking.map((item, index) => (
          <Card
            key={item.code}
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
                    bgcolor: index < 3 ? 'rgba(255, 255, 255, 0.2)' : getRankColor(index + 1),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    flexShrink: 0,
                  }}
                >
                  {getRankIcon(index + 1) || <Typography variant="body1">{index + 1}</Typography>}
                </Box>

                <Box flex={1}>
                  <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {item.code}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      {item.name}
                    </Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Chip
                      label={`${item.count.toLocaleString()}人`}
                      size="small"
                      sx={{
                        bgcolor: index < 3 ? 'rgba(255, 255, 255, 0.3)' : 'rgba(102, 126, 234, 0.1)',
                        color: index < 3 ? 'white' : '#667eea',
                        fontWeight: 'bold',
                      }}
                    />
                    <Chip
                      label={`${item.percentage}%`}
                      size="small"
                      sx={{
                        bgcolor: index < 3 ? 'rgba(255, 255, 255, 0.2)' : '#f5f5f5',
                        color: index < 3 ? 'white' : 'text.secondary',
                      }}
                    />
                  </Stack>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>

      {/* 広告 */}
      <AdSenseAd />
    </Container>
  )
}

export default LoveTypeRanking
