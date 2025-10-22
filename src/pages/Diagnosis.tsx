import { useState, useMemo, useEffect } from 'react'
import {
  Container,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  Alert,
  Stack,
  Fade,
} from '@mui/material'
import type { MBTIType, LoveType, MBTITypeInfo, LoveTypeInfo, MBTILoveCombination } from '../types'
import mbtiDataJson from '../data/mbti.json'
import loveTypeDataJson from '../data/loveType.json'
import mbtiLoveTypeDataJson from '../data/mbtiLoveType.json'
import { event } from '../utils/analytics'
import AdSenseAd from '../components/AdSenseAd'

function Diagnosis() {
  const [mbtiType, setMbtiType] = useState<MBTIType | ''>('')
  const [loveType, setLoveType] = useState<LoveType | ''>('')

  // JSONデータを型アサーション
  const mbtiData = mbtiDataJson as MBTITypeInfo[]
  const loveTypeData = loveTypeDataJson as LoveTypeInfo[]
  const mbtiLoveTypeCombinations = mbtiLoveTypeDataJson as { [key: string]: MBTILoveCombination }

  // 選択された組み合わせのデータを取得
  const selectedCombination = useMemo(() => {
    if (!mbtiType || !loveType) return null
    const key = `${mbtiType}_${loveType}`
    return mbtiLoveTypeCombinations[key] || null
  }, [mbtiType, loveType, mbtiLoveTypeCombinations])

  // MBTIタイプとLove Typeの名前を取得
  const mbtiTypeName = useMemo(() => {
    if (!mbtiType) return ''
    const mbti = mbtiData.find(m => m.code === mbtiType)
    return mbti ? mbti.name : ''
  }, [mbtiType, mbtiData])

  const loveTypeName = useMemo(() => {
    if (!loveType) return ''
    const love = loveTypeData.find(l => l.code === loveType)
    return love ? love.name : ''
  }, [loveType, loveTypeData])

  // 診断実行時にGoogle Analyticsにイベントを送信
  useEffect(() => {
    if (mbtiType && loveType) {
      event(
        'diagnosis_completed',
        'Diagnosis',
        `${mbtiType} × ${loveType}`,
        selectedCombination ? 1 : 0 // データが存在するかどうかを値として送信
      )
    }
  }, [mbtiType, loveType, selectedCombination])

  return (
    <Container maxWidth="sm" sx={{ py: 3, px: 2 }}>
      <Paper elevation={2} sx={{ p: 2.5, borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom fontWeight="bold" textAlign="center" mb={3}>
          あなたのタイプを選択
        </Typography>

        <Stack spacing={3}>
          <FormControl fullWidth>
            <InputLabel id="mbti-select-label">MBTIタイプ</InputLabel>
            <Select
              labelId="mbti-select-label"
              id="mbti-select"
              value={mbtiType}
              label="MBTIタイプ"
              onChange={(e) => setMbtiType(e.target.value as MBTIType | '')}
            >
              <MenuItem value="">選択してください</MenuItem>
              {mbtiData.map((mbti) => (
                <MenuItem key={mbti.code} value={mbti.code}>
                  {mbti.code} - {mbti.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel id="love-select-label">Love Type</InputLabel>
            <Select
              labelId="love-select-label"
              id="love-select"
              value={loveType}
              label="Love Type"
              onChange={(e) => setLoveType(e.target.value as LoveType | '')}
            >
              <MenuItem value="">選択してください</MenuItem>
              {loveTypeData.map((love) => (
                <MenuItem key={love.code} value={love.code}>
                  {love.code} - {love.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Paper>

      {mbtiType && loveType && (
        <Fade in={true} timeout={600}>
          <Box mt={3}>
            <Card
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
              }}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Typography variant="h5" component="h2" gutterBottom textAlign="center" fontWeight="bold">
                  診断結果
                </Typography>
                <Typography variant="subtitle1" textAlign="center" mb={2.5}>
                  {mbtiType} ({mbtiTypeName})
                  <br />×<br />
                  {loveType} ({loveTypeName})
                </Typography>

                <Divider sx={{ bgcolor: 'rgba(255, 255, 255, 0.3)', mb: 2.5 }} />

                {selectedCombination ? (
                  <Stack spacing={2}>
                    {/* 性格分析 */}
                    <Paper
                      sx={{
                        p: 2,
                        bgcolor: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                      }}
                    >
                      <Typography variant="h6" gutterBottom color="white" fontWeight="bold">
                        性格分析
                      </Typography>
                      <Typography variant="subtitle2" color="rgba(255, 255, 255, 0.9)" gutterBottom fontWeight="bold">
                        {selectedCombination.personality.title}
                      </Typography>
                      <Typography variant="body2" color="rgba(255, 255, 255, 0.85)">
                        {selectedCombination.personality.description}
                      </Typography>
                    </Paper>

                    {/* 仕事観 */}
                    <Paper
                      sx={{
                        p: 2,
                        bgcolor: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                      }}
                    >
                      <Typography variant="h6" gutterBottom color="white" fontWeight="bold">
                        仕事観
                      </Typography>
                      <Typography variant="subtitle2" color="rgba(255, 255, 255, 0.9)" gutterBottom fontWeight="bold">
                        {selectedCombination.workView.title}
                      </Typography>
                      <Typography variant="body2" color="rgba(255, 255, 255, 0.85)" mb={2}>
                        {selectedCombination.workView.description}
                      </Typography>

                      <Stack spacing={1.5}>
                        <Paper sx={{ p: 1.5, bgcolor: 'rgba(255, 255, 255, 0.05)' }}>
                          <Typography variant="subtitle2" fontWeight="bold" color="white" gutterBottom>
                            強み
                          </Typography>
                          <List dense sx={{ py: 0 }}>
                            {selectedCombination.workView.strengths.map((strength, idx) => (
                              <ListItem key={idx} sx={{ py: 0.25, px: 0 }}>
                                <ListItemText
                                  primary={`• ${strength}`}
                                  sx={{
                                    color: 'rgba(255, 255, 255, 0.85)',
                                    '& .MuiListItemText-primary': { fontSize: '0.875rem' }
                                  }}
                                />
                              </ListItem>
                            ))}
                          </List>
                        </Paper>
                        <Paper sx={{ p: 1.5, bgcolor: 'rgba(255, 255, 255, 0.05)' }}>
                          <Typography variant="subtitle2" fontWeight="bold" color="white" gutterBottom>
                            課題
                          </Typography>
                          <List dense sx={{ py: 0 }}>
                            {selectedCombination.workView.challenges.map((challenge, idx) => (
                              <ListItem key={idx} sx={{ py: 0.25, px: 0 }}>
                                <ListItemText
                                  primary={`• ${challenge}`}
                                  sx={{
                                    color: 'rgba(255, 255, 255, 0.85)',
                                    '& .MuiListItemText-primary': { fontSize: '0.875rem' }
                                  }}
                                />
                              </ListItem>
                            ))}
                          </List>
                        </Paper>
                      </Stack>
                    </Paper>

                    {/* 恋愛観 */}
                    <Paper
                      sx={{
                        p: 2,
                        bgcolor: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                      }}
                    >
                      <Typography variant="h6" gutterBottom color="white" fontWeight="bold">
                        恋愛観
                      </Typography>
                      <Typography variant="subtitle2" color="rgba(255, 255, 255, 0.9)" gutterBottom fontWeight="bold">
                        {selectedCombination.loveView.title}
                      </Typography>
                      <Typography variant="body2" color="rgba(255, 255, 255, 0.85)" mb={2}>
                        {selectedCombination.loveView.description}
                      </Typography>

                      <Stack spacing={1.5}>
                        <Paper sx={{ p: 1.5, bgcolor: 'rgba(255, 255, 255, 0.05)' }}>
                          <Typography variant="subtitle2" fontWeight="bold" color="white" gutterBottom>
                            強み
                          </Typography>
                          <List dense sx={{ py: 0 }}>
                            {selectedCombination.loveView.strengths.map((strength, idx) => (
                              <ListItem key={idx} sx={{ py: 0.25, px: 0 }}>
                                <ListItemText
                                  primary={`• ${strength}`}
                                  sx={{
                                    color: 'rgba(255, 255, 255, 0.85)',
                                    '& .MuiListItemText-primary': { fontSize: '0.875rem' }
                                  }}
                                />
                              </ListItem>
                            ))}
                          </List>
                        </Paper>
                        <Paper sx={{ p: 1.5, bgcolor: 'rgba(255, 255, 255, 0.05)' }}>
                          <Typography variant="subtitle2" fontWeight="bold" color="white" gutterBottom>
                            課題
                          </Typography>
                          <List dense sx={{ py: 0 }}>
                            {selectedCombination.loveView.challenges.map((challenge, idx) => (
                              <ListItem key={idx} sx={{ py: 0.25, px: 0 }}>
                                <ListItemText
                                  primary={`• ${challenge}`}
                                  sx={{
                                    color: 'rgba(255, 255, 255, 0.85)',
                                    '& .MuiListItemText-primary': { fontSize: '0.875rem' }
                                  }}
                                />
                              </ListItem>
                            ))}
                          </List>
                        </Paper>
                      </Stack>
                    </Paper>
                  </Stack>
                ) : (
                  <Alert severity="info" sx={{ bgcolor: 'rgba(255, 255, 255, 0.9)' }}>
                    <Typography variant="body2" gutterBottom>
                      この組み合わせのデータはまだ準備中です。
                    </Typography>
                    <Typography variant="caption">現在利用可能な組み合わせ:</Typography>
                    <List dense sx={{ mt: 0.5 }}>
                      <ListItem sx={{ py: 0 }}>
                        <ListItemText
                          primary="• INTJ × LCRO (ボス猫)"
                          sx={{ '& .MuiListItemText-primary': { fontSize: '0.875rem' } }}
                        />
                      </ListItem>
                      <ListItem sx={{ py: 0 }}>
                        <ListItemText
                          primary="• ENFP × FAPE (最後の恋人)"
                          sx={{ '& .MuiListItemText-primary': { fontSize: '0.875rem' } }}
                        />
                      </ListItem>
                    </List>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Box>
        </Fade>
      )}

      {/* 広告 */}
      {mbtiType && loveType && <AdSenseAd />}
    </Container>
  )
}

export default Diagnosis
