import {
  Container,
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Stack,
  Chip,
  Link,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import FavoriteIcon from '@mui/icons-material/Favorite'
import PsychologyIcon from '@mui/icons-material/Psychology'
import WorkIcon from '@mui/icons-material/Work'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import { event } from '../utils/analytics'
import AdSenseAd from '../components/AdSenseAd'

function Landing() {
  const navigate = useNavigate()

  const handleDiagnosisClick = () => {
    event('button_click', 'Navigation', '診断画面へ')
    navigate('/diagnosis')
  }

  const handleMBTITestClick = () => {
    event('external_link_click', 'External', 'MBTI診断')
  }

  const handleLoveTypeTestClick = () => {
    event('external_link_click', 'External', 'Love Type診断')
  }

  return (
    <Container maxWidth="sm" sx={{ py: 3, px: 2 }}>
      {/* ヒーローセクション */}
      <Box textAlign="center" mb={4}>
        <Box
          sx={{
            width: 80,
            height: 80,
            margin: '0 auto 16px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <FavoriteIcon sx={{ fontSize: 40, color: 'white' }} />
        </Box>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          MBTILove
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          MBTI × Love Type で
          <br />
          あなたの性格・仕事観・恋愛観を深く理解
        </Typography>

        <Button
          variant="contained"
          size="large"
          fullWidth
          onClick={handleDiagnosisClick}
          sx={{
            py: 1.5,
            fontSize: '1.1rem',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            boxShadow: 3,
            '&:hover': {
              boxShadow: 6,
            },
          }}
        >
          診断画面へ
        </Button>
      </Box>

      {/* 特徴セクション */}
      <Stack spacing={2} mb={4}>
        <Card elevation={2}>
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <PsychologyIcon sx={{ color: 'white' }} />
              </Box>
              <Box>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  性格分析
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  MBTI × Love Typeの組み合わせから、あなたの本質的な性格傾向を分析
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card elevation={2}>
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <WorkIcon sx={{ color: 'white' }} />
              </Box>
              <Box>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  仕事観の理解
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  キャリアにおける強みと課題を把握して、より良い働き方を発見
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card elevation={2}>
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <TrendingUpIcon sx={{ color: 'white' }} />
              </Box>
              <Box>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  恋愛観の発見
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  恋愛における価値観や行動パターンを理解し、より良い関係を築く
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Stack>

      {/* 診断リンクセクション */}
      <Card elevation={2} sx={{ bgcolor: '#f5f5f5' }}>
        <CardContent>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom textAlign="center">
            まだ診断していない方へ
          </Typography>
          <Typography variant="body2" color="text.secondary" textAlign="center" mb={2}>
            MBTIやLove Typeを知らない方は、まず診断を受けてみましょう
          </Typography>

          <Stack spacing={1.5}>
            <Button
              variant="outlined"
              fullWidth
              component={Link}
              href="https://www.16personalities.com/ja/%E6%80%A7%E6%A0%BC%E8%A8%BA%E6%96%AD%E3%83%86%E3%82%B9%E3%83%88"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleMBTITestClick}
              sx={{
                py: 1.2,
                borderColor: '#667eea',
                color: '#667eea',
                '&:hover': {
                  borderColor: '#764ba2',
                  bgcolor: 'rgba(102, 126, 234, 0.04)',
                },
              }}
            >
              MBTI診断を受ける
            </Button>

            <Button
              variant="outlined"
              fullWidth
              component={Link}
              href="https://lovetype.org/test"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLoveTypeTestClick}
              sx={{
                py: 1.2,
                borderColor: '#667eea',
                color: '#667eea',
                '&:hover': {
                  borderColor: '#764ba2',
                  bgcolor: 'rgba(102, 126, 234, 0.04)',
                },
              }}
            >
              Love Type診断を受ける
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* 広告 */}
      <AdSenseAd />

      {/* フッター */}
      <Box mt={4} textAlign="center">
        <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap">
          <Chip label="16 MBTI" size="small" />
          <Chip label="16 Love Types" size="small" />
          <Chip label="256 組み合わせ" size="small" />
        </Stack>
      </Box>
    </Container>
  )
}

export default Landing
