# 🚌 OCEAN EXPRESS NHA TRANG

# TÀI LIỆU PHÂN TÍCH, THIẾT KẾ VÀ TRIỂN KHAI HỆ THỐNG

---

# 1. THÔNG TIN DỰ ÁN

| Nội dung | Thông tin |
|---|---|
| Sinh viên | Đỗ Trung Ngọc Bảo |
| MSSV | CD-CNTT18A05 |
| Lớp | CD-CNTT18A |
| Chủ đề | 15 |
| Tên đề tài | OCEAN EXPRESS NHA TRANG |
| Môn học | NodeJS và React Native |
| Loại dự án | FinalExam |
| Năm thực hiện | 2026 |

---

# 2. PHÂN TÍCH BÀI TOÁN

## 2.1. Đặt vấn đề

Quản lý vận tải thủ công gây khó khăn trong việc
theo dõi tuyến đường, phương tiện, tài xế,
lịch trình, số lượng ghế và thông tin đặt vé.

Ocean Express Nha Trang được xây dựng nhằm
số hóa hoạt động quản lý vận tải hành khách
và hỗ trợ đặt vé xe trực tuyến.

## 2.2. Mục tiêu

- Quản lý dữ liệu vận tải tập trung.
- Hỗ trợ hành khách đặt vé trực tuyến.
- Quản lý lịch trình và sức chứa phương tiện.
- Hỗ trợ tài xế quản lý chuyến.
- Xây dựng Website quản trị và ứng dụng Android.
- Xác thực và phân quyền người dùng.
- Đồng bộ dữ liệu giữa Website và Mobile.

## 2.3. Phạm vi

- Website Admin.
- Mobile Passenger.
- Mobile Driver.
- Backend RESTful API.
- MongoDB Atlas.

---

# 3. PHÂN TÍCH YÊU CẦU

## 3.1. Quản trị viên

| Mã | Chức năng |
|---|---|
| AD01 | Đăng nhập |
| AD02 | Dashboard |
| AD03 | Quản lý tuyến xe |
| AD04 | Quản lý điểm đón |
| AD05 | Quản lý phương tiện |
| AD06 | Quản lý tài xế |
| AD07 | Quản lý chuyến xe |
| AD08 | Quản lý hành khách |
| AD09 | Quản lý vé |

## 3.2. Hành khách

| Mã | Chức năng |
|---|---|
| PA01 | Đăng ký |
| PA02 | Đăng nhập |
| PA03 | Xem danh sách chuyến |
| PA04 | Xem chi tiết chuyến |
| PA05 | Chọn điểm đón |
| PA06 | Đặt vé |
| PA07 | Xem vé cá nhân |
| PA08 | Xem chi tiết vé |
| PA09 | Hủy vé |
| PA10 | Cập nhật hồ sơ |
| PA11 | Đăng xuất |
| PA12 | Cập nhật điểm đón |
| PA13 | Sử dụng GPS |
| PA14 | Xem số ghế còn trống |

## 3.3. Tài xế

| Mã | Chức năng |
|---|---|
| DR01 | Đăng nhập |
| DR02 | Xem chuyến được phân công |
| DR03 | Xem danh sách hành khách |
| DR04 | Xác nhận hành khách lên xe |
| DR05 | Cập nhật trạng thái chuyến |
| DR06 | Hoàn thành vé |
| DR07 | Hoàn thành chuyến |
| DR08 | Đăng xuất |

## 3.4. Yêu cầu phi chức năng

- Giao diện dễ sử dụng.
- Website responsive.
- Trao đổi dữ liệu JSON.
- Kết nối HTTPS.
- Băm mật khẩu và xác thực JWT.
- Kiểm tra dữ liệu đầu vào.
- Xử lý lỗi rõ ràng.
- Xử lý trạng thái mất kết nối.
- Mã nguồn thuận tiện bảo trì.

---

# 4. KIẾN TRÚC HỆ THỐNG

```mermaid
flowchart TD
    A[Admin Website] --> B[Express Backend]
    C[Passenger Mobile] -->|HTTPS| B
    D[Driver Mobile] -->|HTTPS| B
    E[Postman] -->|HTTPS| B
    B --> F[Routes]
    F --> G[Authentication và Authorization]
    G --> H[Controllers]
    H --> I[Mongoose Models]
    I --> J[(MongoDB Atlas)]
    H --> K[EJS Views]
```

