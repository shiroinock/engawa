# dept: 44

依存ライブラリが最新版からどれだけ遅れているか。最新版までに出たリリースを major / minor / patch に分けて数え、重みを掛けて足したもの([スコアの定義](https://github.com/shiroinock/dept#スコアの定義))。

- 合計 **44** = major 1 × 30 + minor 3 × 3 + patch 5 × 1
- 2 / 16 パッケージが遅れている、0.1 libyears
- ロックファイル:`./pnpm-lock.yaml`

| SCORE | PACKAGE | CURRENT | LATEST | MAJ | MIN | PAT | LIBYEAR | KIND |
| ---: | --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| 43 | `react-arborist` | 4.1.2 | 5.3.4 | 1 | 3 | 4 | 0.1 | prod |
| 1 | `vite` | 8.4.5 | 8.4.6 | 0 | 0 | 1 | 0.0 | dev |

<details>
<summary>最新の依存(14 件)</summary>

| PACKAGE | VERSION | KIND |
| --- | --- | --- |
| `@tauri-apps/api` | 2.13.0 | prod |
| `@tauri-apps/cli` | 2.13.1 | dev |
| `@types/react` | 19.3.4 | dev |
| `@types/react-dom` | 19.3.0 | dev |
| `@vitejs/plugin-react` | 6.4.0 | dev |
| `@xterm/addon-fit` | 0.11.0 | prod |
| `@xterm/addon-web-links` | 0.12.0 | prod |
| `react` | 19.3.1 | prod |
| `react-dnd` | 16.0.1 | prod |
| `react-dnd-html5-backend` | 16.0.1 | prod |
| `react-dom` | 19.3.1 | prod |
| `sharp` | 0.35.6 | dev |
| `typescript` | 7.1.2 | dev |
| `xterm` | 5.3.0 | prod |

</details>

---

[dept](https://github.com/shiroinock/dept) で作成
