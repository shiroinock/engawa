# dept: 54

依存ライブラリが最新版からどれだけ遅れているか。最新版までに出たリリースを major / minor / patch に分けて数え、重みを掛けて足したもの([スコアの定義](https://github.com/shiroinock/dept#スコアの定義))。

- 合計 **54** = major 1 × 30 + minor 6 × 3 + patch 6 × 1
- 6 / 16 パッケージが遅れている、0.5 libyears
- ロックファイル:`./pnpm-lock.yaml`

| SCORE | PACKAGE | CURRENT | LATEST | MAJ | MIN | PAT | LIBYEAR | KIND |
| ---: | --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| 42 | `react-arborist` | 4.0.1 | 5.2.0 | 1 | 3 | 3 | 0.2 | prod |
| 4 | `vite` | 8.3.8 | 8.4.1 | 0 | 1 | 1 | 0.1 | dev |
| 3 | `@tauri-apps/api` | 2.12.5 | 2.13.0 | 0 | 1 | 0 | 0.0 | prod |
| 3 | `@tauri-apps/cli` | 2.12.6 | 2.13.0 | 0 | 1 | 0 | 0.0 | dev |
| 1 | `@vitejs/plugin-react` | 6.3.0 | 6.3.1 | 0 | 0 | 1 | 0.1 | dev |
| 1 | `sharp` | 0.35.5 | 0.35.6 | 0 | 0 | 1 | 0.2 | dev |

<details>
<summary>最新の依存(10 件)</summary>

| PACKAGE | VERSION | KIND |
| --- | --- | --- |
| `@types/react` | 19.3.3 | dev |
| `@types/react-dom` | 19.3.0 | dev |
| `@xterm/addon-fit` | 0.11.0 | prod |
| `@xterm/addon-web-links` | 0.12.0 | prod |
| `react` | 19.3.1 | prod |
| `react-dnd` | 16.0.1 | prod |
| `react-dnd-html5-backend` | 16.0.1 | prod |
| `react-dom` | 19.3.1 | prod |
| `typescript` | 7.0.2 | dev |
| `xterm` | 5.3.0 | prod |

</details>

---

[dept](https://github.com/shiroinock/dept) で作成