## 4.1. Mô hình MVC

| Thành phần | Vai trò |
|---|---|
| Model | Định nghĩa và kiểm tra dữ liệu |
| View | Hiển thị Website bằng EJS |
| Controller | Xử lý nghiệp vụ |
| Route | Định nghĩa Endpoint |
| Middleware | Xác thực và phân quyền |

## 4.2. Luồng xử lý

```mermaid
sequenceDiagram
    participant C as Client
    participant R as Routes
    participant M as Middleware
    participant CT as Controller
    participant DB as MongoDB
    C->>R: HTTP Request
    R->>M: Kiểm tra truy cập
    M->>CT: Yêu cầu hợp lệ
    CT->>DB: Truy vấn dữ liệu
    DB-->>CT: Kết quả
    CT-->>C: HTTP Response
```

---

# 5. THIẾT KẾ CƠ SỞ DỮ LIỆU

Database: oceanexpress.

Hệ thống gồm 6 Collection,
trong đó 5 Collection nghiệp vụ và 1 Collection tài khoản.

## 5.1. users

| Field | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | ID tài khoản |
| fullname | String | Họ tên |
| email | String | Email |
| phone | String | Số điện thoại |
| password | String | Mật khẩu đã băm |
| role | String | Vai trò |
| active | Boolean | Trạng thái |

Role: admin, passenger, driver.

## 5.2. routes

| Field | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | ID tuyến |
| code | String | Mã tuyến |
| name | String | Tên tuyến |
| origin | String | Điểm xuất phát |
| destination | String | Điểm đến |
| distance | Number | Khoảng cách |
| duration | Number | Thời gian dự kiến |
| price | Number | Giá vé |
| active | Boolean | Trạng thái |

## 5.3. stops

| Field | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | ID điểm đón |
| route | ObjectId | Tuyến xe |
| name | String | Tên điểm đón |
| address | String | Địa chỉ |
| offsetMinutes | Number | Thời gian chênh lệch |

## 5.4. vehicles

| Field | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | ID phương tiện |
| name | String | Tên phương tiện |
| plateNumber | String | Biển số |
| capacity | Number | Sức chứa |

## 5.5. trips

| Field | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | ID chuyến |
| route | ObjectId | Tuyến xe |
| vehicle | ObjectId | Phương tiện |
| driver | ObjectId | Tài xế |
| departureTime | Date | Giờ khởi hành |
| arrivalTime | Date | Giờ đến |
| capacity | Number | Tổng số ghế |
| bookedSeats | Number | Ghế đã đặt |
| price | Number | Giá vé |
| status | String | Trạng thái |

## 5.6. bookings

| Field | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | ID vé |
| bookingCode | String | Mã vé |
| passenger | ObjectId | Hành khách |
| trip | ObjectId | Chuyến xe |
| pickupStop | ObjectId | Điểm đón |
| quantity | Number | Số ghế |
| totalPrice | Number | Tổng tiền |
| status | String | Trạng thái |
| note | String | Ghi chú |
| boardedAt | Date | Thời điểm lên xe |
| createdAt | Date | Ngày tạo |
| updatedAt | Date | Ngày cập nhật |

Các bảng trên mô tả những trường dữ liệu chính.
Schema đầy đủ được lưu tại backend/models.

## 5.7. Sơ đồ ERD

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

## 5.8. Ràng buộc dữ liệu

- Email không được trùng.
- Mã tuyến và biển số không được trùng.
- Sức chứa là số nguyên dương.
- Giá vé không âm.
- Số ghế đặt lớn hơn 0.
- Không đặt vượt sức chứa.
- Điểm đón phải thuộc tuyến xe.
- Thời gian đến phải sau thời gian khởi hành.
- Kiểm tra quyền sở hữu vé.
- Kiểm tra quyền quản lý chuyến.
- Không xóa dữ liệu đang được tham chiếu
  nếu gây mất tính toàn vẹn.

---

# 6. QUY TRÌNH NGHIỆP VỤ

## 6.1. Đặt vé

```mermaid
flowchart TD
    A[Đăng nhập] --> B[Chọn chuyến]
    B --> C[Chọn điểm đón]
    C --> D[Nhập số ghế]
    D --> E{Dữ liệu hợp lệ}
    E -->|Không| F[Trả lỗi]
    E -->|Có| G{Giữ ghế thành công}
    G -->|Không| F
    G -->|Có| H[Tính tổng tiền]
    H --> I[Tạo Booking]
    I --> J{Tạo thành công}
    J -->|Có| K[Trả kết quả]
    J -->|Không| L[Hoàn trả ghế]
    L --> F
```

