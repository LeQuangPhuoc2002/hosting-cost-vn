# Hosting cost comparison · So sánh chi phí hosting

A small offline Node.js calculator for two annual hosting quotes. No dependencies or network calls.

Nhập lần lượt giá năm đầu và giá gia hạn của A, rồi hai giá của B, cuối cùng là số năm. Dùng cùng đơn vị tiền và nhập giá đã gồm các khoản bắt buộc.

```sh
node cost.cjs 300000 950000 550000 650000 3
node test.cjs
```

Ví dụ sau ba năm A tốn 2.200.000 đ, B tốn 1.850.000 đ. B rẻ hơn 350.000 đ. Mô hình giả định trả từng năm và giá gia hạn cố định. Không áp dụng trực tiếp cho ưu đãi trả trước nhiều năm.

[Dùng phiên bản web của Gọn](https://gon-tien-ich.ph-c-4640.chatgpt.site/so-sanh-hosting/?ref=github). Trang web có liên kết tiếp thị AZDIGI và Gọn có thể nhận hoa hồng nếu bạn mua qua liên kết đó.
