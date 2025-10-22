# MBTILove

MBTI × Love Type で性格・仕事観・恋愛観を診断するWebアプリケーション

## 概要

MBTILoveは、MBTIタイプ（16性格診断）とLove Type（愛のスタイル）を組み合わせて、あなたの性格、仕事観、恋愛観を分析するサービスです。

### 主な機能

- **ランディングページ**: サービスの紹介と外部診断リンク
- **診断画面**: MBTIとLove Typeを選択して結果を表示
  - 16種類のMBTIタイプから選択
  - 16種類の恋愛タイプから選択
  - 性格分析、仕事観、恋愛観の詳細表示
- **ランキングページ**:
  - MBTIランキング（人数・割合）
  - Love Typeランキング（人数・割合）
  - MBTI × Love Type 組み合わせランキング（上位50位/全256通り）
- **ハンバーガーメニュー**: スマホ最適化されたナビゲーション

## 技術スタック

- **フロントエンド**: React 18
- **言語**: TypeScript
- **UIライブラリ**: Material-UI (MUI)
- **スタイリング**: SCSS + Emotion
- **ルーティング**: React Router DOM
- **ビルドツール**: Vite
- **データ管理**: JSON（フェーズ1）
- **デプロイ**: Vercel
- **アナリティクス**: Google Analytics 4 (GA4)
- **広告**: Google AdSense

## セットアップ

### 必要な環境

- Node.js (v18以上推奨)
- npm

### インストール

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# 型チェック
npm run type-check

# ビルド（型チェック + ビルド）
npm run build