Tổng tiền = Giá vé × Số lượng ghế.

Ghế còn trống = capacity - bookedSeats.

Backend thực hiện cập nhật giữ ghế có điều kiện
trước khi tạo Booking để hạn chế đặt vượt sức chứa.

## 6.2. Hủy vé

1. Xác thực Token.
2. Kiểm tra quyền sở hữu.
3. Kiểm tra trạng thái và thời gian chuyến.
4. Chuyển vé sang cancelled.
5. Hoàn trả số ghế.
6. Trả kết quả.

## 6.3. Tài xế

1. Đăng nhập.
2. Xem chuyến được phân công.
3. Xem danh sách hành khách.
4. Xác nhận hành khách lên xe.
5. Cập nhật trạng thái khởi hành.
6. Hoàn thành vé.
7. Hoàn thành chuyến theo điều kiện nghiệp vụ.

## 6.4. Trạng thái chuyến

```mermaid
stateDiagram-v2
    [*] --> scheduled
    scheduled --> departed
    departed --> completed
    scheduled --> cancelled
    completed --> [*]
    cancelled --> [*]
```

## 6.5. Trạng thái vé

```mermaid
stateDiagram-v2
    [*] --> confirmed
    confirmed --> boarded
    boarded --> completed
    confirmed --> cancelled
    completed --> [*]
    cancelled --> [*]
```

---

# 7. THIẾT KẾ RESTFUL API

## 7.1. Thông tin chung

- Base URL: https://ocean-express-nha-trang.onrender.com
- Giao thức: HTTPS.
- Định dạng: JSON.
- Content-Type: application/json.
- Xác thực: JWT Bearer Token.

## 7.2. Authentication

| Method | Endpoint | Quyền |
|---|---|---|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/profile | Đã đăng nhập |
| PUT | /api/auth/profile | Đã đăng nhập |
| GET | /api/auth/admin-check | Admin |

## 7.3. Routes

| Method | Endpoint | Quyền |
|---|---|---|
| GET | /api/routes | Đã đăng nhập |
| GET | /api/routes/:id | Đã đăng nhập |
| POST | /api/routes | Admin |
| PUT | /api/routes/:id | Admin |
| DELETE | /api/routes/:id | Admin |

## 7.4. Stops

| Method | Endpoint | Quyền |
|---|---|---|
| GET | /api/stops | Đã đăng nhập |
| GET | /api/stops/:id | Đã đăng nhập |
| POST | /api/stops | Admin |
| PUT | /api/stops/:id | Admin |
| DELETE | /api/stops/:id | Admin |

## 7.5. Vehicles

| Method | Endpoint | Quyền |
|---|---|---|
| GET | /api/vehicles | Admin |
| GET | /api/vehicles/:id | Admin |
| POST | /api/vehicles | Admin |
| PUT | /api/vehicles/:id | Admin |
| DELETE | /api/vehicles/:id | Admin |

## 7.6. Drivers

| Method | Endpoint | Quyền |
|---|---|---|
| GET | /api/drivers | Admin |
| GET | /api/drivers/:id | Admin |
| POST | /api/drivers | Admin |
| PUT | /api/drivers/:id | Admin |
| DELETE | /api/drivers/:id | Admin |

## 7.7. Trips

| Method | Endpoint | Quyền |
|---|---|---|
| GET | /api/trips | Đã đăng nhập |
| GET | /api/trips/:id | Đã đăng nhập |
| POST | /api/trips | Admin |
| PUT | /api/trips/:id | Admin |
| PUT | /api/trips/:id/status | Admin, Driver |
| DELETE | /api/trips/:id | Admin |

Driver chỉ được cập nhật chuyến được phân công
và phải tuân thủ điều kiện chuyển trạng thái.

## 7.8. Bookings

| Method | Endpoint | Quyền |
|---|---|---|
| GET | /api/bookings | Theo quyền truy cập |
| GET | /api/bookings/:id | Theo quyền truy cập |
| POST | /api/bookings | Passenger |
| PUT | /api/bookings/:id | Admin, Passenger |
| DELETE | /api/bookings/:id | Admin, Passenger |
| PUT | /api/bookings/:id/board | Admin, Driver |
| PUT | /api/bookings/:id/complete | Admin, Driver |

