# 次回再開メモ

## 公開URL

```
https://ytadokoro59.github.io/briedge-consulting-lp-mock/
```

GitHub Pages は `main` ブランチのルートから配信中。  
push 後1〜3分で反映される（Actions タブで確認可）。

---

## 現在の目的

**広告流入（Google広告・Meta広告）から、受注可能性のある無料相談を獲得するLPの改善。**

- 課題が顕在化している企業（経営者・役員・人事責任者）に刺さるコピー
- 汎用LP・ブランドLPにしない
- 無料相談への自然な導線を優先

---

## 現在の到達点（完了済み）

| カテゴリ | 内容 |
|---|---|
| **LP基本構成** | Hero / Pain / Benefits / Service / Strength / Target / Proof / Flow / FAQ / CTA / Form の全セクション実装済み |
| **図解3種** | Concept Diagram（分断→接続）/ Strength Comparison（比較図）/ Cycle Diagram（循環フロー）実装済み |
| **画像** | Hero画像・CTA画像・事例カード画像（モック用）差し替え済み |
| **ロゴ** | SVGロゴ（ネイビー版・白版）ヘッダー・フッターに組み込み済み |
| **コピー** | 顕在課題に寄せたコピーに更新済み（Hero / Pain / Benefits / CTA / Form） |
| **SP対応** | Hero箇条書き3項目絞り込み・Hero画像高さ抑制・追従CTAボタン実装済み |
| **GitHub Pages** | `main` ブランチから公開設定済み・push済み |
| **デプロイ** | `.nojekyll` / `README.md` / `deploy-notes.md` 作成済み |

---

## 次回の優先確認・修正箇所

### 優先度：高

1. **実績セクションの仮感確認**
   - 数値表記（50社以上 / 10年以上 / 20〜200名）が公開版で正しく表示されているか
   - 事例カード文言に「仮テキスト」感が残っていないか
   - 公開URL で実際に目視確認する

2. **Strength Comparison 左側文言の反映確認**
   - 左側リスト: 「評価表はあるが、運用されない」等に変更済みのはずだが、公開版で確認
   - 結論文: 「制度はあるが、納得感と運用が伴わない」になっているか確認

3. **Concept Diagram 文言の反映確認**
   - 左側結論文: 「制度はあるが、納得感と運用が伴わない」になっているか
   - 左側ノードSPラベル: 「浸透しない」「形骸化」など短縮版が効いているか

4. **スマホ Hero 3項目表示の実機確認**
   - CSSで `display: none !important` を設定済み
   - ローカルでは動作確認済みだが、公開版（GitHub Pages）でも3項目になっているか確認
   - 確認端末: iPhone SafariまたはChromeデベロッパーツールのモバイルモード

### 優先度：中（次々回以降）

5. **フォームの差し替え**
   - 現在は仮実装（アラート表示）
   - 本番: HubSpot / Formrun 等の embed コードに置換
   - 対象: `id="contact-form"` ブロック全体

6. **実績セクションの実テキスト差し替え**
   - 現在は自然な仮置き文
   - 実際の事例・社名（許可取得後）または実績概要に差し替え

7. **FAQの拡充**
   - 現在4問。追加候補: 「費用は？」「支援期間は？」「どんな業種に対応していますか？」

8. **ABテスト候補の検討**
   - Hero メインコピー: `data-ab="hero"` 属性で管理済み
   - CTA文言: 「無料で相談する」vs「まずは現状を整理する」

---

## 修正時の観点（変えてはいけないこと）

- LP の目的は **受注可能性のある無料相談の獲得**（問い合わせ数の最大化ではない）
- 汎用的な組織論LPにしない
- 顕在課題（評価制度の形骸化・給与説明責任・理念浸透不足）への共感を最優先
- 「気軽にどうぞ」で終わる軽いCTAにしない

---

## すぐ使える確認URL

| 用途 | URL |
|---|---|
| 公開LP | https://ytadokoro59.github.io/briedge-consulting-lp-mock/ |
| GitHub リポジトリ | https://github.com/ytadokoro59/briedge-consulting-lp-mock |
| GitHub Actions（デプロイ状況） | https://github.com/ytadokoro59/briedge-consulting-lp-mock/actions |
| GitHub Pages 設定 | https://github.com/ytadokoro59/briedge-consulting-lp-mock/settings/pages |

---

## ファイル構成（現時点）

```
bright-edge-lp/
├── index.html          # LP本体（エントリーポイント）
├── styles.css          # スタイルシート
├── script.js           # 追従CTAボタン制御 / フォーム仮送信
├── images/
│   ├── logo_h_navy.svg       # ヘッダーロゴ（紺）
│   ├── logo_h_white.svg      # フッターロゴ（白）
│   ├── hallway_1-1.jpg       # Hero画像（モック）
│   ├── matsushimasan_2-1.jpg # CTA画像（モック）
│   ├── DSC09987.jpg          # 事例カード1（モック）
│   ├── DSC00055.jpg          # 事例カード2（モック）
│   └── DSC00069.jpg          # 事例カード3（モック）
├── .nojekyll           # GitHub Pages向け Jekyll無効化
├── .gitignore
├── README.md           # プロジェクト概要
├── deploy-notes.md     # デプロイ手順
└── next-steps.md       # このファイル
```

---

*最終更新: 2024年 / checkpoint commit*