# ビルドのプレビュー
npm run preview
```

## プロジェクト構成

```
MBTILove/
├── src/
│   ├── components/
│   │   ├── Header.tsx            # ヘッダー + ハンバーガーメニュー
│   │   └── AdSenseAd.tsx         # Google AdSense広告コンポーネント
│   ├── pages/
│   │   ├── Landing.tsx           # ランディングページ
│   │   ├── Diagnosis.tsx         # 診断画面
│   │   ├── MBTIRanking.tsx       # MBTIランキング
│   │   ├── LoveTypeRanking.tsx   # Love Typeランキング
│   │   └── CombinationRanking.tsx # 組み合わせランキング
│   ├── data/
│   │   ├── mbti.json             # MBTI 16タイプデータ
│   │   ├── loveType.json         # Love Type 16タイプデータ
│   │   ├── mbtiLoveType.json     # 組み合わせデータ
│   │   └── rankingData.json      # ランキングデータ
│   ├── utils/
│   │   └── analytics.ts          # Google Analyticsヘルパー関数
│   ├── types/
│   │   └── index.ts              # 型定義
│   ├── App.tsx                   # メインアプリケーション + ルーティング
│   ├── App.scss                  # アプリケーションスタイル
│   ├── main.tsx                  # エントリーポイント
│   ├── index.scss                # グローバルスタイル
│   └── vite-env.d.ts             # Vite環境変数の型定義
├── public/
│   └── vite.svg                  # ファビコン
├── index.html                    # HTMLテンプレート + Googleタグ
├── vite.config.ts                # Vite設定
├── tsconfig.json                 # TypeScript設定
├── tsconfig.node.json            # Node用TypeScript設定
├── vercel.json                   # Vercel設定
└── package.json                  # プロジェクト設定
```

## Love Type 16種類について

Love Typeは、恋愛における性格や行動パターンを16タイプに分類したものです。

### Lグループ（Leader系）
- **LCRO - ボス猫**: 「我が道をゆく」カリスマ型
- **LCRE - 隠れベイビー**: ギャップ萌えの代表。しっかり者に見えるが実は甘えん坊
- **LCPO - 主役体質**: 場の中心を自然に占めるムードメーカー
- **LCPE - ツンデレヤンキー**: パワフルで仲間想い
- **LARO - 憧れの先輩**: 頼れる大人的ポジション
- **LARE - カリスマバランサー**: リーダーシップと受容力が両立
- **LAPO - パーフェクトカメレオン**: 完璧さとギャップの天才
- **LAPE - キャプテンライオン**: 強さと優しさの真のリーダー

### Fグループ（Follower系）
- **FCRO - ロマンスマジシャン**: 恋愛操縦の天才
- **FCRE - ちゃっかりうさぎ**: 愛らしさと現実的さの両立
- **FCPO - 恋愛モンスター**: 誰とでも打ち解ける陽気さ
- **FCPE - 忠犬ハチ公**: ピュアで人懐っこい「愛され体質」
- **FARO - 不思議生命体**: マイワールド系の芸術家肌
- **FARE - 敏腕マネージャー**: コミュ力バランス最強
- **FAPO - デビル天使**: 優しさと自由さのハイブリッド
- **FAPE - 最後の恋人**: 圧倒的な包容力と受容力の持ち主

参考: [LoveType診断16性格](https://agent.migi-nanameue.co.jp/column/lovetype16-zenbu/)

## Google Analytics 統合

このプロジェクトはGoogle Analytics 4 (GA4)で以下のデータを追跡しています:

### 追跡イベント

1. **ページビュー**: すべてのルート遷移を自動追跡
   - ホーム (`/`)
   - 診断画面 (`/diagnosis`)
   - MBTIランキング (`/mbti-ranking`)
   - Love Typeランキング (`/lovetype-ranking`)
   - 組み合わせランキング (`/combination-ranking`)

2. **診断完了イベント** (`diagnosis_completed`):
   - ユーザーがMBTIとLove Typeを両方選択したとき
   - 選択された組み合わせ（例: `INTJ × LCRO`）
   - データの有無（値: 1 = データあり, 0 = データなし）

3. **ナビゲーションイベント** (`button_click`):
   - 「診断画面へ」ボタンのクリック

4. **外部リンククリック** (`external_link_click`):
   - MBTI診断リンク
   - Love Type診断リンク

### 実装詳細

- **設定ファイル**: `index.html` にGoogleタグ（G-SQK5VBB492）を設置
- **ヘルパー関数**: `src/utils/analytics.ts`
  - `pageview(url)`: ページビューを送信
  - `event(action, category, label?, value?)`: カスタムイベントを送信
- **自動追跡**: `src/App.tsx` の `RouteChangeTracker` コンポーネントでルート変更を監視

### データの確認

[Google Analytics Dashboard](https://analytics.google.com/) でリアルタイムデータや詳細なレポートを確認できます。

## Google AdSense 統合

このプロジェクトはGoogle AdSenseを使用して広告収益化されています。

### 広告配置

スマートフォン向けUIに最適化された広告配置:

1. **ランディングページ** (`/`):
   - 診断リンクセクションの下部

2. **診断ページ** (`/diagnosis`):
   - 診断結果表示後の下部
   - 結果が表示されている場合のみ表示

3. **ランキングページ**:
   - MBTIランキング (`/mbti-ranking`) の下部
   - Love Typeランキング (`/lovetype-ranking`) の下部
   - 組み合わせランキング (`/combination-ranking`) の下部

### 実装詳細

- **AdSenseタグ**: `index.html` に配置（パブリッシャーID: ca-pub-2573774876803981）
- **広告コンポーネント**: `src/components/AdSenseAd.tsx`
  - レスポンシブ広告（自動サイズ調整）
  - React useEffectで広告の初期化を管理
  - エラーハンドリング実装済み

### 使用中の広告ユニット

- **Square広告ユニット** (広告スロットID: `2078696595`)
  - レスポンシブ自動サイズ調整
  - すべてのページで使用
  - デフォルトで`AdSenseAd`コンポーネントに設定済み

### 広告枠の管理

異なる広告ユニットを使用する場合は、`AdSenseAd`コンポーネントの`adSlot` propsで指定できます:

```tsx
<AdSenseAd adSlot="YOUR_AD_SLOT_ID" />
```

## デプロイ

### Vercelへのデプロイ手順

このプロジェクトはVercelでホスティングするよう設計されています。

#### 方法1: Vercel CLI を使用

1. Vercel CLIをインストール
```bash
npm install -g vercel
```

2. プロジェクトをデプロイ
```bash
# プロジェクトディレクトリで実行
vercel

# 本番環境へデプロイ
vercel --prod
```

#### 方法2: GitHubリポジトリと連携

1. GitHubにプロジェクトをプッシュ
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. [Vercel Dashboard](https://vercel.com/dashboard) にアクセス
3. "New Project" をクリック
4. GitHubリポジトリを選択
5. プロジェクト設定:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
6. "Deploy" をクリック

#### デプロイ設定ファイル

- `vercel.json`: SPA用のリライト設定（React Routerサポート）
- `.gitignore`: Vercel関連ファイルを除外

#### 注意事項

- Vercelは自動的にプレビューデプロイとプロダクションデプロイを分けて管理します
- `main` ブランチへのプッシュが本番環境に自動デプロイされます
- プルリクエストには自動的にプレビューURLが発行されます

## 今後の開発予定

- 全256組み合わせ（16 MBTI × 16 Love Types）のデータ拡充
- ユーザー診断機能の追加
- 相性診断機能
- データベース連携（フェーズ2）
- ユーザー認証機能

## ライセンス

Private