Các thao tác phải đáp ứng quyền sở hữu
và điều kiện nghiệp vụ.

## 7.9. Health Check

| Method | Endpoint | Quyền |
|---|---|---|
| GET | /api/health | Public |

## 7.10. Tổng hợp

| Nhóm | Số API |
|---|---:|
| Authentication | 5 |
| Routes | 5 |
| Stops | 5 |
| Vehicles | 5 |
| Drivers | 5 |
| Trips | 6 |
| Bookings | 7 |
| Tổng nghiệp vụ và xác thực | 38 |
| Health Check | 1 |
| Tổng cộng | 39 |

---

# 8. API CONTRACT

## 8.1. Đặc tả 15 API kiểm thử cơ bản

| Method | Endpoint | Tham số hoặc Body | HTTP thành công |
|---|---|---|---|
| POST | /api/auth/login | email, password | 200 |
| GET | /api/routes | Bộ lọc hỗ trợ | 200 |
| GET | /api/stops | Bộ lọc điểm đón | 200 |
| GET | /api/vehicles | Bộ lọc hỗ trợ | 200 |
| GET | /api/drivers | Bộ lọc hỗ trợ | 200 |
| GET | /api/trips | route, status | 200 |
| GET | /api/bookings | status, bookingCode | 200 |
| POST | /api/routes | Thông tin tuyến | 201 |
| PUT | /api/routes/:id | ID và dữ liệu cập nhật | 200 |
| DELETE | /api/routes/:id | ID tuyến | 200 |
| GET | /api/auth/profile | JWT | 200 |
| PUT | /api/auth/profile | fullname, phone | 200 |
| POST | /api/bookings | trip, pickupStop, quantity, note | 201 |
| DELETE | /api/bookings/:id | ID vé | 200 |
| GET | /api/bookings/:id | ID vé | 200 |

Quyền truy cập được trình bày tại mục 7.

## 8.2. API đăng nhập

POST /api/auth/login

Request:

```json
{
  "email": "{{adminEmail}}",
  "password": "{{adminPassword}}"
}
```

Response minh họa:

```json
{
  "success": true,
  "token": "JWT_TOKEN",
  "user": {
    "role": "admin"
  }
}
```

HTTP 200 khi đăng nhập thành công.

## 8.3. API thêm tuyến

POST /api/routes

Authorization: Bearer {{adminToken}}

```json
{
  "code": "TEST01",
  "name": "Tuyến kiểm thử",
  "origin": "Nha Trang",
  "destination": "Cam Lâm",
  "distance": 30,
  "duration": 45,
  "price": 60000,
  "active": true
}
```

Response minh họa:

```json
{
  "success": true,
  "data": {
    "_id": "ROUTE_ID"
  }
}
```

HTTP 201.

ID tuyến được lưu vào testRouteId.

## 8.4. API cập nhật tuyến

PUT /api/routes/{{testRouteId}}

Authorization: Bearer {{adminToken}}

```json
{
  "code": "TEST01",
  "name": "Tuyến kiểm thử đã cập nhật",
  "origin": "Nha Trang",
  "destination": "Cam Lâm",
  "distance": 35,
  "duration": 50,
  "price": 65000,
  "active": true
}
```

HTTP 200 khi cập nhật thành công.

## 8.5. API xóa tuyến

DELETE /api/routes/{{testRouteId}}

Authorization: Bearer {{adminToken}}

Không yêu cầu Request Body.

HTTP 200 khi xóa thành công.

## 8.6. API cập nhật hồ sơ

PUT /api/auth/profile

Authorization: Bearer {{passengerToken}}

```json
{
  "fullname": "Đỗ Trung Ngọc Bảo - Demo"
}
```

HTTP 200.

## 8.7. API đặt vé

POST /api/bookings

Authorization: Bearer {{passengerToken}}

```json
{
  "trip": "{{tripId}}",
  "pickupStop": "{{stopId}}",
  "quantity": 1,
  "note": "Dat ve kiem thu Postman"
}
```

Response minh họa:

```json
{
  "success": true,
  "data": {
    "_id": "BOOKING_ID",
    "quantity": 1,
    "totalPrice": 70000,
    "status": "confirmed"
  }
}
```

HTTP 201.

ID vé được lưu vào bookingId.

## 8.8. API hủy vé

