# 🚌 OCEAN EXPRESS NHA TRANG

## HỆ THỐNG QUẢN LÝ VẬN TẢI HÀNH KHÁCH VÀ ĐẶT VÉ XE TRỰC TUYẾN

> 🌊 OCEAN EXPRESS – NHA TRANG SHUTTLE SERVICE  
> Kết nối hành trình – Nâng tầm trải nghiệm.

![NodeJS](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)
![Render](https://img.shields.io/badge/Render-000000?style=for-the-badge&logo=render&logoColor=white)
![Android](https://img.shields.io/badge/Android-3DDC84?style=for-the-badge&logo=android&logoColor=white)

---

# 1. THÔNG TIN SINH VIÊN

| Nội dung | Thông tin |
|---|---|
| Họ và tên | Đỗ Trung Ngọc Bảo |
| Mã sinh viên | CD-CNTT18A05 |
| Lớp | CD-CNTT18A |
| Trường | Cao đẳng Kỹ thuật Công nghệ Nha Trang |
| Môn học | NodeJS và React Native |
| Bài thực hiện | Dự án cuối môn – FinalExam |
| Tên đề tài | OCEAN EXPRESS NHA TRANG |
| Năm thực hiện | 2026 |

---

# 2. GIỚI THIỆU ĐỀ TÀI

Ocean Express Nha Trang là hệ thống quản lý vận tải hành khách và đặt vé xe trực tuyến, được xây dựng nhằm hỗ trợ quá trình quản lý tuyến xe, điểm đón, phương tiện, tài xế, chuyến xe và hành khách.

Hệ thống tích hợp Website quản trị và ứng dụng Mobile thông qua Backend RESTful API, sử dụng cơ sở dữ liệu MongoDB Atlas để lưu trữ và đồng bộ dữ liệu tập trung.

Dự án được thiết kế theo hướng hiện đại, chuyên nghiệp, lấy cảm hứng từ màu xanh đại dương và phong cách du lịch biển Nha Trang.

Hệ thống gồm ba nhóm người dùng chính:

- Admin – Quản trị viên.
- Passenger – Hành khách.
- Driver – Tài xế.

Mỗi nhóm người dùng được cấp quyền truy cập và sử dụng các chức năng phù hợp với vai trò của mình.

---

# 3. LIÊN KẾT SẢN PHẨM

| Sản phẩm | Liên kết |
|---|---|
| Website quản trị | [Truy cập Website](https://ocean-express-nha-trang.onrender.com) |
| RESTful API | [API Health Check](https://ocean-express-nha-trang.onrender.com/api/health) |
| GitHub Repository | [FinalExam](https://github.com/DoTrungNgocBao/FinalExam) |
| APK Android | [Tải ứng dụng Ocean Express](https://expo.dev/accounts/dotrungngocbao/projects/mobile/builds/5c1122e2-2c6b-4a10-a694-6fdec474f4b9) |
| Postman Collection | [OceanExpress.postman_collection.json](./postman/OceanExpress.postman_collection.json) |
| Tài liệu kỹ thuật | [DOC.md](./DOC.md) |
| Hình ảnh minh chứng | [Screenshots](./screenshots) |

### Base URL

`https://ocean-express-nha-trang.onrender.com`

### API Base URL

`https://ocean-express-nha-trang.onrender.com/api`

Lưu ý: Website sử dụng dịch vụ hosting Render nên lần truy cập đầu tiên có thể cần thêm thời gian để máy chủ khởi động.

---

# 4. MỤC TIÊU DỰ ÁN

- Vận dụng kiến thức lập trình NodeJS và ExpressJS.
- Xây dựng Backend theo mô hình MVC.
- Thiết kế RESTful API phục vụ Website và Mobile.
- Xây dựng cơ sở dữ liệu MongoDB có quan hệ tham chiếu giữa các Collection.
- Thực hiện các chức năng CRUD.
- Xây dựng hệ thống xác thực bằng JWT.
- Phân quyền người dùng theo vai trò.
- Kiểm tra dữ liệu đầu vào.
- Xử lý lỗi và trả về HTTP Status Code phù hợp.
- Xây dựng Website quản trị có giao diện responsive.
- Phát triển ứng dụng Mobile bằng React Native.
- Sử dụng Component, Props, State và Hooks.
- Tích hợp tính năng thiết bị di động.
- Đồng bộ dữ liệu giữa Website, Backend và Mobile.
- Kiểm thử API bằng Postman.
- Triển khai hệ thống lên môi trường Internet.
- Đóng gói ứng dụng thành APK Android.
- Quản lý mã nguồn bằng Git và GitHub.

---

# 5. CÔNG NGHỆ SỬ DỤNG

## 5.1. Backend

| Công nghệ | Mục đích |
|---|---|
| NodeJS | Môi trường chạy JavaScript phía máy chủ |
| ExpressJS | Xây dựng Website và RESTful API |
| Mongoose | Kết nối và thao tác MongoDB |
| JWT | Xác thực người dùng |
| bcryptjs | Băm và kiểm tra mật khẩu |
| dotenv | Quản lý biến môi trường |
| EJS | Xây dựng giao diện Website động |

## 5.2. Website

- HTML5.
- CSS3.
- JavaScript.
- EJS Template Engine.
- Responsive Web Design.

## 5.3. Mobile

- React Native.
- Expo.
- JavaScript.
- React Hooks.
- State Management.
- Component Architecture.
- Kết nối RESTful API.
- Theo dõi trạng thái mạng và sử dụng tính năng vị trí.

## 5.4. Database

- MongoDB.
- MongoDB Atlas.
- MongoDB Compass.
- Mongoose Schema.
- ObjectId Reference.

## 5.5. Công cụ phát triển và kiểm thử

- Visual Studio Code.
- Postman.
- Expo Go.
- EAS CLI.
- Git.
- GitHub.
- Render.

---

# 6. KIẾN TRÚC HỆ THỐNG

Hệ thống được xây dựng theo kiến trúc Client – Server.

- Website quản trị gửi yêu cầu đến Backend.
- Mobile gửi yêu cầu HTTP đến RESTful API.
- Backend thực hiện xác thực, phân quyền và xử lý nghiệp vụ.
- MongoDB Atlas lưu trữ dữ liệu tập trung.
- Backend trả kết quả về Website hoặc Mobile.

```mermaid
flowchart TD
    A[Admin Website] --> C[NodeJS Express Backend]
    B[React Native Mobile] -->|HTTPS REST API| C
    P[Postman] -->|HTTPS REST API| C
    C --> D[Authentication JWT]
    D --> E[Authorization Middleware]
    E --> F[Controllers]
    F --> G[Mongoose Models]
    G --> H[(MongoDB Atlas)]
```

## 6.1. Mô hình MVC

### Model

Định nghĩa cấu trúc dữ liệu, quy tắc kiểm tra dữ liệu và mối quan hệ giữa các Collection.

### View

Hiển thị giao diện Website quản trị bằng EJS, HTML và CSS.

### Controller

Tiếp nhận yêu cầu, xử lý nghiệp vụ, truy vấn cơ sở dữ liệu và trả về kết quả.

### Routes

Định nghĩa đường dẫn API, phương thức HTTP và điều hướng yêu cầu đến Controller tương ứng.

### Middleware

Thực hiện xác thực JWT, kiểm tra vai trò và bảo vệ các chức năng hệ thống.

---

# 7. CẤU TRÚC THƯ MỤC DỰ ÁN

```text
FinalExam/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── bookingController.js
│   │   ├── driverController.js
│   │   ├── routeController.js
│   │   ├── stopController.js
│   │   ├── tripController.js
│   │   ├── vehicleController.js
│   │   └── webController.js
│   │
│   ├── middleware/
│   │   └── auth.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Route.js
│   │   ├── Stop.js
│   │   ├── Vehicle.js
│   │   ├── Trip.js
│   │   └── Booking.js
│   │
│   ├── public/
│   │   ├── css/
│   │   │   └── style.css
│   │   └── images/
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── driverRoutes.js
│   │   ├── routeRoutes.js
│   │   ├── stopRoutes.js
│   │   ├── tripRoutes.js
│   │   ├── vehicleRoutes.js
│   │   └── webRoutes.js
│   │
│   ├── scripts/
│   ├── views/
│   ├── .env.example
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── mobile/
│   ├── assets/
│   │   └── ocean-icon.png
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── app.json
│   ├── eas.json
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
├── postman/
│   └── OceanExpress.postman_collection.json
│
├── screenshots/
├── .gitignore
├── DOC.md
└── README.md
```

File .env và node_modules chỉ tồn tại trong môi trường phát triển, không được đưa lên GitHub.

Các thư mục tài nguyên trống có thể không xuất hiện trong Repository vì Git không theo dõi thư mục trống.

---

# 8. THIẾT KẾ CƠ SỞ DỮ LIỆU

Hệ thống sử dụng cơ sở dữ liệu MongoDB:

`oceanexpress`

Bao gồm 6 Collection chính.

| STT | Collection | Chức năng |
|---|---|---|
| 1 | users | Quản lý tài khoản và vai trò |
| 2 | routes | Quản lý tuyến xe |
| 3 | stops | Quản lý điểm đón |
| 4 | vehicles | Quản lý phương tiện |
| 5 | trips | Quản lý chuyến xe |
| 6 | bookings | Quản lý vé hành khách |

## 8.1. Collection users

Lưu thông tin tài khoản của Admin, hành khách và tài xế.

| Trường | Ý nghĩa |
|---|---|
| _id | ID người dùng |
| fullname | Họ và tên |
| email | Email đăng nhập |
| phone | Số điện thoại |
| password | Mật khẩu đã băm |
| role | Vai trò |
| active | Trạng thái tài khoản |

## 8.2. Collection routes

| Trường | Ý nghĩa |
|---|---|
| _id | ID tuyến xe |
| code | Mã tuyến |
| name | Tên tuyến |
| origin | Điểm xuất phát |
| destination | Điểm đến |
| distance | Khoảng cách |
| duration | Thời gian dự kiến |
| price | Giá vé |
| active | Trạng thái hoạt động |

## 8.3. Collection stops

| Trường | Ý nghĩa |
|---|---|
| _id | ID điểm đón |
| route | Tuyến xe liên quan |
| name | Tên điểm đón |
| address | Địa chỉ |
| offsetMinutes | Thời gian chênh lệch so với giờ xuất phát |

## 8.4. Collection vehicles

| Trường | Ý nghĩa |
|---|---|
| _id | ID phương tiện |
| name | Tên phương tiện |
| plateNumber | Biển số xe |
| capacity | Sức chứa |

## 8.5. Collection trips

| Trường | Ý nghĩa |
|---|---|
| _id | ID chuyến xe |
| route | Tuyến xe |
| vehicle | Phương tiện |
| driver | Tài xế |
| departureTime | Thời gian khởi hành |
| arrivalTime | Thời gian đến |
| capacity | Tổng số ghế |
| bookedSeats | Số ghế đã đặt |
| price | Giá vé |
| status | Trạng thái chuyến |

## 8.6. Collection bookings

| Trường | Ý nghĩa |
|---|---|
| _id | ID vé |
| bookingCode | Mã vé |
| passenger | Hành khách |
| trip | Chuyến xe |
| pickupStop | Điểm đón |
| quantity | Số ghế đặt |
| totalPrice | Tổng tiền |
| status | Trạng thái vé |
| note | Ghi chú |
| boardedAt | Thời điểm lên xe |
| createdAt | Ngày tạo |
| updatedAt | Ngày cập nhật |

## 8.7. Sơ đồ quan hệ dữ liệu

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

Các bảng trong sơ đồ biểu diễn Collection và quan hệ tham chiếu trong MongoDB.

---

# 9. CHỨC NĂNG WEBSITE QUẢN TRỊ

## 9.1. Đăng nhập quản trị viên

- Nhập Email và mật khẩu.
- Kiểm tra thông tin tài khoản.
- Xác thực quyền Admin.
- Từ chối người dùng không hợp lệ.

## 9.2. Trang Dashboard

- Tổng quan hoạt động hệ thống.
- Thống kê dữ liệu vận tải.
- Theo dõi các thông tin quản lý.
- Điều hướng đến những chức năng chính.

## 9.3. Quản lý tuyến xe

- Hiển thị danh sách tuyến.
- Thêm tuyến mới.
- Cập nhật tuyến.
- Xóa tuyến theo điều kiện nghiệp vụ.
- Quản lý điểm xuất phát, điểm đến và giá vé.

## 9.4. Quản lý điểm đón

- Hiển thị thông tin điểm đón.
- Thêm và cập nhật điểm đón.
- Liên kết điểm đón với tuyến xe.
- Quản lý địa chỉ và thời gian đón.

## 9.5. Quản lý phương tiện

- Quản lý tên phương tiện.
- Quản lý biển số xe.
- Quản lý sức chứa.
- Thêm, cập nhật và xóa phương tiện theo điều kiện hệ thống.

## 9.6. Quản lý tài xế

- Quản lý tài khoản tài xế.
- Hiển thị thông tin tài xế.
- Phân công tài xế cho chuyến xe.
- Theo dõi trạng thái tài khoản.

## 9.7. Quản lý chuyến xe

- Tạo chuyến xe.
- Chọn tuyến xe.
- Chọn phương tiện.
- Phân công tài xế.
- Thiết lập thời gian khởi hành.
- Thiết lập thời gian đến.
- Thiết lập giá vé.
- Theo dõi số ghế đã đặt.
- Quản lý trạng thái chuyến xe.

## 9.8. Quản lý hành khách và vé

- Hiển thị thông tin hành khách.
- Theo dõi danh sách vé.
- Xem thông tin chuyến xe của vé.
- Theo dõi số lượng ghế.
- Theo dõi tổng tiền và trạng thái vé.

---

# 10. CHỨC NĂNG ỨNG DỤNG MOBILE

Ứng dụng Mobile được phát triển bằng React Native và Expo, hỗ trợ hành khách và tài xế.

## 10.1. Chức năng hành khách

- Đăng ký tài khoản.
- Đăng nhập.
- Xem thông tin chuyến xe.
- Xem tuyến đường và lịch trình.
- Xem số ghế còn trống.
- Chọn điểm đón.
- Chọn số lượng ghế.
- Đặt vé trực tuyến.
- Tính tổng tiền.
- Xem danh sách vé cá nhân.
- Xem chi tiết vé.
- Hủy vé theo điều kiện nghiệp vụ.
- Cập nhật thông tin cá nhân.
- Đăng xuất.

## 10.2. Chức năng tài xế

- Đăng nhập tài khoản tài xế.
- Xem chuyến xe được phân công.
- Xem thông tin phương tiện.
- Theo dõi danh sách hành khách.
- Xác nhận hành khách lên xe.
- Cập nhật trạng thái chuyến xe.
- Hoàn thành chuyến xe.
- Đăng xuất.

## 10.3. Kỹ thuật React Native

- Sử dụng Component để xây dựng giao diện.
- Sử dụng Props để truyền dữ liệu.
- Sử dụng State để quản lý trạng thái.
- Sử dụng Hooks để xử lý vòng đời và dữ liệu.
- Kết nối RESTful API qua HTTPS.
- Xử lý quá trình tải dữ liệu.
- Hiển thị thông báo lỗi.
- Xử lý trạng thái danh sách trống.
- Kiểm tra trạng thái kết nối mạng.
- Tích hợp tính năng vị trí thiết bị.
- Đồng bộ dữ liệu với Backend.

## 10.4. Đóng gói ứng dụng

Ứng dụng được đóng gói thành APK Android thông qua EAS Build.

- Tên ứng dụng: Ocean Express.
- Nền tảng: Android.
- Công nghệ: React Native và Expo.
- Logo: Ocean Express.
- Phiên bản: 1.0.1.

[Tải APK Android tại đây](https://expo.dev/accounts/dotrungngocbao/projects/mobile/builds/5c1122e2-2c6b-4a10-a694-6fdec474f4b9)

---

# 11. DANH SÁCH RESTFUL API

Base URL:

`https://ocean-express-nha-trang.onrender.com`

## 11.1. Authentication API

| Method | Endpoint | Chức năng |
|---|---|---|
| POST | /api/auth/register | Đăng ký |
| POST | /api/auth/login | Đăng nhập |
| GET | /api/auth/profile | Xem hồ sơ |
| PUT | /api/auth/profile | Cập nhật hồ sơ |

## 11.2. Route API

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/routes | Danh sách tuyến |
| POST | /api/routes | Tạo tuyến |
| PUT | /api/routes/:id | Cập nhật tuyến |
| DELETE | /api/routes/:id | Xóa tuyến |

## 11.3. Stop, Vehicle và Driver API

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/stops | Danh sách điểm đón |
| GET | /api/vehicles | Danh sách phương tiện |
| GET | /api/drivers | Danh sách tài xế |

## 11.4. Trip API

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/trips | Danh sách chuyến xe |
| PUT | /api/trips/:id/status | Cập nhật trạng thái chuyến |

## 11.5. Booking API

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/bookings | Danh sách vé |
| GET | /api/bookings/:id | Chi tiết vé |
| POST | /api/bookings | Tạo vé |
| PUT | /api/bookings/:id | Cập nhật thông tin vé |
| DELETE | /api/bookings/:id | Hủy vé |
| PUT | /api/bookings/:id/board | Xác nhận lên xe |
| PUT | /api/bookings/:id/complete | Hoàn thành vé |

## 11.6. Health Check API

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/health | Kiểm tra trạng thái Backend |

Các API được kiểm thử trực tiếp trong Postman được trình bày tại mục 16.

---

# 12. QUY TRÌNH XÁC THỰC VÀ PHÂN QUYỀN

Hệ thống sử dụng JWT để xác thực tài khoản và middleware để kiểm tra quyền truy cập.

```mermaid
flowchart TD
    A[Người dùng đăng nhập] --> B[Backend kiểm tra tài khoản]
    B --> C{Thông tin hợp lệ?}
    C -->|Không| D[Trả lỗi xác thực]
    C -->|Có| E[Tạo JWT Token]
    E --> F[Client gửi Bearer Token]
    F --> G[Middleware kiểm tra Token]
    G --> H{Đúng quyền truy cập?}
    H -->|Không| I[403 Forbidden]
    H -->|Có| J[Controller xử lý yêu cầu]
    J --> K[Trả dữ liệu]
```

## 12.1. Admin

- Quản lý dữ liệu toàn hệ thống.
- Quản lý tuyến xe, phương tiện và tài xế.
- Quản lý chuyến xe.
- Xem danh sách vé và hành khách.

## 12.2. Passenger

- Xem chuyến xe được phép đặt.
- Đặt vé.
- Xem và quản lý vé thuộc tài khoản của mình.
- Không được truy cập chức năng quản trị.

## 12.3. Driver

- Xem chuyến xe được phân công.
- Quản lý trạng thái chuyến theo quyền.
- Xác nhận hành khách lên xe.
- Không được truy cập trái phép dữ liệu của chuyến xe khác.

## 12.4. Authorization Header

```http
Authorization: Bearer {{accessToken}}
Content-Type: application/json
```

---

# 13. QUY TRÌNH ĐẶT VÉ

```mermaid
flowchart TD
    A[Hành khách đăng nhập] --> B[Chọn chuyến xe]
    B --> C[Chọn điểm đón]
    C --> D[Nhập số lượng ghế]
    D --> E[Backend kiểm tra dữ liệu]
    E --> F{Còn đủ ghế và hợp lệ?}
    F -->|Không| G[Thông báo lỗi]
    F -->|Có| H[Tính tổng tiền]
    H --> I[Tạo mã vé]
    I --> J[Lưu Booking vào MongoDB]
    J --> K[Cập nhật số ghế đã đặt]
    K --> L[Hiển thị kết quả đặt vé]
```

### Công thức tính tiền

Tổng tiền = Giá vé × Số lượng ghế.

Ví dụ:

- Giá vé: 70.000 VNĐ.
- Số lượng: 2 ghế.
- Tổng tiền: 140.000 VNĐ.

### Công thức tính ghế còn trống

Số ghế còn trống = Sức chứa − Số ghế đã đặt.

Khi hủy vé hợp lệ, hệ thống cập nhật lại số ghế đã đặt của chuyến xe.

---

# 14. QUẢN LÝ TRẠNG THÁI NGHIỆP VỤ

## 14.1. Trạng thái chuyến xe

| Trạng thái | Ý nghĩa |
|---|---|
| scheduled | Đã lên lịch |
| departed | Đã khởi hành |
| completed | Đã hoàn thành |
| cancelled | Đã hủy |

```mermaid
stateDiagram-v2
    [*] --> scheduled
    scheduled --> departed
    departed --> completed
    scheduled --> cancelled
    completed --> [*]
    cancelled --> [*]
```

## 14.2. Trạng thái vé

| Trạng thái | Ý nghĩa |
|---|---|
| confirmed | Đặt vé thành công |
| boarded | Hành khách đã lên xe |
| completed | Hoàn thành hành trình |
| cancelled | Vé đã hủy |

```mermaid
stateDiagram-v2
    [*] --> confirmed
    confirmed --> boarded
    boarded --> completed
    confirmed --> cancelled
    completed --> [*]
    cancelled --> [*]
```

Các thao tác chuyển trạng thái phải thỏa mãn điều kiện nghiệp vụ và quyền của người dùng.

---

# 15. XỬ LÝ LỖI VÀ KIỂM TRA DỮ LIỆU

Hệ thống sử dụng HTTP Status Code để phản hồi kết quả xử lý yêu cầu.

| HTTP Code | Ý nghĩa |
|---|---|
| 200 OK | Yêu cầu thành công |
| 201 Created | Tạo dữ liệu thành công |
| 400 Bad Request | Dữ liệu không hợp lệ |
| 401 Unauthorized | Chưa xác thực |
| 403 Forbidden | Không có quyền truy cập |
| 404 Not Found | Không tìm thấy tài nguyên |
| 500 Internal Server Error | Lỗi máy chủ |

Ví dụ phản hồi thành công:

```json
{
  "success": true,
  "message": "Đặt vé thành công"
}
```

Ví dụ phản hồi dữ liệu không hợp lệ:

```json
{
  "success": false,
  "message": "Dữ liệu không hợp lệ"
}
```

Ví dụ phản hồi khi chưa đăng nhập:

```json
{
  "success": false,
  "message": "Vui lòng đăng nhập"
}
```

Ví dụ phản hồi khi không đủ quyền:

```json
{
  "success": false,
  "message": "Bạn không có quyền thực hiện chức năng này"
}
```

Ví dụ kiểm tra quyền sở hữu vé:

```json
{
  "success": false,
  "message": "Bạn không có quyền xem vé này"
}
```

---

# 16. KIỂM THỬ POSTMAN

## 16.1. Thông tin Collection

- Tên Collection: OCEAN EXPRESS NHA TRANG – FINAL SUBMISSION.
- Định dạng: Postman Collection v2.1.
- Tổng số Request: 21.
- Số Request nghiệp vụ: 16.
- Số cặp Method và Endpoint nghiệp vụ khác nhau đã kiểm thử: 15.
- Số Request kiểm thử lỗi và bảo mật: 5.

File kiểm thử:

[📥 OceanExpress.postman_collection.json](./postman/OceanExpress.postman_collection.json)

## 16.2. Danh sách Request

| STT | Request | Method | HTTP mong muốn | Kết quả |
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
| 20 | Invalid Input | POST | 400 | Chờ đối chiếu |
| 21 | Booking Ownership | GET | 403 | PASS |

## 16.3. Kiểm thử CRUD

Các thao tác đã được kiểm thử:

- Create: Thêm tuyến xe.
- Read: Lấy danh sách tuyến xe.
- Update: Cập nhật tuyến xe.
- Delete: Xóa tuyến xe.
- Create Booking: Đặt vé.
- Read Booking: Xem chi tiết vé.
- Cancel Booking: Hủy vé và cập nhật số ghế.

## 16.4. Kiểm thử xác thực

Gửi yêu cầu xem hồ sơ mà không có JWT Token.

Kết quả:

- HTTP Status: 401 Unauthorized.
- Thông báo: Vui lòng đăng nhập.
- Kết luận: Đạt.

## 16.5. Kiểm thử phân quyền

Sử dụng Token hành khách để truy cập chức năng quản lý phương tiện của Admin.

Kết quả:

- HTTP Status: 403 Forbidden.
- Backend từ chối truy cập.
- Kết luận: Đạt.

## 16.6. Kiểm thử ID không hợp lệ

Gửi yêu cầu xem vé với ID không đúng định dạng MongoDB ObjectId.

Kết quả:

- HTTP Status: 400 Bad Request.
- Thông báo: Dữ liệu không hợp lệ.
- Kết luận: Đạt.

## 16.7. Kiểm thử dữ liệu đầu vào

Gửi yêu cầu đặt vé với quantity bằng -1.

Kết quả mong muốn:

- HTTP Status: 400 Bad Request.
- Không tạo vé với số lượng ghế không hợp lệ.

## 16.8. Kiểm thử quyền sở hữu vé

Tạo hai tài khoản hành khách thử nghiệm khác nhau.

- Hành khách A sử dụng tài khoản ban đầu.
- Hành khách B sử dụng tài khoản Test 02.
- Hành khách B đặt vé thành công.
- Sử dụng Token của hành khách A để truy cập vé của hành khách B.

Kết quả:

- HTTP Status: 403 Forbidden.
- Thông báo: Bạn không có quyền xem vé này.
- Kết luận: Đạt.

## 16.9. Postman Collection Variables

| Variable | Mục đích |
|---|---|
| baseUrl | Địa chỉ Backend |
| adminEmail | Email Admin |
| adminPassword | Mật khẩu Admin |
| adminToken | JWT Admin |
| passengerEmail | Email hành khách |
| passengerPassword | Mật khẩu hành khách |
| passengerToken | JWT hành khách |
| driverToken | JWT tài xế |
| testRouteId | ID tuyến xe kiểm thử |
| bookingId | ID vé kiểm thử |
| otherBookingId | ID vé của tài khoản thử nghiệm khác |
| tripId | ID chuyến xe |
| stopId | ID điểm đón |

Postman sử dụng Scripts để tự động lưu Token sau khi đăng nhập và lưu ID sau khi tạo dữ liệu thành công.

---

# 17. KIỂM THỬ TÍCH HỢP WEBSITE VÀ MOBILE

## 17.1. Backend và MongoDB

- Backend kết nối cơ sở dữ liệu thành công.
- Dữ liệu được lưu trữ trong MongoDB Atlas.
- RESTful API truy xuất và cập nhật dữ liệu.

## 17.2. Website và Mobile

Website quản trị và Mobile sử dụng chung Backend và MongoDB Atlas.

Dữ liệu chuyến xe được quản lý tập trung để hành khách có thể truy xuất từ ứng dụng Mobile.

## 17.3. Mobile và Backend

Hành khách thực hiện đặt vé trên ứng dụng Mobile. Sau đó sử dụng Postman với quyền Admin để kiểm tra danh sách vé.

Kết quả thực tế:

- Dữ liệu vé mới xuất hiện trong cơ sở dữ liệu.
- Danh sách vé tăng sau khi đặt vé.
- Thông tin hành khách, chuyến xe và điểm đón được liên kết.
- Số ghế đã đặt được cập nhật.
- API Admin có thể truy xuất vé được tạo từ Mobile.

## 17.4. Kiểm thử hủy vé

- Hành khách tạo vé thành công.
- Thực hiện chức năng hủy vé.
- Kiểm tra trạng thái vé chuyển thành cancelled.
- Kiểm tra số ghế đã đặt được cập nhật.
- Xem lại chi tiết vé sau khi hủy.

## 17.5. Kiểm thử thiết bị Mobile

Các nội dung kiểm thử bao gồm:

- Đăng nhập hành khách.
- Đăng nhập tài xế.
- Xem danh sách chuyến xe.
- Đặt vé và quản lý vé.
- Kiểm tra trạng thái mạng.
- Kiểm tra tính năng vị trí.
- Kiểm tra đồng bộ dữ liệu.
- Cài đặt và mở APK Android.

Hình ảnh quá trình thực hiện được lưu trong thư mục screenshots.

---

# 18. HƯỚNG DẪN CÀI ĐẶT BACKEND

## 18.1. Clone Repository

```bash
git clone https://github.com/DoTrungNgocBao/FinalExam.git
cd FinalExam
```

## 18.2. Cài đặt thư viện

```bash
cd backend
npm install
```

Nếu sử dụng Windows PowerShell và gặp lỗi npm.ps1:

```powershell
npm.cmd install
```

## 18.3. Cấu hình môi trường

Tạo file `.env` từ `.env.example`.

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/oceanexpress
JWT_SECRET=REPLACE_WITH_YOUR_PRIVATE_SECRET
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

Có thể thay MONGO_URI bằng địa chỉ kết nối MongoDB Atlas của môi trường kiểm thử được cấp quyền.

Không sử dụng JWT_SECRET mẫu trong môi trường triển khai thực tế.

## 18.4. Khởi động Backend

```bash
npm start
```

Hoặc trên Windows PowerShell:

```powershell
npm.cmd start
```

## 18.5. Truy cập hệ thống

### Website trực tuyến – Dành cho giảng viên

- [🌐 Truy cập Website Ocean Express Nha Trang](https://ocean-express-nha-trang.onrender.com)
- [⚙️ Kiểm tra RESTful API](https://ocean-express-nha-trang.onrender.com/api/health)

Website được triển khai trên Render, có thể truy cập qua Internet mà không cần khởi động Backend trên máy tính cá nhân.

### Website Localhost – Dành cho lập trình viên

- Website: `http://localhost:3000`
- API Health: `http://localhost:3000/api/health`

Lưu ý: Địa chỉ Localhost chỉ hoạt động sau khi đã cài đặt, cấu hình và khởi động Backend bằng lệnh `npm start` hoặc `npm.cmd start`.

# 19. HƯỚNG DẪN CÀI ĐẶT MOBILE

Mở Terminal tại thư mục gốc FinalExam.

```bash
cd mobile
npm install
```

Khởi động Expo:

```bash
npx expo start
```

Hoặc sử dụng Tunnel:

```powershell
npx.cmd expo start --tunnel --clear
```

Các bước chạy ứng dụng:

1. Cài đặt Expo Go trên điện thoại tương thích.
2. Chạy Expo trên máy tính.
3. Quét mã QR.
4. Mở ứng dụng Ocean Express.
5. Đăng nhập tài khoản kiểm thử.

Ứng dụng sử dụng Backend triển khai trên Render để truy xuất dữ liệu qua Internet.

Nếu chạy Backend riêng trên máy tính, cần kiểm tra và cập nhật địa chỉ API trong `mobile/services/api.js` phù hợp với môi trường.

---

# 20. HƯỚNG DẪN CÀI ĐẶT APK ANDROID

1. Truy cập đường dẫn EAS Build.
2. Chọn tải file APK.
3. Mở file APK trên điện thoại Android.
4. Cài đặt ứng dụng từ nguồn dự án đã xác minh.
5. Mở Ocean Express.
6. Đăng nhập và kiểm thử.

[📱 OCEAN EXPRESS APK ANDROID](https://expo.dev/accounts/dotrungngocbao/projects/mobile/builds/5c1122e2-2c6b-4a10-a694-6fdec474f4b9)

Quy trình đóng gói sử dụng EAS CLI:

```bash
eas login
eas build:configure
eas build --platform android --profile preview
```

Phiên bản Windows PowerShell:

```powershell
eas.cmd build --platform android --profile preview
```

---

# 21. HƯỚNG DẪN GIẢNG VIÊN KIỂM THỬ

## 21.1. Kiểm thử Website

Truy cập:

https://ocean-express-nha-trang.onrender.com

Đăng nhập bằng tài khoản Admin được cung cấp riêng.

Thực hiện kiểm tra các chức năng quản trị:

- Dashboard.
- Quản lý tuyến xe.
- Quản lý điểm đón.
- Quản lý phương tiện.
- Quản lý tài xế.
- Quản lý chuyến xe.
- Quản lý hành khách và vé.

## 21.2. Kiểm thử Mobile

Cài đặt APK từ đường dẫn tại mục 20.

Sử dụng tài khoản hành khách để kiểm thử:

- Đăng nhập.
- Xem chuyến xe.
- Đặt vé.
- Xem chi tiết vé.
- Hủy vé.
- Cập nhật hồ sơ.

Sử dụng tài khoản tài xế để kiểm thử các chức năng theo vai trò.

## 21.3. Kiểm thử Postman

1. Tải file OceanExpress.postman_collection.json.
2. Mở Postman.
3. Chọn Import.
4. Import Collection.
5. Mở tab Variables.
6. Nhập thông tin tài khoản Admin và hành khách được cung cấp riêng.
7. Chạy 01 - Login Admin.
8. Chạy 11 - Login Passenger.
9. Kiểm tra Token tự động được lưu.
10. Chọn các Request phù hợp để kiểm thử.

Đối với kiểm thử CRUD tuyến xe, chạy lần lượt:

- 08 - Create Route.
- 09 - Update Route.
- 10 - Delete Route.

Đối với kiểm thử đặt vé, cập nhật tripId và stopId bằng dữ liệu chuyến xe còn hiệu lực.

Sau đó chạy lần lượt:

- 14 - Create Booking.
- 15 - Cancel Booking.
- 16 - Get Booking Detail.

Đối với API kiểm tra quyền sở hữu vé, otherBookingId phải là ID của vé thuộc tài khoản thử nghiệm khác.

## 21.4. Tài khoản demo

Thông tin tài khoản Admin, Passenger và Driver được cung cấp riêng cho giảng viên để phục vụ quá trình chấm bài.

Mật khẩu và JWT Token không được công khai trong Repository.

---

# 22. TRIỂN KHAI HỆ THỐNG

## 22.1. Backend Hosting

Backend được triển khai trên Render.

Website:

https://ocean-express-nha-trang.onrender.com

Các biến môi trường được cấu hình trên Render:

- MONGO_URI.
- JWT_SECRET.
- JWT_EXPIRES_IN.
- NODE_ENV.

## 22.2. Cloud Database

MongoDB Atlas được sử dụng để:

- Lưu trữ dữ liệu tập trung.
- Hỗ trợ Backend triển khai trên Internet.
- Đồng bộ dữ liệu giữa Website và Mobile.
- Quản lý các Collection của hệ thống.

## 22.3. Mobile Deployment

Ứng dụng được đóng gói bằng Expo Application Services – EAS Build.

## 22.4. Source Code

Mã nguồn được quản lý trên GitHub:

https://github.com/DoTrungNgocBao/FinalExam

---

# 23. HÌNH ẢNH MINH CHỨNG

Hình ảnh được tổ chức trong thư mục:

[📂 screenshots](./screenshots)

Các nhóm hình ảnh minh chứng gồm:

## 23.1. Backend và Database

- Khởi động Backend.
- Kết nối MongoDB thành công.
- Cấu trúc dữ liệu.
- MongoDB Atlas.
- RESTful API.
- Kiểm thử Postman.

## 23.2. Website quản trị

- Màn hình đăng nhập.
- Dashboard.
- Quản lý tuyến xe.
- Quản lý điểm đón.
- Quản lý phương tiện.
- Quản lý tài xế.
- Quản lý chuyến xe.
- Quản lý hành khách và vé.

## 23.3. Mobile Passenger

- Màn hình đăng nhập.
- Màn hình đăng ký.
- Trang chủ hành khách.
- Danh sách chuyến xe.
- Chi tiết chuyến xe.
- Đặt vé.
- Vé cá nhân.
- Chi tiết vé.
- Hủy vé.
- Thông tin cá nhân.

## 23.4. Mobile Driver

- Đăng nhập tài xế.
- Trang chủ tài xế.
- Chuyến xe được phân công.
- Danh sách hành khách.
- Xác nhận hành khách lên xe.
- Cập nhật trạng thái chuyến.

## 23.5. Kiểm thử thiết bị và đồng bộ

- Kiểm tra GPS.
- Kiểm tra kết nối mạng.
- Kiểm tra đồng bộ dữ liệu.
- Kiểm tra Website và Mobile sử dụng chung Backend.

## 23.6. Deploy và APK

- Render Deployment.
- API Health Check.
- EAS Build.
- Tải APK.
- Cài đặt APK trên Android.
- Logo Ocean Express.
- Mở ứng dụng sau khi cài đặt.

## 23.7. Kiểm thử bảo mật

- Unauthorized Access.
- Forbidden Access.
- Invalid ID.
- Invalid Input.
- Booking Ownership.

---

# 24. BẢO MẬT HỆ THỐNG

Hệ thống áp dụng các biện pháp bảo mật:

- Băm mật khẩu bằng bcryptjs.
- Xác thực người dùng bằng JWT.
- Kiểm tra thời hạn Token.
- Phân quyền theo vai trò.
- Kiểm tra quyền sở hữu dữ liệu vé.
- Kiểm tra dữ liệu đầu vào.
- Kiểm tra định dạng ObjectId.
- Sử dụng HTTPS khi triển khai.
- Quản lý thông tin nhạy cảm bằng biến môi trường.
- Không đưa mật khẩu thật lên GitHub.
- Không đưa JWT Token lên GitHub.
- Không đưa MongoDB Connection String chứa thông tin xác thực lên GitHub.
- Không đưa file sao lưu cơ sở dữ liệu thật lên GitHub.

Các dữ liệu kiểm thử công khai chỉ sử dụng thông tin phù hợp với mục đích minh họa dự án.

---

# 25. ĐỐI CHIẾU YÊU CẦU BÀI CUỐI MÔN

| STT | Yêu cầu | Nội dung thực hiện |
|---|---|---|
| 1 | NodeJS và ExpressJS | Backend RESTful API |
| 2 | Mô hình MVC | Models, Views, Controllers |
| 3 | Cơ sở dữ liệu | MongoDB Atlas |
| 4 | Tối thiểu 3 Collection nghiệp vụ | 6 Collection |
| 5 | Tối thiểu 15 API khác nhau | 15 cặp Method và Endpoint đã kiểm thử |
| 6 | Chức năng CRUD | Quản lý tuyến xe và các dữ liệu nghiệp vụ |
| 7 | Tìm kiếm, lọc dữ liệu | API hỗ trợ lọc dữ liệu nghiệp vụ |
| 8 | Authentication | JWT |
| 9 | Authorization | Admin, Passenger, Driver |
| 10 | Xử lý lỗi | HTTP Status Code |
| 11 | Website quản trị | Nhiều trang quản lý |
| 12 | Responsive | Thiết kế giao diện Website |
| 13 | React Native | Ứng dụng Passenger và Driver |
| 14 | Component, Props, State, Hooks | Kiến trúc giao diện Mobile |
| 15 | Tính năng thiết bị | Vị trí và trạng thái mạng |
| 16 | Kết nối RESTful API | Website và Mobile |
| 17 | Đồng bộ dữ liệu | MongoDB Atlas |
| 18 | Kiểm thử Postman | 21 Request |
| 19 | Kiểm thử bảo mật | 401, 403 và quyền sở hữu vé |
| 20 | Deploy Backend | Render |
| 21 | Đóng gói APK | EAS Build |
| 22 | Quản lý mã nguồn | GitHub |
| 23 | README.md | Giới thiệu và hướng dẫn dự án |
| 24 | DOC.md | Tài liệu kỹ thuật |
| 25 | Hình ảnh minh chứng | Thư mục screenshots |

---

# 26. ƯU ĐIỂM CỦA DỰ ÁN

- Tích hợp Website quản trị và Mobile.
- Sử dụng cơ sở dữ liệu tập trung.
- Phân quyền theo ba nhóm người dùng.
- Hỗ trợ nghiệp vụ đặt vé trực tuyến.
- Quản lý số lượng ghế.
- Quản lý trạng thái vé và chuyến xe.
- Kiểm tra quyền sở hữu vé.
- Tổ chức Backend theo mô hình MVC.
- Giao diện lấy cảm hứng từ biển Nha Trang.
- Triển khai Backend qua HTTPS.
- Có APK Android để kiểm thử trực tiếp.
- Có Postman Collection phục vụ chấm bài.
- Có tài liệu kỹ thuật và hình ảnh minh chứng.

---

# 27. HẠN CHẾ

- Chưa tích hợp thanh toán trực tuyến thực tế.
- Chưa triển khai hệ thống thông báo chuyến xe hoàn chỉnh.
- Cần bổ sung cơ chế kiểm thử đồng thời khi nhiều hành khách đặt vé.
- Cần mở rộng kiểm thử tự động cho toàn bộ API.
- Tốc độ phản hồi phụ thuộc vào kết nối Internet và dịch vụ Hosting.
- Chưa triển khai phiên bản phát hành chính thức trên Google Play và App Store.

---

# 28. HƯỚNG PHÁT TRIỂN

Trong tương lai, hệ thống có thể được mở rộng:

- Tích hợp thanh toán trực tuyến.
- Tích hợp mã QR vé xe.
- Xác nhận vé bằng QR Code.
- Theo dõi phương tiện theo thời gian thực.
- Tích hợp bản đồ và vị trí xe.
- Thông báo khi chuyến xe sắp khởi hành.
- Thống kê doanh thu.
- Xuất báo cáo quản trị.
- Đánh giá chất lượng chuyến xe.
- Tích hợp Email hoặc SMS.
- Bổ sung chương trình khách hàng thân thiết.
- Phát hành ứng dụng trên Google Play và App Store.

---

# 29. TÀI LIỆU THAM KHẢO

- [NodeJS Documentation](https://nodejs.org/docs/latest/api/)
- [ExpressJS Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://www.mongodb.com/docs/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [Postman Documentation](https://learning.postman.com/)
- [Render Documentation](https://render.com/docs)
- [GitHub Documentation](https://docs.github.com/)

---



---
--- # 32. TÀI KHOẢN KIỂM THỬ DÀNH CHO GIẢNG VIÊN

## 32.1. Tài khoản quản trị viên – ADMIN

- **Tên tài khoản:** Quản trị viên Ocean Express.
- **Vai trò:** Admin.
- **Quyền hạn:** Quản trị toàn bộ hệ thống.
- **Email:**  gbao2984@gmail.com
- **Mật khẩu:** dtnbdnn29804
- **Nền tảng sử dụng:** Website và Postman.

### Chức năng kiểm thử

- Xem Dashboard thống kê.
- Quản lý tuyến xe.
- Quản lý điểm đón.
- Quản lý phương tiện.
- Quản lý tài xế.
- Quản lý chuyến xe.
- Quản lý hành khách.
- Quản lý danh sách vé.

[Truy cập Website quản trị](https://ocean-express-nha-trang.onrender.com)

---

## 32.2. Tài khoản hành khách – PASSENGER

- **Họ và tên:** Đỗ Trung Ngọc Bảo - Demo.
- **Vai trò:** Passenger.
- **Quyền hạn:** Sử dụng dịch vụ và quản lý vé cá nhân.
- **Email:** rahlanthien24@gmail.com
- **Mật khẩu:** dtnbdnn29804
- **Nền tảng sử dụng:** Mobile và Postman.

### Chức năng kiểm thử

- Đăng nhập ứng dụng.
- Xem danh sách chuyến xe.
- Xem số ghế còn trống.
- Chọn điểm đón.
- Đặt vé trực tuyến.
- Xem chi tiết vé.
- Hủy vé.
- Cập nhật thông tin cá nhân.
- Sử dụng tính năng vị trí.

---

## 32.3. Tài khoản tài xế – DRIVER

- **Tên tài khoản:** Tài xế Ocean Express.
- **Vai trò:** Driver.
- **Quyền hạn:** Quản lý các chuyến xe được phân công.
- **Email:**  dotrungngocbao@gmail.com
- **Mật khẩu:**  dtnbdnn29804
- **Nền tảng sử dụng:** Mobile và RESTful API.

### Chức năng kiểm thử

- Xem danh sách chuyến xe được phân công.
- Xem thông tin phương tiện.
- Xem danh sách hành khách.
- Xác nhận hành khách lên xe.
- Cập nhật trạng thái khởi hành.
- Hoàn thành chuyến xe.
- Đồng bộ dữ liệu với hệ thống quản trị.

---

## 32.4. Tài khoản hành khách thứ hai – PASSENGER TEST 02

- **Họ và tên:** Hành khách Test 02.
- **Vai trò:** Passenger.
- **Role:** `passenger`.
- **Quyền hạn:** Đặt vé và quản lý vé thuộc tài khoản cá nhân.
- **Email:** `dtnbdnn2@gmail.com`
- **Mật khẩu:** dtnbdnn29804
- **Trạng thái:** Đang hoạt động.
- **Nền tảng sử dụng:** Mobile và Postman.
- **Mục đích:** Kiểm thử phân quyền và bảo mật dữ liệu giữa hai tài khoản hành khách.
### Kết quả kiểm thử quyền sở hữu vé

- Hành khách Test 02 đặt vé thành công.
- Hành khách thứ nhất gửi yêu cầu xem vé của Hành khách Test 02.
- Backend từ chối truy cập.
- HTTP Status: 403 Forbidden.
- Thông báo: Bạn không có quyền xem vé này.
- Kết quả: PASS.

---

## 32.5. Bảng tổng hợp vai trò

| Tài khoản | Role | Website | Mobile | Quyền hạn |
|---|---|---|---|---|
| Quản trị viên Ocean Express | admin | Có | — | Quản trị hệ thống |
| Đỗ Trung Ngọc Bảo - Demo | passenger | — | Có | Đặt và quản lý vé cá nhân |
| Tài xế Ocean Express | driver | — | Có | Quản lý chuyến xe được giao |
| Hành khách Test 02 | passenger | — | Có | Kiểm thử nghiệp vụ và quyền sở hữu vé |

## 32.6. Liên kết kiểm thử

- [Website quản trị](https://ocean-express-nha-trang.onrender.com)
- [RESTful API Health Check](https://ocean-express-nha-trang.onrender.com/api/health)
- [Tải APK Android](https://expo.dev/accounts/dotrungngocbao/projects/mobile/builds/5c1122e2-2c6b-4a10-a694-6fdec474f4b9)
- [Postman Collection – 21 Request](./postman/OceanExpress.postman_collection.json)
- [Tài liệu kỹ thuật DOC.md](./DOC.md)
- [55 hình ảnh minh chứng](./screenshots)

Thông tin đăng nhập được cung cấp riêng cho giảng viên để đảm bảo an toàn dữ liệu.

---

**DEVELOPED BY ĐỖ TRUNG NGỌC BẢO**

**OCEAN EXPRESS NHA TRANG**

**FINAL EXAM 2026**

🌊 Kết nối hành trình – Nâng tầm trải nghiệm.


# 31. HÌNH ẢNH MINH CHỨNG CHI TIẾT

Toàn bộ hình ảnh thực hành và kiểm thử dự án Ocean Express Nha Trang.

### 01 Postman LoginAdmin

![01 Postman LoginAdmin](./screenshots/01_Postman_LoginAdmin.png)

---

### 02 Postman Register

![02 Postman Register](./screenshots/02_Postman_Register.png)

---

### 03 Postman GetProfile

![03 Postman GetProfile](./screenshots/03_Postman_GetProfile.png)

---

### 04 Postman AdminCheck

![04 Postman AdminCheck](./screenshots/04_Postman_AdminCheck.png)

---

### 05 Postman Forbidden

![05 Postman Forbidden](./screenshots/05_Postman_Forbidden.png)

---

### 06 Postman CreateRoute

![06 Postman CreateRoute](./screenshots/06_Postman_CreateRoute.png)

---

### 07 Postman GetRoutes

![07 Postman GetRoutes](./screenshots/07_Postman_GetRoutes.png)

---

### 08 Postman SearchRoutes

![08 Postman SearchRoutes](./screenshots/08_Postman_SearchRoutes.png)

---

### 09 Postman CreateStop

![09 Postman CreateStop](./screenshots/09_Postman_CreateStop.png)

---

### 10 Postman GetStops

![10 Postman GetStops](./screenshots/10_Postman_GetStops.png)

---

### 11 Postman CreateVehicle

![11 Postman CreateVehicle](./screenshots/11_Postman_CreateVehicle.png)

---

### 12 Postman GetVehicles

![12 Postman GetVehicles](./screenshots/12_Postman_GetVehicles.png)

---

### 13 Postman FilterVehicles

![13 Postman FilterVehicles](./screenshots/13_Postman_FilterVehicles.png)

---

### 14 Postman CreateDriver

![14 Postman CreateDriver](./screenshots/14_Postman_CreateDriver.png)

---

### 15 Postman GetDrivers

![15 Postman GetDrivers](./screenshots/15_Postman_GetDrivers.png)

---

### 16 Postman SearchDrivers

![16 Postman SearchDrivers](./screenshots/16_Postman_SearchDrivers.png)

---

### 17 Postman CreateTrip

![17 Postman CreateTrip](./screenshots/17_Postman_CreateTrip.png)

---

### 18 Postman GetTrips

![18 Postman GetTrips](./screenshots/18_Postman_GetTrips.png)

---

### 19 Postman TripConflict

![19 Postman TripConflict](./screenshots/19_Postman_TripConflict.png)

---

### 20 Postman CreateBooking

![20 Postman CreateBooking](./screenshots/20_Postman_CreateBooking.png)

---

### 21 Postman GetBookings

![21 Postman GetBookings](./screenshots/21_Postman_GetBookings.png)

---

### 22 Postman AvailableSeats

![22 Postman AvailableSeats](./screenshots/22_Postman_AvailableSeats.png)

---

### 23 Postman UpdateBooking

![23 Postman UpdateBooking](./screenshots/23_Postman_UpdateBooking.png)

---

### 24 Postman CancelBooking

![24 Postman CancelBooking](./screenshots/24_Postman_CancelBooking.png)

---

### 25 Postman BoardBooking

![25 Postman BoardBooking](./screenshots/25_Postman_BoardBooking.png)

---

### 26 Web Login

![26 Web Login](./screenshots/26_Web_Login.png)

---

### 27 Web Dashboard

![27 Web Dashboard](./screenshots/27_Web_Dashboard.png)

---

### 28 Web Routes

![28 Web Routes](./screenshots/28_Web_Routes.png)

---

### 29 Web Vehicles

![29 Web Vehicles](./screenshots/29_Web_Vehicles.png)

---

### 30 Web Trips

![30 Web Trips](./screenshots/30_Web_Trips.png)

---

### 31 Web Bookings

![31 Web Bookings](./screenshots/31_Web_Bookings.png)

---

### 32 Mobile Login

![32 Mobile Login](./screenshots/32_Mobile_Login.png)

---

### 32 MongoDB Atlas

![32 MongoDB Atlas](./screenshots/32_MongoDB_Atlas.png)

---

### 33 Mobile Home

![33 Mobile Home](./screenshots/33_Mobile_Home.png)

---

### 33 Mobile Login

![33 Mobile Login](./screenshots/33_Mobile_Login.png)

---

### 34 Mobile Home

![34 Mobile Home](./screenshots/34_Mobile_Home.png)

---

### 35 Mobile Trips

![35 Mobile Trips](./screenshots/35_Mobile_Trips.png)

---

### 36 Mobile TripDetail

![36 Mobile TripDetail](./screenshots/36_Mobile_TripDetail.png)

---

### 37 Mobile Booking

![37 Mobile Booking](./screenshots/37_Mobile_Booking.png)

---

### 38 Mobile BookingSuccess

![38 Mobile BookingSuccess](./screenshots/38_Mobile_BookingSuccess.png)

---

### 39 Mobile MyTickets

![39 Mobile MyTickets](./screenshots/39_Mobile_MyTickets.png)

---

### 40 Mobile CancelTicket

![40 Mobile CancelTicket](./screenshots/40_Mobile_CancelTicket.png)

---

### 40A Mobile UpdatePickup

![40A Mobile UpdatePickup](./screenshots/40A_Mobile_UpdatePickup.png)

---

### 41 Mobile Profile

![41 Mobile Profile](./screenshots/41_Mobile_Profile.png)

---

### 42 Mobile Driver

![42 Mobile Driver](./screenshots/42_Mobile_Driver.png)

---

### 43 Mobile Boarding

![43 Mobile Boarding](./screenshots/43_Mobile_Boarding.png)

---

### 44 Mobile GPS

![44 Mobile GPS](./screenshots/44_Mobile_GPS.png)

---

### 45 Mobile NetworkError

![45 Mobile NetworkError](./screenshots/45_Mobile_NetworkError.png)

---

### 46 Web Mobile Sync

![46 Web Mobile Sync](./screenshots/46_Web_Mobile_Sync.png)

---

### 47 EAS BuildSuccess

![47 EAS BuildSuccess](./screenshots/47_EAS_BuildSuccess.png)

---

### 48 APK Download

![48 APK Download](./screenshots/48_APK_Download.png)

---

### 49 APK Installed

![49 APK Installed](./screenshots/49_APK_Installed.png)

---

### 50 APK Login

![50 APK Login](./screenshots/50_APK_Login.png)

---

### 51 APK Home

![51 APK Home](./screenshots/51_APK_Home.png)

---

### Ảnh 31A – Quản lý hành khách

![Ảnh 31A – Quản lý hành khách](./screenshots/%E1%BA%A2nh%2031A%20%E2%80%93%20Qu%E1%BA%A3n%20l%C3%BD%20h%C3%A0nh%20kh%C3%A1ch.png)

---

---

# 33. KẾT LUẬN

Dự án OCEAN EXPRESS NHA TRANG là kết quả vận dụng các kiến thức đã học trong quá trình thực hành NodeJS và React Native.

Thông qua dự án, sinh viên đã thực hiện xây dựng Backend theo mô hình MVC, thiết kế cơ sở dữ liệu MongoDB, phát triển RESTful API, triển khai hệ thống xác thực và phân quyền, xây dựng Website quản trị và ứng dụng Mobile.

Hệ thống hỗ trợ các nghiệp vụ quản lý vận tải hành khách, đặt vé trực tuyến, quản lý chuyến xe và kiểm tra quyền truy cập dữ liệu.

Dự án được triển khai trên Render, sử dụng MongoDB Atlas và đóng gói thành APK Android thông qua EAS Build.

Quá trình thực hiện giúp củng cố kiến thức lập trình Full-stack, phát triển ứng dụng Mobile, thiết kế cơ sở dữ liệu, kiểm thử API và triển khai sản phẩm trên môi trường thực tế.

Đây là nền tảng để tiếp tục nghiên cứu và phát triển những hệ thống phần mềm có quy mô lớn hơn trong tương lai.

---

# 👨‍💻 DEVELOPER

**Đỗ Trung Ngọc Bảo**

**OCEAN EXPRESS NHA TRANG**

**NHA TRANG · SHUTTLE SERVICE**

**NODEJS × REACT NATIVE × MONGODB**

© 2026 – FinalExam Project.

🌊 Kết nối hành trình – Nâng tầm trải nghiệm.

⭐ THANK YOU FOR VISITING MY PROJECT ⭐
