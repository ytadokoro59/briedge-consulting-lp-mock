# デプロイ手順メモ

## GitHub Pages で公開する手順

### ステップ 1: 専用リポジトリを作成する

1. GitHub にログインし、右上の「＋」→「New repository」を選択
2. リポジトリ名を入力（例: `briedge-lp-mock`）
3. **Visibility: Public**（GitHub Pages 無料プランは Public 必須）
4. 「Create repository」をクリック

> **注意**: 既存の `hanashikata-lp` リポジトリに混在させると URL が複雑になるため、LP専用リポジトリを新規作成することを推奨します。

---

### ステップ 2: `bright-edge-lp/` の中身をアップロードする

#### 方法A: GitHub の Web UIから（コマンド不要）

1. 作成したリポジトリのページを開く
2. 「uploading an existing file」リンクをクリック
3. `bright-edge-lp/` フォルダの**中身**（`index.html`, `styles.css`, `script.js`, `images/`, `.nojekyll`）をすべて選択してドラッグ&ドロップ
4. コミットメッセージ（例: `initial commit`）を入力して「Commit changes」

#### 方法B: Git コマンドで（推奨）

```bash
# 1. bright-edge-lp/ に移動
cd /path/to/bright-edge-lp

# 2. 新しいリポジトリとして初期化
git init
git add .
git commit -m "initial commit: LP mock"

# 3. GitHub のリモートを追加してプッシュ
git remote add origin https://github.com/<あなたのユーザー名>/briedge-lp-mock.git
git branch -M main
git push -u origin main
```

---

### ステップ 3: GitHub Pages を有効にする

1. リポジトリの「**Settings**」タブを開く
2. 左メニューの「**Pages**」をクリック
3. **Source** セクションで以下を設定:
   - Branch: `main`
   - Folder: `/ (root)`
4. 「Save」をクリック

---

### ステップ 4: 公開URLを確認する

数分後（通常1〜3分）、以下の形式でアクセスできます:

```
https://<GitHubユーザー名>.github.io/briedge-lp-mock/
```

例:
```
https://ytadokoro59.github.io/briedge-lp-mock/
```

> Pages メニューに「Your site is live at ...」と表示されたら公開完了です。

---

### ステップ 5: 反映確認のポイント

公開後、以下を確認してください:

| 確認項目 | 確認方法 |
|---|---|
| ページが表示される | URL にアクセスして `index.html` が開くか確認 |
| CSS が当たっている | 文字サイズや配色が正しく表示されているか |
| 画像が表示される | Hero画像・CTAカラム・事例カードが表示されているか |
| ロゴが表示される | ヘッダー左にロゴSVGが表示されているか |
| リンクが動く | CTAボタンを押してフォームにスクロールされるか |
| スマホ表示 | Chrome DevTools の Device Toolbar で確認 |

---

## Vercel で公開する手順（代替）

GitHub Pages より速く・簡単に公開できます。

1. [vercel.com](https://vercel.com) にGitHubアカウントでログイン
2. 「New Project」→ 対象リポジトリをインポート
3. **Framework Preset**: `Other`（Static HTMLを選択）
4. **Root Directory**: `./`（リポジトリのルートにファイルを置いた場合）
5. 「Deploy」をクリック

公開URL例:
```
https://briedge-lp-mock.vercel.app
```

---

## Netlify で公開する手順（代替）

1. [netlify.com](https://netlify.com) にGitHubアカウントでログイン
2. 「Add new site」→「Import an existing project」→ GitHubリポジトリを選択
3. **Publish directory**: `./`
4. 「Deploy site」をクリック

---

## 公開前チェックリスト

- [ ] `index.html` がルートに存在する
- [ ] `.nojekyll` がルートに存在する（GitHub Pages のみ）
- [ ] `images/` フォルダが存在し、全画像ファイルが入っている
- [ ] `styles.css` `script.js` が同階層にある
- [ ] 外部フォント（Google Fonts）が読み込まれる環境か確認
- [ ] フォームの `action="#"` を本番フォームサービスに差し替えた（本番前）

---

## よくある問題と対処法

| 問題 | 原因 | 対処 |
|---|---|---|
| CSS が当たらない | パスが絶対パスになっている | `styles.css` の相対パス確認 |
| 画像が表示されない | `images/` フォルダがアップロードされていない | GitHub にフォルダごとアップ |
| ページが404になる | `index.html` がルートにない | ファイル階層を確認 |
| ロゴが崩れる | SVGファイルがアップロードされていない | `logo_h_navy.svg` `logo_h_white.svg` を確認 |
| Pages が反映されない | ビルドに時間がかかっている | 数分待ってリロード |

---

*このメモは `bright-edge-lp/` モックの公開専用です。*