DELETE /api/bookings/{{bookingId}}

Authorization: Bearer {{passengerToken}}

Response minh họa:

```json
{
  "success": true,
  "data": {
    "status": "cancelled"
  }
}
```

HTTP 200.

## 8.9. API xem chi tiết vé

GET /api/bookings/{{bookingId}}

Authorization: Bearer {{passengerToken}}

Response minh họa:

```json
{
  "success": true,
  "data": {
    "_id": "BOOKING_ID",
    "status": "cancelled"
  }
}
```

HTTP 200.

Các JSON trên là mẫu minh họa cấu trúc phản hồi.
Request, Authorization và Scripts đầy đủ
được cung cấp trong Postman Collection.

---

# 9. XÁC THỰC VÀ PHÂN QUYỀN

## 9.1. Authentication

- Người dùng nhập Email và mật khẩu.
- Backend tìm tài khoản.
- bcryptjs kiểm tra mật khẩu.
- Kiểm tra trạng thái tài khoản.
- Tạo JWT nếu thông tin hợp lệ.
- Client gửi Bearer Token khi gọi API.

## 9.2. Authorization

| Chức năng | Admin | Passenger | Driver |
|---|---|---|---|
| Quản lý tuyến | Có | Không | Không |
| Quản lý phương tiện | Có | Không | Không |
| Quản lý tài xế | Có | Không | Không |
| Xem chuyến | Toàn hệ thống | Chuyến phù hợp | Chuyến được giao |
| Đặt vé | Không | Có | Không |
| Xem vé | Toàn hệ thống | Vé cá nhân | Vé thuộc chuyến |
| Xác nhận lên xe | Có | Không | Theo chuyến |
| Quản lý trạng thái chuyến | Có | Không | Theo chuyến |

## 9.3. Bảo mật

- Băm mật khẩu.
- Kiểm tra JWT và thời hạn Token.
- Kiểm tra quyền sở hữu tài nguyên.
- Kiểm tra trạng thái tài khoản.
- Sử dụng HTTPS.
- Quản lý bí mật bằng biến môi trường.
- Không công khai JWT_SECRET, Token còn hiệu lực
  hoặc Connection String chứa mật khẩu.
- Tài khoản demo chỉ sử dụng cho kiểm thử.

---

# 10. XỬ LÝ LỖI

| HTTP | Ý nghĩa |
|---|---|
| 200 OK | Thành công |
| 201 Created | Tạo dữ liệu thành công |
| 400 Bad Request | Dữ liệu hoặc ID không hợp lệ |
| 401 Unauthorized | Chưa xác thực hoặc Token không hợp lệ |
| 403 Forbidden | Không có quyền |
| 404 Not Found | Không tìm thấy tài nguyên |
| 409 Conflict | Xung đột dữ liệu hoặc trạng thái |
| 500 Internal Server Error | Lỗi máy chủ |

Ví dụ lỗi xác thực:

```json
{
  "success": false,
  "message": "Vui lòng đăng nhập"
}
```

Ví dụ lỗi quyền sở hữu:

```json
{
  "success": false,
  "message": "Bạn không có quyền xem vé này"
}
```

---

# 11. THIẾT KẾ GIAO DIỆN

## 11.1. Website

| Khu vực | Nội dung |
|---|---|
| Header | Logo và tài khoản quản trị |
| Sidebar | Điều hướng chức năng |
| Dashboard | Thống kê vận tải |
| Nội dung | Danh sách và biểu mẫu |
| Thao tác | Thêm, sửa, xóa, tìm kiếm, lọc |
| Footer | Đỗ Trung Ngọc Bảo – FinalExam 2026 |

Wireframe tổng quát:

```text
+-------------------------------------------+
| OCEAN EXPRESS          Tài khoản Admin    |
+------------+------------------------------+
| Dashboard  | Thống kê hệ thống            |
| Tuyến xe   |                              |
| Điểm đón   | Tìm kiếm / Thêm mới          |
| Phương tiện|                              |
| Tài xế     | Danh sách dữ liệu            |
| Chuyến xe  |                              |
| Hành khách | Thao tác sửa / xóa           |
| Vé xe      |                              |
+------------+------------------------------+
| Đỗ Trung Ngọc Bảo - FinalExam 2026        |
+-------------------------------------------+
```

## 11.2. Điều hướng Mobile

