# 🚌 OCEAN EXPRESS NHA TRANG

## HỆ THỐNG QUẢN LÝ VẬN TẢI HÀNH KHÁCH VÀ ĐẶT VÉ XE TRỰC TUYẾN

> 🌊 OCEAN EXPRESS – NHA TRANG SHUTTLE SERVICE
>
> Kết nối hành trình – Nâng tầm trải nghiệm.

![NodeJS](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman)
![Render](https://img.shields.io/badge/Render-000000?style=for-the-badge&logo=render)
![Android](https://img.shields.io/badge/Android-3DDC84?style=for-the-badge&logo=android)

---

# 1. THÔNG TIN SINH VIÊN

| Nội dung | Thông tin |
|---|---|
| Họ và tên | Đỗ Trung Ngọc Bảo |
| Mã sinh viên | CD-CNTT18A05 |
| Lớp | CD-CNTT18A |
| Trường | Cao đẳng Kỹ thuật Công nghệ Nha Trang |
| Môn học | NodeJS và React Native |
| Bài thực hiện | FinalExam |
| Chủ đề | 15 |
| Tên dự án | OCEAN EXPRESS NHA TRANG |
| Năm thực hiện | 2026 |

---

# 2. GIỚI THIỆU DỰ ÁN

Ocean Express Nha Trang là hệ thống quản lý vận tải hành khách
và đặt vé xe trực tuyến.

Hệ thống tích hợp Website quản trị, ứng dụng Android,
RESTful API và MongoDB Atlas nhằm hỗ trợ quản lý dữ liệu
vận tải tập trung.

Dự án gồm ba vai trò:

- Admin: Quản trị hệ thống.
- Passenger: Đặt vé và quản lý vé cá nhân.
- Driver: Quản lý chuyến xe được phân công.

Giao diện được thiết kế theo phong cách hiện đại,
lấy cảm hứng từ biển Nha Trang.

---

# 3. LIÊN KẾT SẢN PHẨM

| Thành phần | Liên kết |
|---|---|
| Website | [Truy cập Website](https://ocean-express-nha-trang.onrender.com) |
| Backend | [API Health Check](https://ocean-express-nha-trang.onrender.com/api/health) |
| GitHub | [FinalExam](https://github.com/DoTrungNgocBao/FinalExam) |
| Android | [Tải APK Ocean Express](https://expo.dev/accounts/dotrungngocbao/projects/mobile/builds/3b8b7499-1cde-46dd-a8a6-fe09d94c5c7f) |
| Postman Collection | [Tải Collection](./postman/OceanExpress.postman_collection.json) |
| Postman Environment | [Tải Environment](./postman/OceanExpress.postman_environment.json) |
| Tài liệu kỹ thuật | [DOC.md](./DOC.md) |
| Hình ảnh minh chứng | [Screenshots](./screenshots) |
| Video demo | [Xem video trình diễn](https://drive.google.com/file/d/1FOFxUrY1Er2J28nPZ1giz-ZWszCfKUjG/view?usp=sharing) |

Hosting Render có thể cần thêm thời gian khởi động
khi truy cập lần đầu.

---

# 4. CÔNG NGHỆ SỬ DỤNG

| Thành phần | Công nghệ |
|---|---|
| Backend | NodeJS, ExpressJS |
| Database | MongoDB Atlas, Mongoose |
| Website | EJS, HTML, CSS, JavaScript |
| Mobile | React Native, Expo |
| Navigation | Stack Navigation, Tab Navigation |
| Xác thực | JWT, bcryptjs |
| API Client | Axios |
| Lưu Token | Expo SecureStore |
| Tính năng thiết bị | Expo Location, trạng thái mạng |
| Kiểm thử | Postman |
| Hosting | Render |
| Đóng gói Android | EAS Build |
| Quản lý mã nguồn | GitHub |

---

# 5. KIẾN TRÚC HỆ THỐNG

```mermaid
flowchart TD
    A[Website Admin] --> C[Express Backend]
    B[React Native Mobile] -->|HTTPS| C
    P[Postman] -->|HTTPS| C
    C --> D[Routes]
    D --> E[JWT và Middleware]
    E --> F[Controllers]
    F --> G[Mongoose Models]
    G --> H[(MongoDB Atlas)]
    F --> I[EJS Views]
```

Hệ thống sử dụng mô hình Client – Server và MVC.

- Models: Định nghĩa cấu trúc dữ liệu.
- Views: Hiển thị giao diện Website.
- Controllers: Xử lý nghiệp vụ.
- Routes: Định nghĩa REST API.
- Middleware: Xác thực, phân quyền và xử lý truy cập.

---

# 6. CẤU TRÚC THƯ MỤC

```text
FinalExam/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── public/
│   ├── routes/
│   ├── scripts/
│   ├── views/
│   ├── .env.example
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── mobile/
│   ├── assets/
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── app.json
│   ├── eas.json
│   ├── index.js
│   └── package.json
├── postman/
│   ├── OceanExpress.postman_collection.json
│   └── OceanExpress.postman_environment.json
├── screenshots/
├── .gitignore
├── DOC.md
└── README.md
```

Không đưa file .env, node_modules, JWT_SECRET
hoặc thông tin kết nối MongoDB riêng tư lên GitHub.

---

# 7. CƠ SỞ DỮ LIỆU

Tên Database: oceanexpress.

Hệ thống gồm 5 Collection nghiệp vụ
và 1 Collection tài khoản.

| Collection | Chức năng |
|---|---|
| users | Quản lý tài khoản |
| routes | Quản lý tuyến xe |
| stops | Quản lý điểm đón |
| vehicles | Quản lý phương tiện |
| trips | Quản lý chuyến xe |
| bookings | Quản lý vé |

```mermaid
erDiagram
    USERS ||--o{ BOOKINGS : places
    USERS ||--o{ TRIPS : drives
    ROUTES ||--o{ STOPS : contains
    ROUTES ||--o{ TRIPS : schedules
    VEHICLES ||--o{ TRIPS : assigned
    TRIPS ||--o{ BOOKINGS : receives
    STOPS ||--o{ BOOKINGS : pickup
```

Chi tiết Schema, kiểu dữ liệu và quan hệ
được trình bày trong [DOC.md](./DOC.md).

---

# 8. CHỨC NĂNG WEBSITE QUẢN TRỊ

Website gồm 8 nhóm trang chức năng,
không tính trang đăng nhập.

| Trang | Chức năng |
|---|---|
| Dashboard | Thống kê và tổng quan hệ thống |
| Tuyến xe | Thêm, sửa, xóa, tìm kiếm tuyến |
| Điểm đón | Quản lý điểm đón theo tuyến |
| Phương tiện | Quản lý biển số và sức chứa |
| Tài xế | Quản lý tài khoản và phân công |
| Chuyến xe | Quản lý lịch trình và trạng thái |
| Hành khách | Theo dõi tài khoản hành khách |
| Vé xe | Theo dõi thông tin và trạng thái vé |

Website hỗ trợ xác thực Admin,
kiểm tra dữ liệu, tìm kiếm và lọc.

---

# 9. CHỨC NĂNG MOBILE

## 9.1. Hành khách

- Đăng ký và đăng nhập.
- Xem danh sách chuyến xe.
- Xem chi tiết tuyến và lịch trình.
- Xem số ghế còn trống.
- Chọn điểm đón và số lượng ghế.
- Đặt vé trực tuyến.
- Xem vé cá nhân.
- Cập nhật điểm đón.
- Hủy vé theo điều kiện nghiệp vụ.
- Cập nhật hồ sơ.
- Sử dụng GPS.
- Đăng xuất.

## 9.2. Tài xế

- Đăng nhập.
- Xem chuyến được phân công.
- Xem thông tin phương tiện.
- Xem danh sách hành khách.
- Xác nhận hành khách lên xe.
- Cập nhật trạng thái khởi hành.
- Hoàn thành vé.
- Hoàn thành chuyến.
- Đăng xuất.

## 9.3. Quản trị viên trên Android

- Đăng nhập bằng cùng tài khoản Admin trên Website.
- Xem tổng quan tuyến đường, điểm đón, phương tiện, tài xế, chuyến xe và vé từ REST API.
- Làm mới thống kê, xem hồ sơ và đăng xuất.
- Các thao tác quản trị chi tiết vẫn thực hiện trên Website.

## 9.4. Kỹ thuật React Native

- Component, Props và State.
- useState, useEffect, useCallback.
- Stack Navigation và Tab Navigation.
- Axios API Service.
- SecureStore.
- GPS và trạng thái mạng.
- Loading, Empty và Error State.
- Kết nối API qua HTTPS.

---

# 10. DANH SÁCH RESTFUL API

Base URL:

https://ocean-express-nha-trang.onrender.com

Backend gồm 38 REST API nghiệp vụ và xác thực,
cùng 1 API kiểm tra máy chủ.

## Authentication – 5 API

| Method | Endpoint |
|---|---|
| POST | /api/auth/register |
| POST | /api/auth/login |
| GET | /api/auth/profile |
| PUT | /api/auth/profile |
| GET | /api/auth/admin-check |

## Routes – 5 API

| Method | Endpoint |
|---|---|
| GET | /api/routes |
| GET | /api/routes/:id |
| POST | /api/routes |
| PUT | /api/routes/:id |
| DELETE | /api/routes/:id |

## Stops – 5 API

| Method | Endpoint |
|---|---|
| GET | /api/stops |
| GET | /api/stops/:id |
| POST | /api/stops |
| PUT | /api/stops/:id |
| DELETE | /api/stops/:id |

## Vehicles – 5 API

| Method | Endpoint |
|---|---|
| GET | /api/vehicles |
| GET | /api/vehicles/:id |
| POST | /api/vehicles |
| PUT | /api/vehicles/:id |
| DELETE | /api/vehicles/:id |

## Drivers – 5 API

| Method | Endpoint |
|---|---|
| GET | /api/drivers |
| GET | /api/drivers/:id |
| POST | /api/drivers |
| PUT | /api/drivers/:id |
| DELETE | /api/drivers/:id |

## Trips – 6 API

| Method | Endpoint |
|---|---|
| GET | /api/trips |
| GET | /api/trips/:id |
| POST | /api/trips |
| PUT | /api/trips/:id |
| PUT | /api/trips/:id/status |
| DELETE | /api/trips/:id |

## Bookings – 7 API

| Method | Endpoint |
|---|---|
| GET | /api/bookings |
| GET | /api/bookings/:id |
| POST | /api/bookings |
| PUT | /api/bookings/:id |
| DELETE | /api/bookings/:id |
| PUT | /api/bookings/:id/board |
| PUT | /api/bookings/:id/complete |

## Health Check – 1 API

| Method | Endpoint |
|---|---|
| GET | /api/health |

**Tổng cộng: 39 cặp HTTP Method và Endpoint.**

---

# 11. XÁC THỰC VÀ BẢO MẬT

- Xác thực bằng JWT Bearer Token.
- Băm mật khẩu bằng bcryptjs.
- Kiểm tra thời hạn Token.
- Kiểm tra trạng thái tài khoản.
- Phân quyền Admin, Passenger và Driver.
- Kiểm tra quyền sở hữu vé.
- Kiểm tra quyền quản lý chuyến.
- Kiểm tra ObjectId và dữ liệu đầu vào.
- Sử dụng HTTPS.
- Quản lý bí mật bằng biến môi trường.

| HTTP | Ý nghĩa |
|---|---|
| 200 | Thành công |
| 201 | Tạo dữ liệu thành công |
| 400 | Dữ liệu không hợp lệ |
| 401 | Chưa xác thực |
| 403 | Không có quyền |
| 404 | Không tìm thấy |
| 409 | Xung đột dữ liệu |
| 500 | Lỗi máy chủ |

---

# 12. QUY TRÌNH NGHIỆP VỤ

```mermaid
flowchart TD
    A[Đăng nhập] --> B[Chọn chuyến]
    B --> C[Chọn điểm đón]
    C --> D[Nhập số ghế]
    D --> E{Dữ liệu hợp lệ}
    E -->|Không| F[Thông báo lỗi]
    E -->|Có| G[Giữ số ghế]
    G --> H[Tính tổng tiền]
    H --> I[Tạo vé]
    I --> J[Hiển thị kết quả]
```

Công thức:

- Tổng tiền = Giá vé × Số lượng ghế.
- Ghế còn trống = capacity - bookedSeats.

Backend giữ ghế bằng thao tác cập nhật có điều kiện,
hoàn trả ghế nếu tạo vé thất bại hoặc hủy vé hợp lệ.

## Trạng thái chuyến

```mermaid
stateDiagram-v2
    [*] --> scheduled
    scheduled --> departed
    departed --> completed
    scheduled --> cancelled
```

## Trạng thái vé

```mermaid
stateDiagram-v2
    [*] --> confirmed
    confirmed --> boarded
    boarded --> completed
    confirmed --> cancelled
```

---

# 13. KIỂM THỬ POSTMAN

## 13.1. Kết quả kiểm thử cơ bản

| STT | Request | Method | HTTP | Kết quả |
|---|---|---|---|---|
| 01 | Login Admin | POST | 200 | PASS |
| 02 | Get Routes | GET | 200 | PASS |
| 03 | Get Stops | GET | 200 | PASS |
| 04 | Get Vehicles | GET | 200 | PASS |
| 05 | Get Drivers | GET | 200 | PASS |
| 06 | Get Trips | GET | 200 | PASS |
| 07 | Get Bookings | GET | 200 | PASS |
| 08 | Create Route | POST | 201 | PASS |
| 09 | Update Route | PUT | 200 | PASS |
| 10 | Delete Route | DELETE | 200 | PASS |
| 11 | Login Passenger | POST | 200 | PASS |
| 12 | Get Profile | GET | 200 | PASS |
| 13 | Update Profile | PUT | 200 | PASS |
| 14 | Create Booking | POST | 201 | PASS |
| 15 | Cancel Booking | DELETE | 200 | PASS |
| 16 | Get Booking Detail | GET | 200 | PASS |
| 17 | Unauthorized Access | GET | 401 | PASS |
| 18 | Forbidden Access | GET | 403 | PASS |
| 19 | Invalid ID | GET | 400 | PASS |
| 20 | Invalid Input | POST | 400 | PASS |
| 21 | Booking Ownership | GET | 403 | PASS |

### Tổng hợp

- 21 Request kiểm thử cơ bản.
- 15 cặp Method và Endpoint khác nhau.
- 21/21 Request đạt theo kết quả thực hành ghi nhận.
- Tỷ lệ đạt của nhóm kiểm thử cơ bản: 100%.

Kết quả trên không đại diện cho toàn bộ 38 REST API.

## 13.2. Kiểm thử tài xế

| Chức năng | Method | Endpoint |
|---|---|---|
| Đăng nhập | POST | /api/auth/login |
| Xem chuyến | GET | /api/trips |
| Xem vé | GET | /api/bookings |
| Xác nhận lên xe | PUT | /api/bookings/:id/board |
| Khởi hành | PUT | /api/trips/:id/status |
| Hoàn thành vé | PUT | /api/bookings/:id/complete |
| Hoàn thành chuyến | PUT | /api/trips/:id/status |

Sử dụng Token Driver và chuyến xe được phân công.

## 13.3. Kiểm thử dữ liệu không hợp lệ

POST /api/bookings

Authorization: Bearer {{passengerToken}}

```json
{
  "trip": "{{tripId}}",
  "pickupStop": "{{stopId}}",
  "quantity": -1,
  "note": "Kiem thu du lieu khong hop le"
}
```

**Kết quả: PASS – HTTP 400 Bad Request.**

## 13.4. Kiểm thử bổ sung

| Nội dung | Kết quả hoặc tiêu chí |
|---|---|
| Đặt số ghế âm | PASS – HTTP 400 |
| Truy cập vé người khác | PASS – HTTP 403 |
| Đặt vượt sức chứa | Backend phải từ chối |
| Token hết hạn | HTTP 401 |
| Đặt vé đồng thời | Không vượt sức chứa |
| Tài xế truy cập sai chuyến | Backend phải từ chối |
| Mất kết nối mạng | Hiển thị thông báo lỗi |
| Hủy vé hợp lệ | Hoàn trả số ghế |

Các trường hợp chưa có kết quả thực tế được trình bày
dưới dạng tiêu chí kiểm thử, không tự động đánh dấu PASS.

## 13.5. Tài nguyên Postman

- [Collection](./postman/OceanExpress.postman_collection.json)
- [Environment](./postman/OceanExpress.postman_environment.json)
- [Hình ảnh kiểm thử](./screenshots)

Biến môi trường gồm:

- baseUrl
- adminEmail, adminPassword
- passengerEmail, passengerPassword
- driverEmail, driverPassword

Token và ID được quản lý bằng Collection Variables
theo Scripts của từng Request.

---

# 14. KIỂM THỬ TÍCH HỢP

| Nội dung | Kết quả hoặc minh chứng |
|---|---|
| Backend kết nối MongoDB | Đã kết nối |
| API Health Check | PASS |
| Đăng nhập Website | PASS |
| Cùng tài khoản Admin trên Website và Android | Đã chạy thử trên Expo; kiểm tra lại trên APK mới |
| Dashboard | PASS |
| Mobile đặt vé | Đã thực hiện |
| Website nhận dữ liệu từ Mobile | Đối chiếu minh chứng |
| Website tạo chuyến, Mobile tải dữ liệu | Đối chiếu minh chứng |
| Hủy vé | Đã kiểm thử |
| GPS | Hình ảnh minh chứng |
| Mất kết nối mạng | Hình ảnh minh chứng |
| APK Android | Đã đóng gói và cài đặt |

---

# 15. HƯỚNG DẪN CÀI ĐẶT

## 15.1. Backend

```bash
git clone https://github.com/DoTrungNgocBao/FinalExam.git
cd FinalExam/backend
npm install
```

Tạo file .env từ .env.example:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/oceanexpress
JWT_SECRET=REPLACE_WITH_YOUR_PRIVATE_SECRET
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

Khởi động:

```bash
npm start
```

Truy cập:

http://localhost:3000

Cần cấu hình MongoDB và dữ liệu tài khoản phù hợp
khi chạy trên máy cá nhân.

## 15.2. Mobile

Tại thư mục FinalExam:

```bash
cd mobile
npm install
npx expo start
```

Nếu cần sử dụng Tunnel:

```bash
npx expo start --tunnel --clear
```

Quét mã QR bằng Expo Go tương thích.

API được cấu hình tại:

```text
mobile/services/api.js
```

## 15.3. Android APK

[Tải APK Ocean Express](https://expo.dev/accounts/dotrungngocbao/projects/mobile/builds/3b8b7499-1cde-46dd-a8a6-fe09d94c5c7f)

Cài đặt APK trên thiết bị Android,
kết nối Internet và đăng nhập tài khoản kiểm thử.

Lệnh đóng gói:

```bash
eas build --platform android --profile preview
```

---

# 16. TÀI KHOẢN KIỂM THỬ GIẢNG VIÊN

Hệ thống cung cấp 4 tài khoản thuộc 3 vai trò.

| Tài khoản | Email | Mật khẩu | Role |
|---|---|---|---|
| Admin | gbao2984@gmail.com | dtnbdnn29804 | admin |
| Passenger | rahlanthien24@gmail.com | dtnbdnn29804 | passenger |
| Driver | dotrungngocbao@gmail.com | dtnbdnn29804 | driver |
| Passenger Test 02 | dtnbdnn2@gmail.com | dtnbdnn29804 | passenger |

## Phân quyền sử dụng

| Tài khoản | Website | Mobile | Postman |
|---|---|---|---|
| Admin | Có | Có | Có |
| Passenger | Không | Có | Có |
| Driver | Không | Có | Có |
| Passenger Test 02 | Không | Có | Có |

Tài khoản Passenger Test 02 được sử dụng
để kiểm thử quyền sở hữu vé.

Các tài khoản trên chỉ phục vụ kiểm thử dự án.

Không sử dụng mật khẩu cá nhân, không xóa tài khoản
quản trị và chỉ thao tác trên dữ liệu thử nghiệm.

Tài xế cần được phân công chuyến trước khi kiểm thử.

---

# 17. HƯỚNG DẪN GIẢNG VIÊN KIỂM THỬ

## Website

1. Truy cập Website Render.
2. Đăng nhập Admin.
3. Kiểm tra Dashboard.
4. Kiểm tra quản lý tuyến, điểm đón, xe và tài xế.
5. Kiểm tra chuyến xe, hành khách và vé.

## Mobile

1. Tải và cài đặt APK.
2. Đăng nhập Passenger.
3. Chọn chuyến và đặt vé.
4. Kiểm tra vé cá nhân.
5. Cập nhật điểm đón hoặc hủy vé.
6. Đăng nhập Driver.
7. Kiểm tra chuyến được phân công.
8. Xác nhận hành khách lên xe.
9. Kiểm tra đồng bộ với Website.
10. Đăng nhập Admin bằng cùng tài khoản Website, xem Dashboard và hồ sơ trên Android.

## Postman

1. Import Collection và Environment.
2. Chọn Environment Ocean Express.
3. Kiểm tra baseUrl và thông tin tài khoản.
4. Chạy Request đăng nhập.
5. Kiểm tra Token được lưu.
6. Sử dụng ID chuyến, điểm đón và vé hợp lệ.
7. Chạy các Request nghiệp vụ.
8. Kiểm tra HTTP Status và Test Results.

---

# 18. ĐỐI CHIẾU YÊU CẦU GIẢNG VIÊN

| Yêu cầu | Nội dung thực hiện |
|---|---|
| Backend NodeJS | NodeJS và ExpressJS |
| MVC | Models, Views, Controllers, Routes |
| Tối thiểu 3 Collection nghiệp vụ | 5 Collection |
| Tối thiểu 15 REST API | 38 API nghiệp vụ và xác thực |
| CRUD | Quản lý dữ liệu vận tải |
| Tìm kiếm và lọc | Website và API |
| Xác thực | JWT |
| Phân quyền | 3 vai trò |
| Tối thiểu 5 trang Web | 8 nhóm trang |
| Tối thiểu 5 màn hình Mobile | Các màn hình Passenger, Driver và Admin |
| Đăng nhập cùng tài khoản trên hai nền tảng | Admin trên Website và Android |
| Component, Props, State, Hooks | React Native |
| Navigation | Stack và Tab |
| API Service | mobile/services/api.js |
| Tính năng thiết bị | GPS và trạng thái mạng |
| Loading, Empty, Error | Xử lý trạng thái giao diện |
| Đồng bộ dữ liệu | Website, Mobile, MongoDB |
| Postman | Collection và Environment |
| HTTPS | Render |
| APK Android | EAS Build |
| Quản lý mã nguồn | GitHub |
| Tài liệu | README.md và DOC.md |
| Hình ảnh | screenshots |
| Video | [Video demo](https://drive.google.com/file/d/1FOFxUrY1Er2J28nPZ1giz-ZWszCfKUjG/view?usp=sharing) |
| Tài khoản kiểm thử | 4 tài khoản |

---

# 19. VIDEO DEMO

🎬 [XEM VIDEO DEMO OCEAN EXPRESS NHA TRANG](https://drive.google.com/file/d/1FOFxUrY1Er2J28nPZ1giz-ZWszCfKUjG/view?usp=sharing)

Video phục vụ giới thiệu và nghiệm thu dự án,
bao gồm Website, Mobile, Backend và các nghiệp vụ
quản lý vận tải, đặt vé trực tuyến.

---

# 20. HÌNH ẢNH MINH CHỨNG

Các ảnh được hiển thị trực tiếp theo nhóm chức năng.


## 20.1. Postman


### 01 – Đăng nhập Admin

![01](./screenshots/01_Postman_LoginAdmin.png)

**Mô tả:** Đăng nhập quản trị viên qua API xác thực.

---

### 02 – Đăng ký

![02](./screenshots/02_Postman_Register.png)

**Mô tả:** Gửi dữ liệu đăng ký tài khoản hành khách.

---

### 03 – Xem hồ sơ

![03](./screenshots/03_Postman_GetProfile.png)

**Mô tả:** Truy xuất hồ sơ của tài khoản đã xác thực.

---

### 04 – Kiểm thử phân quyền Admin (403 Forbidden)

![04](./screenshots/04_Postman_AdminCheck.png)

**Mô tả:** Kiểm tra từ chối truy cập chức năng Admin khi không đủ quyền (403 Forbidden).

---

### Ảnh 05 – Đăng nhập tài khoản hành khách thành công (200 OK)

![05](./screenshots/05_Postman_Forbidden.png)

**Mô tả:** Đăng nhập hành khách thành công (200 OK).

---

### 06 – Tạo tuyến

![06](./screenshots/06_Postman_CreateRoute.png)

**Mô tả:** Gửi dữ liệu tạo tuyến xe mới.

---

### 07 – Danh sách tuyến

![07](./screenshots/07_Postman_GetRoutes.png)

**Mô tả:** Truy xuất danh sách tuyến xe.

---

### 08 – Tìm kiếm tuyến

![08](./screenshots/08_Postman_SearchRoutes.png)

**Mô tả:** Tìm kiếm tuyến theo điều kiện truy vấn.

---

### 09 – Tạo điểm đón

![09](./screenshots/09_Postman_CreateStop.png)

**Mô tả:** Tạo điểm đón thuộc tuyến xe.

---

### 10 – Danh sách điểm đón

![10](./screenshots/10_Postman_GetStops.png)

**Mô tả:** Truy xuất danh sách điểm đón.

---

### 11 – Tạo phương tiện

![11](./screenshots/11_Postman_CreateVehicle.png)

**Mô tả:** Tạo phương tiện và thông tin sức chứa.

---

### 12 – Danh sách phương tiện

![12](./screenshots/12_Postman_GetVehicles.png)

**Mô tả:** Truy xuất danh sách phương tiện.

---

### 13 – Lọc phương tiện

![13](./screenshots/13_Postman_FilterVehicles.png)

**Mô tả:** Lọc phương tiện theo điều kiện.

---

### 14 – Tạo tài xế

![14](./screenshots/14_Postman_CreateDriver.png)

**Mô tả:** Tạo tài khoản tài xế.

---

### 15 – Danh sách tài xế

![15](./screenshots/15_Postman_GetDrivers.png)

**Mô tả:** Truy xuất danh sách tài xế.

---

### 16 – Tìm kiếm tài xế

![16](./screenshots/16_Postman_SearchDrivers.png)

**Mô tả:** Tìm kiếm tài xế.

---

### 17 – Tạo chuyến

![17](./screenshots/17_Postman_CreateTrip.png)

**Mô tả:** Tạo chuyến xe theo lịch trình.

---

### 18 – Danh sách chuyến

![18](./screenshots/18_Postman_GetTrips.png)

**Mô tả:** Truy xuất danh sách chuyến xe.

---

### 19 – Xung đột chuyến

![19](./screenshots/19_Postman_TripConflict.png)

**Mô tả:** Kiểm tra xử lý xung đột lịch chuyến.

---

### 20 – Tạo vé

![20](./screenshots/20_Postman_CreateBooking.png)

**Mô tả:** Gửi yêu cầu đặt vé cho chuyến xe.

---

### 21 – Danh sách vé

![21](./screenshots/21_Postman_GetBookings.png)

**Mô tả:** Truy xuất danh sách vé theo quyền truy cập.

---

### 22 – Số ghế còn trống

![22](./screenshots/22_Postman_AvailableSeats.png)

**Mô tả:** Kiểm tra thông tin số ghế còn trống.

---

### 23 – Cập nhật vé

![23](./screenshots/23_Postman_UpdateBooking.png)

**Mô tả:** Cập nhật thông tin vé.

---

### 24 – Hủy vé

![24](./screenshots/24_Postman_CancelBooking.png)

**Mô tả:** Gửi yêu cầu hủy vé.

---

### 25 – Xác nhận lên xe

![25](./screenshots/25_Postman_BoardBooking.png)

**Mô tả:** Kiểm tra nghiệp vụ xác nhận hành khách lên xe.

---


## 20.2. Website quản trị


### 26 – Đăng nhập

![26](./screenshots/26_Web_Login.png)

**Mô tả:** Trang đăng nhập quản trị Website.

---

### 27 – Dashboard

![27](./screenshots/27_Web_Dashboard.png)

**Mô tả:** Trang tổng quan và thống kê hệ thống.

---

### 28 – Quản lý tuyến

![28](./screenshots/28_Web_Routes.png)

**Mô tả:** Giao diện quản lý, tìm kiếm và thao tác tuyến xe.

---

### 29 – Quản lý phương tiện

![29](./screenshots/29_Web_Vehicles.png)

**Mô tả:** Giao diện quản lý phương tiện và sức chứa.

---

### 30 – Quản lý chuyến

![30](./screenshots/30_Web_Trips.png)

**Mô tả:** Giao diện quản lý lịch trình chuyến xe.

---

### Ảnh 31 – Giao diện quản lý tài xế

![31](./screenshots/31_Web_Bookings.png)

**Mô tả:** Giao diện danh sách tài xế, tìm kiếm, lọc và thao tác quản lý.

---

### 31A – Quản lý hành khách

![31A](./screenshots/%E1%BA%A2nh%2031A%20%E2%80%93%20Qu%E1%BA%A3n%20l%C3%BD%20h%C3%A0nh%20kh%C3%A1ch.png)

**Mô tả:** Giao diện quản lý tài khoản hành khách trên Website.

---


## 20.3. MongoDB Atlas


### Minh chứng bổ sung – MongoDB Atlas

![MongoDB](./screenshots/32_MongoDB_Atlas.png)

**Mô tả:** Minh chứng cơ sở dữ liệu MongoDB Atlas.

---


## 20.4. Mobile Passenger


### 32 – Đăng nhập

![32](./screenshots/32_Mobile_Login.png)

**Mô tả:** Màn hình đăng nhập ứng dụng hành khách.

---

### 33 – Trang chủ

![33](./screenshots/33_Mobile_Home.png)

**Mô tả:** Trang chủ ứng dụng hành khách.

---

### 33A – Đăng nhập bổ sung

![33 Login](./screenshots/33_Mobile_Login.png)

**Mô tả:** Màn hình đăng nhập bổ sung của ứng dụng.

---

### 34 – Trang chủ ứng dụng

![34](./screenshots/34_Mobile_Home.png)

**Mô tả:** Giao diện trang chủ và các chức năng dành cho hành khách.

---

### 35 – Danh sách chuyến

![35](./screenshots/35_Mobile_Trips.png)

**Mô tả:** Danh sách chuyến xe để hành khách lựa chọn.

---

### 36 – Chi tiết chuyến

![36](./screenshots/36_Mobile_TripDetail.png)

**Mô tả:** Thông tin chi tiết chuyến xe và lịch trình.

---

### 37 – Đặt vé

![37](./screenshots/37_Mobile_Booking.png)

**Mô tả:** Biểu mẫu đặt vé, chọn điểm đón và số ghế.

---

### 38 – Đặt vé thành công

![38](./screenshots/38_Mobile_BookingSuccess.png)

**Mô tả:** Thông báo đặt vé thành công.

---

### 39 – Vé cá nhân

![39](./screenshots/39_Mobile_MyTickets.png)

**Mô tả:** Danh sách vé của tài khoản hành khách.

---

### 40 – Hủy vé

![40](./screenshots/40_Mobile_CancelTicket.png)

**Mô tả:** Minh chứng thao tác hủy vé cá nhân.

---

### 40A – Cập nhật điểm đón

![40A](./screenshots/40A_Mobile_UpdatePickup.png)

**Mô tả:** Giao diện cập nhật điểm đón của vé.

---

### 41 – Hồ sơ

![41](./screenshots/41_Mobile_Profile.png)

**Mô tả:** Màn hình thông tin tài khoản hành khách.

---


## 20.5. Mobile Driver


### 42 – Giao diện tài xế

![42](./screenshots/42_Mobile_Driver.png)

**Mô tả:** Giao diện chức năng dành cho tài xế.

---

### Ảnh 43 – Quản lý chuyến xe được phân công và xác nhận khởi hành

![43](./screenshots/43_Mobile_Boarding.png)

**Mô tả:** Danh sách chuyến được phân công và nút xác nhận khởi hành.

---


## 20.6. Thiết bị và đồng bộ


### 44 – GPS

![44](./screenshots/44_Mobile_GPS.png)

**Mô tả:** Minh chứng sử dụng chức năng GPS trên thiết bị.

---

### Ảnh 45 – Kiểm thử xử lý mất kết nối mạng

![Kiểm thử lỗi mạng](./screenshots/45_Mobile_NetworkError.png)

**Mô tả:** Ứng dụng hiển thị lỗi kết nối và giữ giao diện hoạt động; không thoát bất ngờ.

---

### 46 – Đồng bộ Website và Mobile

![46](./screenshots/46_Web_Mobile_Sync.png)

**Mô tả:** Minh chứng đối chiếu dữ liệu giữa Website và Mobile.

---


## 20.7. Đóng gói Android


### 47 – EAS Build

![47](./screenshots/47_EAS_BuildSuccess.png)

**Mô tả:** Minh chứng quá trình đóng gói Android bằng EAS Build.

---

### 48 – Tải APK

![48](./screenshots/48_APK_Download.png)

**Mô tả:** Màn hình tải tệp APK.

---

### 49 – Cài đặt APK

![49](./screenshots/49_APK_Installed.png)

**Mô tả:** Minh chứng cài đặt ứng dụng Android.

---

### 50 – Đăng nhập APK

![50](./screenshots/50_APK_Login.png)

**Mô tả:** Màn hình đăng nhập trên ứng dụng APK.

---

### 51 – Trang chủ APK

![51](./screenshots/51_APK_Home.png)

**Mô tả:** Trang chủ ứng dụng sau khi cài APK.

---

## 20.8. Quản trị viên trên Android

### Ảnh 52 – Dashboard quản trị viên

![Dashboard Admin](./screenshots/52_Mobile_Admin_Dashboard.png)

**Mô tả:** Màn hình tổng quan dành cho Admin, sử dụng dữ liệu từ REST API chung với Website.

---

### Ảnh 53 – Hồ sơ quản trị viên

![Hồ sơ Admin](./screenshots/53_Mobile_Admin_Profile.png)

**Mô tả:** Màn hình tài khoản và vai trò quản trị viên trên Android.

---

# 21. HẠN CHẾ VÀ HƯỚNG PHÁT TRIỂN

- Tích hợp thanh toán trực tuyến.
- Phát triển vé điện tử QR Code.
- Theo dõi phương tiện theo thời gian thực.
- Tích hợp bản đồ và thông báo chuyến.
- Mở rộng kiểm thử tự động và đồng thời.
- Phát hành trên Google Play và App Store.

---

# 22. TÀI LIỆU THAM KHẢO

- [NodeJS](https://nodejs.org/docs/latest/api/)
- [ExpressJS](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/docs/)
- [Mongoose](https://mongoosejs.com/docs/)
- [React Native](https://reactnative.dev/docs/getting-started)
- [React Navigation](https://reactnavigation.org/)
- [Expo](https://docs.expo.dev/)
- [Postman](https://learning.postman.com/)
- [Render](https://render.com/docs)
- [GitHub](https://docs.github.com/)

---

# 23. KẾT LUẬN

Dự án Ocean Express Nha Trang vận dụng kiến thức
NodeJS, ExpressJS, MongoDB và React Native để xây dựng
hệ thống quản lý vận tải và đặt vé trực tuyến.

Hệ thống tích hợp Website, Mobile, RESTful API,
xác thực JWT, phân quyền, kiểm thử Postman,
triển khai Render và đóng gói APK Android.

Dự án có tài liệu kỹ thuật, hình ảnh minh chứng,
video demo và tài khoản phục vụ giảng viên kiểm thử.

---

<div align="center">

# 👨‍💻 DEVELOPED BY

## ĐỖ TRUNG NGỌC BẢO

**CD-CNTT18A · CD-CNTT18A05**

**CHỦ ĐỀ 15 – FINAL EXAM 2026**

### 🚌 OCEAN EXPRESS NHA TRANG

**NODEJS × REACT NATIVE × MONGODB**

🌊 Kết nối hành trình – Nâng tầm trải nghiệm.

⭐ THANK YOU FOR VISITING MY PROJECT ⭐

</div>
