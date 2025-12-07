# Hướng Dẫn Deploy Contract Mới

## Vấn đề hiện tại:
Bạn đang gặp lỗi "TypeMismatch" vì:
1. Contract mới có struct `LotteryTicket` chưa được deploy
2. Đang dùng lottery object từ contract cũ với code mới

## Giải pháp:

### Bước 1: Deploy Contract Mới

Mở WSL terminal và chạy:

```bash
cd ~/pnk_lotery/contract/pnk_lotery

# Build contract
iota move build

# Publish contract
iota client publish --gas-budget 100000000
```

### Bước 2: Copy Package ID Mới

Sau khi deploy thành công, tìm dòng:
```
----- Transaction Effects ----
...
Published Objects:
  ┌──
  │ PackageID: 0xABCDEF...  <--- Copy cái này
```

### Bước 3: Cập Nhật Package ID

Mở file `lib/config.ts` và thay:
```typescript
export const DEVNET_PACKAGE_ID = "0x...CÁI_MỚI..."
```

### Bước 4: Xóa Lottery Object Cũ

1. Mở trình duyệt tại http://localhost:3000
2. Xóa phần `#0x...` ở URL (hash)
3. Hoặc bấm nút "Tạo lottery mới" ở cuối trang
4. Refresh trang (F5)

### Bước 5: Tạo Lottery Mới

1. Nhập số trúng thưởng (6 chữ số)
2. Bấm "Tạo Lottery"
3. Approve ở ví

### Bước 6: Test Tạo Ticket

1. Nhập số của bạn
2. Bấm "Tạo Ticket"  
3. Approve ở ví
4. Ticket sẽ xuất hiện trong "Vé Của Tôi"

---

## Nếu không muốn deploy mới:

Tôi có thể revert code về dùng function `play` cũ (không có ticket object).
Bạn có muốn không?