```mermaid
flowchart TD
    A[Đăng nhập] --> B{Vai trò}
    B -->|Passenger| C[Trang chủ hành khách]
    B -->|Driver| D[Trang chủ tài xế]
    C --> E[Danh sách chuyến]
    E --> F[Chi tiết chuyến]
    F --> G[Đặt vé]
    C --> H[Vé cá nhân]
    H --> I[Chi tiết vé]
    C --> J[Hồ sơ]
    D --> K[Chuyến được phân công]
    K --> L[Danh sách hành khách]
    L --> M[Xác nhận lên xe]
    K --> N[Cập nhật trạng thái chuyến]
```

## 11.3. Kỹ thuật Mobile

- React Native và Expo.
- Component, Props, State.
- useState, useEffect, useCallback.
- Stack Navigation và Tab Navigation.
- Axios API Service.
- SecureStore.
- Expo Location.
- Loading, Empty và Error State.
- Xử lý lỗi kết nối mạng.

---

# 12. KIỂM THỬ POSTMAN

## 12.1. Kết quả kiểm thử cơ bản

| STT | Kịch bản | HTTP | Kết quả |
|---|---|---|---|
| 01 | Đăng nhập Admin | 200 | PASS |
| 02 | Danh sách tuyến | 200 | PASS |
| 03 | Danh sách điểm đón | 200 | PASS |
| 04 | Danh sách phương tiện | 200 | PASS |
| 05 | Danh sách tài xế | 200 | PASS |
| 06 | Danh sách chuyến | 200 | PASS |
| 07 | Danh sách vé | 200 | PASS |
| 08 | Thêm tuyến | 201 | PASS |
| 09 | Sửa tuyến | 200 | PASS |
| 10 | Xóa tuyến | 200 | PASS |
| 11 | Đăng nhập Passenger | 200 | PASS |
| 12 | Xem hồ sơ | 200 | PASS |
| 13 | Cập nhật hồ sơ | 200 | PASS |
| 14 | Đặt vé | 201 | PASS |
| 15 | Hủy vé | 200 | PASS |
| 16 | Xem vé đã hủy | 200 | PASS |
| 17 | Thiếu Token | 401 | PASS |
| 18 | Passenger truy cập tài nguyên Admin | 403 | PASS |
| 19 | ObjectId không hợp lệ | 400 | PASS |
| 20 | Đặt số ghế âm | 400 | PASS |
| 21 | Truy cập vé người khác | 403 | PASS |

## 12.2. Tổng hợp

- Tổng số Request cơ bản: 21.
- Số API khác nhau được kiểm thử: 15.
- Kết quả thực hành ghi nhận: 21/21 PASS.
- Tỷ lệ đạt nhóm cơ bản: 100%.

Tỷ lệ trên không đại diện cho toàn bộ 38 REST API.

## 12.3. Kiểm thử tài xế

| Method | Endpoint | Chức năng |
|---|---|---|
| POST | /api/auth/login | Đăng nhập |
| GET | /api/trips | Xem chuyến |
| GET | /api/bookings | Xem hành khách |
| PUT | /api/bookings/:id/board | Xác nhận lên xe |
| PUT | /api/trips/:id/status | Khởi hành |
| PUT | /api/bookings/:id/complete | Hoàn thành vé |
| PUT | /api/trips/:id/status | Hoàn thành chuyến |

Tài xế phải được phân công chuyến tương ứng.

## 12.4. Kiểm thử dữ liệu không hợp lệ

```json
{
  "trip": "{{tripId}}",
  "pickupStop": "{{stopId}}",
  "quantity": -1,
  "note": "Kiem thu du lieu khong hop le"
}
```

Kết quả ghi nhận:

- HTTP 400 Bad Request.
- Backend từ chối số lượng ghế âm.
- Trạng thái: PASS.

## 12.5. Kiểm thử quyền sở hữu

Sử dụng Token của hành khách A
để truy cập vé của hành khách B.

Kết quả ghi nhận:

- HTTP 403 Forbidden.
- Backend từ chối truy cập.
- Trạng thái: PASS.

## 12.6. Tài nguyên kiểm thử

- [Postman Collection](./postman/OceanExpress.postman_collection.json)
- [Postman Environment](./postman/OceanExpress.postman_environment.json)
- [Hình ảnh minh chứng](./screenshots)
- [README và tài khoản kiểm thử](./README.md)

---

# 13. KIỂM THỬ TÍCH HỢP VÀ NGHIỆM THU

