# 🎰 PNK Lottery - IOTA Blockchain Lottery dApp

Một ứng dụng xổ số phi tập trung (dApp) được xây dựng trên IOTA blockchain, sử dụng Move smart contract và Next.js.

## 📋 Mục Lục

- [Giới Thiệu](#-giới-thiệu)
- [Tính Năng](#-tính-năng)
- [Công Nghệ Sử Dụng](#-công-nghệ-sử-dụng)
- [Cấu Trúc Dự Án](#-cấu-trúc-dự-án)
- [Hướng Dẫn Cài Đặt](#-hướng-dẫn-cài-đặt)
- [Hướng Dẫn Chạy](#-hướng-dẫn-chạy)
- [Smart Contract](#-smart-contract)
- [API Reference](#-api-reference)
- [License](#-license)

---

## 🎯 Giới Thiệu

**PNK Lottery** là một hệ thống xổ số trực tuyến trên blockchain IOTA, cho phép người chơi:
- Chọn số 6 chữ số (100000 - 999999)
- Tạo vé số trên blockchain
- Kiểm tra kết quả và nhận thưởng tự động

Mọi giao dịch đều minh bạch và được ghi lại trên blockchain.

---

## ✨ Tính Năng

| Tính Năng | Mô Tả |
|-----------|-------|
| 🔐 Kết nối ví | Hỗ trợ IOTA wallet thông qua dApp Kit |
| 🎫 Tạo vé số | Chọn 6 chữ số và tạo vé trên blockchain |
| 🏆 5 mức giải thưởng | Từ Giải Khuyến Khích đến Giải Đặc Biệt |
| 💰 Prize Pool | Quỹ thưởng được quản lý bởi smart contract |
| 📊 Tracking | Theo dõi số lượt chơi và số lượt thắng |
| ⚡ Real-time | Cập nhật kết quả ngay lập tức |

### Cơ Chế Giải Thưởng

| Số chữ số khớp | Giải | % Prize Pool |
|----------------|------|--------------|
| 6 chữ số | 🏆 Giải Đặc Biệt | 50% |
| 5 chữ số | 🥇 Giải Nhất | 30% |
| 4 chữ số | 🥈 Giải Nhì | 15% |
| 3 chữ số | 🥉 Giải Ba | 10% |
| 2 chữ số | 🎁 Giải Khuyến Khích | 5% |

> **Lưu ý:** Số được so khớp từ **phải sang trái** (hàng đơn vị trước).

---

## 🛠 Công Nghệ Sử Dụng

### Frontend
- **Next.js 16** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **Radix UI** - UI components

### Blockchain
- **IOTA Blockchain** - Layer 1 platform
- **Move Language** - Smart contract
- **@iota/dapp-kit** - Wallet connection
- **@iota/iota-sdk** - Blockchain interaction

### Development
- **ESLint** - Code linting
- **Turbopack** - Fast bundler

---

## 📁 Cấu Trúc Dự Án

```
pnk_lotery/
├── 📂 app/                          # Next.js App Router
│   ├── globals.css                  # Global styles
│   ├── layout.tsx                   # Root layout
│   └── page.tsx                     # Home page
│
├── 📂 components/                   # React Components
│   ├── LotteryGame.tsx              # 🎰 Main lottery game UI
│   ├── Provider.tsx                 # IOTA providers wrapper
│   ├── Wallet-connect.tsx           # Wallet connection button
│   └── sample.tsx                   # Sample component
│
├── 📂 contract/                     # Move Smart Contracts
│   └── pnk_lotery/
│       ├── Move.toml                # Move package config
│       ├── sources/
│       │   └── pnk_lotery.move      # 📜 Main contract code
│       └── build/                   # Compiled bytecode
│
├── 📂 hooks/                        # Custom React Hooks
│   └── useContract.ts               # 🔗 Contract interaction hook
│
├── 📂 lib/                          # Utilities & Config
│   └── config.ts                    # Network & Package IDs
│
├── 📂 scripts/                      # Build Scripts
│   ├── iota-deploy-wrapper.js       # Deploy script
│   └── iota-generate-prompt-wrapper.js
│
├── 📂 prompts/                      # AI prompts history
│
├── 📂 public/                       # Static assets
│
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── next.config.ts                   # Next.js config
├── tailwind.config.js               # Tailwind config
└── README.md                        # 📖 This file
```

---

## 🚀 Hướng Dẫn Cài Đặt

### Yêu Cầu Hệ Thống

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **IOTA CLI** (để deploy contract)
- **WSL/Linux** (recommended cho Windows)

### Bước 1: Clone Repository

```bash
git clone <repository-url>
cd pnk_lotery
```

### Bước 2: Cài Đặt Dependencies

```bash
npm install --legacy-peer-deps
```

> **Lưu ý:** Sử dụng `--legacy-peer-deps` vì có conflict giữa React 19 và một số packages.

### Bước 3: Cấu Hình IOTA CLI

```bash
# Cài đặt IOTA CLI (nếu chưa có)
cargo install --locked iota

# Tạo wallet mới
iota client new-address ed25519

# Chọn network devnet
iota client switch --env devnet

# Lấy test tokens
iota client faucet
```

### Bước 4: Deploy Smart Contract

```bash
# Tự động deploy và update config
npm run iota-deploy

# Hoặc deploy thủ công
cd contract/pnk_lotery
iota client publish --gas-budget 100000000
```

Sau khi deploy, copy **Package ID** và cập nhật vào `lib/config.ts`:

```typescript
export const DEVNET_PACKAGE_ID = "0x_YOUR_PACKAGE_ID_HERE"
```

---

## ▶️ Hướng Dẫn Chạy

### Development Mode

```bash
npm run dev
```

Mở trình duyệt tại: **http://localhost:3000**

### Production Build

```bash
npm run build
npm run start
```

### Lint Code

```bash
npm run lint
```

---

## 📜 Smart Contract

### Module: `pnk_lotery::contract`

#### Structs

```move
// Lottery game object
public struct PnkLotery has key {
    id: UID,
    owner: address,
    winning_number: u64,      // Số trúng thưởng (6 chữ số)
    prize_pool: Balance<IOTA>, // Quỹ thưởng
    total_plays: u64,         // Tổng lượt chơi
    total_wins: u64,          // Tổng lượt thắng
}

// Vé số của người chơi
public struct LotteryTicket has key {
    id: UID,
    lottery_id: ID,
    player: address,
    number: u64,              // Số đã chọn
    claimed: bool,            // Đã claim thưởng chưa
}
```

#### Entry Functions

| Function | Mô Tả | Params |
|----------|-------|--------|
| `create` | Tạo lottery mới | `winning_number: u64` |
| `create_lottery_and_ticket` | Tạo lottery + vé cùng lúc | `winning_number, player_number` |
| `create_ticket` | Tạo vé mới | `lottery, player_number` |
| `check_and_claim` | Kiểm tra và claim giải | `lottery, ticket` |
| `set_winning_number` | Đổi số trúng (owner only) | `lottery, new_number` |
| `add_to_prize_pool` | Nạp tiền vào quỹ | `lottery, payment` |
| `withdraw_prize_pool` | Rút quỹ (owner only) | `lottery, amount` |

#### Error Codes

| Code | Constant | Mô Tả |
|------|----------|-------|
| 1 | `E_INVALID_NUMBER` | Số không hợp lệ (không phải 6 chữ số) |
| 2 | `E_NOT_OWNER` | Không phải owner |
| 3 | `E_INSUFFICIENT_BALANCE` | Không đủ số dư |
| 4 | `E_INVALID_LOTTERY` | Lottery không hợp lệ |
| 5 | `E_ALREADY_CLAIMED` | Vé đã được claim |

---

## 🔗 API Reference

### useContract Hook

```typescript
import { useContract } from '@/hooks/useContract'

const { actions, state, objectId } = useContract()
```

#### Actions

| Method | Return | Mô Tả |
|--------|--------|-------|
| `createLotteryAndTicket(winningNumber, playerNumber)` | `Promise<{lotteryId, ticketId}>` | Tạo lottery + vé |
| `createTicket(playerNumber)` | `Promise<string>` | Tạo vé mới |
| `checkAndClaim(ticketId)` | `Promise<void>` | Claim giải thưởng |
| `setWinningNumber(newNumber)` | `Promise<void>` | Đổi số trúng |
| `clearObject()` | `void` | Reset lottery |

#### State

```typescript
interface ContractState {
    isLoading: boolean      // Đang xử lý
    isPending: boolean      // Đang chờ ký
    error: Error | null     // Lỗi nếu có
    hash: string | undefined // Transaction hash
}
```

---

## 🔧 Troubleshooting

### Lỗi "TypeMismatch"

```
CommandArgumentError { arg_idx: 0, kind: TypeMismatch }
```

**Nguyên nhân:** Contract chưa được deploy hoặc Package ID sai.

**Giải pháp:**
1. Redeploy contract: `npm run iota-deploy`
2. Update Package ID trong `lib/config.ts`

### Lỗi Peer Dependencies

```
npm error ERESOLVE could not resolve
```

**Giải pháp:**
```bash
npm install --legacy-peer-deps
```

### Lỗi PowerShell Execution Policy

```
running scripts is disabled on this system
```

**Giải pháp:** Chạy trong WSL hoặc CMD thay vì PowerShell.

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

MIT License - xem file [LICENSE](LICENSE) để biết thêm chi tiết.

---

## 👤 Author

**Thanh Duong**

---

## 🙏 Acknowledgments

- [IOTA Foundation](https://iota.org/)
- [Move Language](https://move-language.github.io/move/)
- [Next.js Team](https://nextjs.org/)
