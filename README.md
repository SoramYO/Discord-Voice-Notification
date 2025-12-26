# ThongBaoDiscord Bot

Một Discord bot cho phép chuyển đổi văn bản thành giọng nói (Text-to-Speech) tiếng Việt và phát trong kênh voice.

## 🎯 Tính Năng

- **Text-to-Speech Tiếng Việt**: Chuyển đổi văn bản sang giọng nói tự nhiên bằng tiếng Việt
- **Phát Âm Thanh**: Phát âm thanh trực tiếp trong kênh voice của Discord
- **Hàng Đợi Âm Thanh**: Quản lý hàng đợi phát nhạc để tránh trùng lặp
- **Hỗ Trợ Lệnh Prefix**: Sử dụng prefix `!` để điều khiển bot

## 📋 Yêu Cầu

- **Node.js**: v14.0.0 hoặc cao hơn
- **Python**: 3.7+ (cho gTTS)
- **FFmpeg**: Cần cài đặt để xử lý âm thanh
- **Discord Bot Token**: Tạo từ Discord Developer Portal

## 🚀 Cài Đặt & Cấu Hình

### Bước 1: Clone/Tải Project

```bash
cd ThongBaoDiscord
npm install
```

### Bước 2: Tạo Discord Bot

#### 2.1. Vào [Discord Developer Portal](https://discord.com/developers/applications)

#### 2.2. Tạo New Application
- Nhấp **New Application**
- Đặt tên ứng dụng (ví dụ: "ThongBaoBot")
- Chấp nhận điều khoản và tạo

#### 2.3. Tạo Bot Token
- Vào tab **Bot**
- Nhấp **Add Bot**
- Nhấp **Reset Token**
- **Copy Token** (lưu giữ bí mật, không chia sẻ)

#### 2.4. Bật Privileged Gateway Intents
Trong tab **Bot**, kéo xuống tìm **Privileged Gateway Intents** và bật các intents sau:

✅ **Presence Intent**
✅ **Server Members Intent**
✅ **Message Content Intent**

Nhấp **Save Changes**

### Bước 3: Cấu Hình OAuth2

- Vào tab **OAuth2** → **URL Generator**
- Chọn **Scopes**: `bot`
- Chọn **Permissions**:
  - ✅ Connect
  - ✅ Speak
  - ✅ View Channels
  - ✅ Read Messages

- Copy URL được tạo tự động ở cuối trang

### Bước 4: Cấu Hình Quyền Trên Server

1. Vào **Server Settings** → **Roles**
2. Tìm và chọn role của bot (tên trùng với tên application)
3. Vào tab **Voice Permissions** và bật:
   - ✅ **Connect**
   - ✅ **Speak**
   - ✅ **Use Voice Activity**
4. Nhấp **Save Changes**

### Bước 5: Mời Bot Vào Server

- Dán URL từ bước 3 vào trình duyệt
- Chọn server muốn thêm bot
- Xác nhận quyền

### Bước 6: Tạo File `.env`

Tạo file `.env` trong thư mục gốc project:

```env
DISCORD_TOKEN=your_bot_token_here
```

**Thay `your_bot_token_here` bằng token bạn đã copy từ bước 2.3**

### Bước 7: Chạy Bot

```bash
node bot.js
```

Bot sẽ hiển thị thông báo khi kết nối thành công:
```
Bot logged in as ThongBaoBot#1234
```

## 📝 Danh Sách Lệnh

| Lệnh | Mô Tả |
|------|-------|
| `!join` | Bot vào kênh voice hiện tại của bạn |
| `!leave` | Bot rời khỏi kênh voice |
| `!speak <text>` | Bot phát văn bản thành giọng nói |

### Ví Dụ Sử Dụng

```
!join                    # Bot tham gia kênh voice
!speak Xin chào bạn     # Bot nói "Xin chào bạn"
!leave                   # Bot rời kênh voice
```

## 🔧 Cấu Trúc Project

```
ThongBaoDiscord/
├── bot.js              # File chính của bot
├── package.json        # Thông tin dự án & dependencies
├── .env                # File cấu hình (KHÔNG commit)
└── README.md           # File hướng dẫn này
```

## 📦 Dependencies

- **discord.js**: Thư viện Discord API
- **@discordjs/voice**: Hỗ trợ kênh voice
- **gtts**: Google Text-to-Speech (Text -> Speech)
- **dotenv**: Quản lý biến môi trường
- **ffmpeg-static**: Xử lý âm thanh

## ⚠️ Lưu Ý Quan Trọng

- **Giữ bí mật Token**: Không bao giờ chia sẻ token trong public
- **File `.env`**: Thêm `.env` vào `.gitignore` nếu sử dụng Git
- **Quyền Bot**: Đảm bảo bot có quyền Connect và Speak trên kênh voice
- **FFmpeg**: Cần cài đặt FFmpeg trên máy để phát âm thanh

## 🐛 Khắc Phục Sự Cố

### Bot không kết nối được
- Kiểm tra token trong file `.env`
- Kiểm tra quyền của bot trên server

### Bot không phát được âm thanh
- Kiểm tra FFmpeg đã cài đặt
- Kiểm tra bot có quyền Speak trên kênh voice

### "Token is invalid"
- Reset token mới từ Developer Portal
- Cập nhật lại file `.env`

## 📄 License

ISC

## 👤 Tác Giả

Dự án này được tạo cho nhu cầu sử dụng Text-to-Speech trên Discord.

- **GitHub**: [SoramYO](https://github.com/SoramYO/)

---

**Cần hỗ trợ?** Kiểm tra các bước cài đặt lại hoặc liên hệ với [tác giả](https://github.com/SoramYO/).