| Mã | Nội dung | Kết quả hoặc tiêu chí |
|---|---|---|
| T01 | Đăng nhập theo vai trò | Đối chiếu minh chứng |
| T02 | Web tạo chuyến | Mobile nhận dữ liệu |
| T03 | Mobile đặt vé | PASS |
| T04 | Mobile cập nhật điểm đón | Đối chiếu minh chứng |
| T05 | Hủy vé | PASS |
| T06 | Thiếu Token | PASS – HTTP 401 |
| T07 | Sai quyền | PASS – HTTP 403 |
| T08 | Truy cập vé người khác | PASS – HTTP 403 |
| T09 | Số ghế âm | PASS – HTTP 400 |
| T10 | Đặt vượt sức chứa | Backend phải từ chối |
| T11 | Mất kết nối mạng | Đối chiếu minh chứng |
| T12 | GPS | Đối chiếu minh chứng |
| T13 | Tài xế xác nhận lên xe | Đối chiếu minh chứng |
| T14 | Đặt vé đồng thời | Không vượt sức chứa |
| T15 | Cài APK Android | Đã cài đặt |
| T16 | API Health Check | PASS |
| T17 | Website Dashboard | PASS |
| T18 | Token hết hạn | HTTP 401 |

Các trường hợp chưa có kết quả thực tế
được giữ dưới dạng tiêu chí nghiệm thu.

## Đồng bộ Website và Mobile

- Admin tạo hoặc cập nhật chuyến.
- Backend lưu MongoDB.
- Mobile tải dữ liệu mới.
- Hành khách đặt vé.
- Backend lưu Booking.
- Website tải danh sách vé.
- Admin kiểm tra dữ liệu tương ứng.

---

# 14. TRIỂN KHAI HỆ THỐNG

## 14.1. Backend

Hosting: Render.

https://ocean-express-nha-trang.onrender.com

Biến môi trường:

- PORT
- MONGO_URI
- JWT_SECRET
- JWT_EXPIRES_IN
- NODE_ENV

## 14.2. Database

MongoDB Atlas lưu trữ dữ liệu tập trung
và được truy cập thông qua Backend.

## 14.3. Mobile

- React Native.
- Expo.
- Android.
- EAS Build.
- Phiên bản ứng dụng: 1.0.1.

Lệnh đóng gói:

```bash
eas build --platform android --profile preview
```

[Tải APK Android](https://expo.dev/accounts/dotrungngocbao/projects/mobile/builds/3b8b7499-1cde-46dd-a8a6-fe09d94c5c7f)

### Tích hợp đăng nhập Website và Android

Hệ thống cho phép quản trị viên sử dụng cùng một tài khoản
để đăng nhập trên Website và Android.

- Website: Quản lý toàn bộ hệ thống vận tải.
- Android: Xem Dashboard thống kê và quản lý hồ sơ cá nhân.
- Hai nền tảng sử dụng chung REST API và MongoDB.
- Phân quyền được kiểm tra tại Backend bằng JWT và Middleware.
- Giữ nguyên các chức năng của hành khách và tài xế.

## 14.4. Quản lý mã nguồn

[GitHub FinalExam](https://github.com/DoTrungNgocBao/FinalExam)

---

# 15. KẾ HOẠCH THỰC HIỆN

| Giai đoạn | Nội dung |
|---|---|
| 1. Phân tích | Bài toán, vai trò và yêu cầu |
| 2. Thiết kế | Database, API, MVC và giao diện |
| 3. Xây dựng | Backend, Website và Mobile |
| 4. Tích hợp | REST API và đồng bộ dữ liệu |
| 5. Kiểm thử | Postman, phân quyền và nghiệp vụ |
| 6. Triển khai | Render và APK Android |
| 7. Nghiệm thu | README, DOC, screenshots và video |

---

# 16. ĐỐI CHIẾU YÊU CẦU GIẢNG VIÊN

| STT | Yêu cầu | Nội dung triển khai |
|---|---|---|
| 1 | NodeJS | NodeJS và ExpressJS |
| 2 | MVC | Models, Views, Controllers, Routes |
| 3 | Tối thiểu 3 Collection nghiệp vụ | 5 Collection |
| 4 | Quản lý tài khoản | users |
| 5 | Tối thiểu 15 REST API | 38 API |
| 6 | CRUD | Quản lý dữ liệu vận tải |
| 7 | Tìm kiếm và lọc | Website và API |
| 8 | Authentication | JWT |
| 9 | Authorization | 3 vai trò |
| 10 | Tối thiểu 5 trang Web | 8 nhóm trang |
| 11 | Tối thiểu 5 màn hình Mobile | Passenger và Driver |
| 12 | Component, Props | React Native |
| 13 | State, Hooks | useState, useEffect, useCallback |
| 14 | Navigation | Stack và Tab |
| 15 | API Service | mobile/services/api.js |
| 16 | Tính năng thiết bị | GPS và trạng thái mạng |
| 17 | Loading, Empty, Error | Xử lý giao diện |
| 18 | Đồng bộ dữ liệu | Website, Mobile, MongoDB |
| 19 | Postman | Collection và Environment |
| 20 | HTTPS | Render |
| 21 | APK | EAS Build |
| 22 | Mã nguồn | GitHub |
| 23 | Tài liệu | README.md và DOC.md |
| 24 | Minh chứng | screenshots |
| 25 | Video demo | Google Drive |
| 26 | Tài khoản kiểm thử | 4 tài khoản trong README |

---

# 17. HƯỚNG DẪN BẢO TRÌ

- Kiểm tra Render khi Website không phản hồi.
- Kiểm tra MongoDB Atlas khi Backend mất kết nối.
- Kiểm tra API Base URL trên Mobile.
- Đăng nhập lại khi Token hết hạn.
- Sử dụng chuyến xe còn hiệu lực khi đặt vé.
- Cập nhật ID kiểm thử trong Postman.
- Sao lưu dữ liệu tại nơi riêng tư.
- Thay đổi mật khẩu demo sau khi chấm bài.

---

# 18. HẠN CHẾ VÀ HƯỚNG PHÁT TRIỂN

## Hạn chế

- Chưa tích hợp thanh toán trực tuyến thực tế.
- Chưa tích hợp QR Code vé.
- Cần mở rộng kiểm thử tự động và đồng thời.
- Chưa phát hành trên kho ứng dụng chính thức.

## Hướng phát triển

- Thanh toán trực tuyến.
- Vé điện tử QR Code.
- Theo dõi phương tiện theo thời gian thực.
- Tích hợp bản đồ.
- Thông báo chuyến xe.
- Báo cáo doanh thu.
- Phát triển phiên bản iOS.

---

# 19. LIÊN KẾT NGHIỆM THU

| Thành phần | Liên kết |
|---|---|
| GitHub | [FinalExam](https://github.com/DoTrungNgocBao/FinalExam) |
| Website | [Ocean Express](https://ocean-express-nha-trang.onrender.com) |
| Backend | [Health Check](https://ocean-express-nha-trang.onrender.com/api/health) |
| Android | [Tải APK](https://expo.dev/accounts/dotrungngocbao/projects/mobile/builds/3b8b7499-1cde-46dd-a8a6-fe09d94c5c7f) |
| README | [Hướng dẫn và tài khoản](./README.md) |
| Postman Collection | [Collection JSON](./postman/OceanExpress.postman_collection.json) |
| Postman Environment | [Environment JSON](./postman/OceanExpress.postman_environment.json) |
| Minh chứng | [Screenshots](./screenshots) |
| Video demo | [Xem video](https://drive.google.com/file/d/1FOFxUrY1Er2J28nPZ1giz-ZWszCfKUjG/view?usp=sharing) |

---

# 20. KẾT LUẬN

Ocean Express Nha Trang là hệ thống quản lý vận tải
hành khách và đặt vé trực tuyến, tích hợp Website,
Mobile, Backend RESTful API và MongoDB Atlas.

Dự án vận dụng mô hình MVC, JWT, phân quyền,
kiểm tra dữ liệu, React Native, Postman,
triển khai HTTPS và đóng gói APK Android.

Quá trình thực hiện giúp sinh viên củng cố kiến thức
lập trình Full-stack, thiết kế cơ sở dữ liệu,
kiểm thử và triển khai ứng dụng thực tế.

---

<div align="center">

## DEVELOPED BY ĐỖ TRUNG NGỌC BẢO

**CD-CNTT18A · CD-CNTT18A05**

**CHỦ ĐỀ 15 – FINAL EXAM 2026**

### OCEAN EXPRESS NHA TRANG

🌊 Kết nối hành trình – Nâng tầm trải nghiệm.

</div>
