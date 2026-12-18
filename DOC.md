# 🚌 OCEAN EXPRESS NHA TRANG

# TÀI LIỆU PHÂN TÍCH, THIẾT KẾ VÀ TRIỂN KHAI HỆ THỐNG

---

## 1. THÔNG TIN DỰ ÁN

| Nội dung | Thông tin |
|---|---|
| Sinh viên | Đỗ Trung Ngọc Bảo |
| Mã sinh viên | CD-CNTT18A05 |
| Lớp | CD-CNTT18A |
| Đề tài | 15 : OCEAN EXPRESS NHA TRANG |
| Loại dự án | FinalExam |
| Công nghệ | NodeJS và React Native |
| Năm thực hiện | 2026 |

---

## 2. PHÂN TÍCH BÀI TOÁN

### 2.1. Đặt vấn đề

Việc quản lý vận tải hành khách bằng phương pháp thủ công có thể gây khó khăn trong quá trình quản lý lịch trình, phương tiện, tài xế, số lượng ghế và thông tin đặt vé.

Ocean Express Nha Trang được xây dựng nhằm hỗ trợ số hóa các nghiệp vụ quản lý vận tải và đặt vé trực tuyến.

### 2.2. Mục tiêu

- Quản lý dữ liệu vận tải tập trung.
- Hỗ trợ hành khách đặt vé trực tuyến.
- Quản lý lịch trình và số lượng ghế.
- Hỗ trợ tài xế theo dõi chuyến xe.
- Xây dựng Website quản trị.
- Xây dựng ứng dụng Mobile.
- Bảo vệ dữ liệu bằng xác thực và phân quyền.
- Đồng bộ dữ liệu giữa các thành phần.

### 2.3. Phạm vi hệ thống

Hệ thống bao gồm:

- Website quản trị.
- RESTful API.
- Ứng dụng Mobile hành khách.
- Ứng dụng Mobile tài xế.
- Cơ sở dữ liệu MongoDB Atlas.

---

## 3. PHÂN TÍCH YÊU CẦU CHỨC NĂNG

### 3.1. Quản trị viên

| Mã | Chức năng |
|---|---|
| AD01 | Đăng nhập |
| AD02 | Xem Dashboard |
| AD03 | Quản lý tuyến xe |
| AD04 | Quản lý điểm đón |
| AD05 | Quản lý phương tiện |
| AD06 | Quản lý tài xế |
| AD07 | Quản lý chuyến xe |
| AD08 | Quản lý hành khách |
| AD09 | Quản lý vé |

### 3.2. Hành khách

| Mã | Chức năng |
|---|---|
| PA01 | Đăng ký |
| PA02 | Đăng nhập |
| PA03 | Xem danh sách chuyến xe |
| PA04 | Xem thông tin chuyến xe |
| PA05 | Chọn điểm đón |
| PA06 | Đặt vé |
| PA07 | Xem danh sách vé cá nhân |
| PA08 | Xem chi tiết vé |
| PA09 | Hủy vé |
| PA10 | Cập nhật hồ sơ |
| PA11 | Đăng xuất |

### 3.3. Tài xế

| Mã | Chức năng |
|---|---|
| DR01 | Đăng nhập |
| DR02 | Xem chuyến xe được phân công |
| DR03 | Xem danh sách hành khách |
| DR04 | Xác nhận hành khách lên xe |
| DR05 | Cập nhật trạng thái chuyến |
| DR06 | Hoàn thành chuyến xe |
| DR07 | Đăng xuất |

---

## 4. YÊU CẦU PHI CHỨC NĂNG

- Giao diện dễ sử dụng.
- Website có khả năng thích ứng với kích thước màn hình.
- API trao đổi dữ liệu bằng JSON.
- Dữ liệu được lưu trữ tập trung.
- Mật khẩu được băm trước khi lưu.
- Phân quyền dựa trên vai trò.
- Kiểm tra dữ liệu đầu vào.
- Xử lý lỗi rõ ràng.
- Kết nối API bằng HTTPS khi triển khai.
- Mã nguồn được tổ chức để thuận tiện bảo trì.
- Ứng dụng có khả năng xử lý trạng thái mất kết nối mạng.

---

## 5. KIẾN TRÚC TỔNG THỂ

```mermaid
flowchart TD
    A[Admin Website] --> B[Express Backend]
    C[Passenger Mobile] -->|HTTPS| B
    D[Driver Mobile] -->|HTTPS| B
    E[Postman] -->|HTTPS| B
    B --> F[Routes]
    F --> G[Authentication and Authorization]
    G --> H[Controllers]
    H --> I[Mongoose Models]
    I --> J[(MongoDB Atlas)]
    H --> K[EJS Views]
    K --> A
```

### 5.1. Client

Website và ứng dụng Mobile là các thành phần tương tác với người dùng.

### 5.2. Server

NodeJS và ExpressJS chịu trách nhiệm:

- Tiếp nhận yêu cầu.
- Xác thực.
- Phân quyền.
- Kiểm tra dữ liệu.
- Xử lý nghiệp vụ.
- Truy vấn cơ sở dữ liệu.
- Trả kết quả.

### 5.3. Database

MongoDB Atlas lưu trữ dữ liệu hệ thống và hỗ trợ truy cập tập trung từ Backend.

---

## 6. MÔ HÌNH MVC

### Model

Định nghĩa cấu trúc Collection, kiểu dữ liệu và tham chiếu giữa các thực thể.

### View

Sử dụng EJS để hiển thị giao diện Website quản trị.

### Controller

Xử lý yêu cầu HTTP và các nghiệp vụ của hệ thống.

### Route

Định nghĩa Endpoint, HTTP Method và Controller tương ứng.

### Middleware

Kiểm tra Token, vai trò và điều kiện truy cập trước khi thực hiện nghiệp vụ.

### Luồng xử lý

```mermaid
sequenceDiagram
    participant C as Client
    participant R as Route
    participant M as Middleware
    participant CT as Controller
    participant DB as MongoDB

    C->>R: HTTP Request
    R->>M: Kiểm tra quyền truy cập
    M->>CT: Yêu cầu hợp lệ
    CT->>DB: Truy vấn dữ liệu
    DB-->>CT: Kết quả
    CT-->>C: HTTP Response
```

---

## 7. THIẾT KẾ CƠ SỞ DỮ LIỆU

Tên cơ sở dữ liệu: oceanexpress.

### 7.1. Collection users

| Field | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Khóa định danh |
| fullname | String | Họ tên |
| email | String | Email |
| phone | String | Số điện thoại |
| password | String | Mật khẩu đã băm |
| role | String | Vai trò |
| active | Boolean | Trạng thái tài khoản |

Vai trò gồm admin, passenger và driver.

### 7.2. Collection routes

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
| active | Boolean | Trạng thái hoạt động |

### 7.3. Collection stops

| Field | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | ID điểm đón |
| route | ObjectId | Tham chiếu tuyến xe |
| name | String | Tên điểm đón |
| address | String | Địa chỉ |
| offsetMinutes | Number | Thời gian chênh lệch |

### 7.4. Collection vehicles

| Field | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | ID phương tiện |
| name | String | Tên phương tiện |
| plateNumber | String | Biển số |
| capacity | Number | Sức chứa |

### 7.5. Collection trips

| Field | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | ID chuyến |
| route | ObjectId | Tham chiếu tuyến |
| vehicle | ObjectId | Tham chiếu phương tiện |
| driver | ObjectId | Tham chiếu tài xế |
| departureTime | Date | Thời gian khởi hành |
| arrivalTime | Date | Thời gian đến |
| capacity | Number | Tổng số ghế |
| bookedSeats | Number | Số ghế đã đặt |
| price | Number | Giá vé |
| status | String | Trạng thái |

### 7.6. Collection bookings

| Field | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | ID vé |
| bookingCode | String | Mã vé |
| passenger | ObjectId | Hành khách |
| trip | ObjectId | Chuyến xe |
| pickupStop | ObjectId | Điểm đón |
| quantity | Number | Số lượng ghế |
| totalPrice | Number | Tổng tiền |
| status | String | Trạng thái vé |
| note | String | Ghi chú |
| boardedAt | Date | Thời điểm lên xe |
| createdAt | Date | Thời điểm tạo |
| updatedAt | Date | Thời điểm cập nhật |

---

## 8. SƠ ĐỒ ERD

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

### Quan hệ dữ liệu

- Một hành khách có nhiều vé.
- Một tài xế có thể được phân công nhiều chuyến.
- Một tuyến có nhiều điểm đón.
- Một tuyến có nhiều chuyến xe.
- Một phương tiện có thể phục vụ nhiều chuyến.
- Một chuyến xe có nhiều vé.
- Một điểm đón có thể được chọn trong nhiều vé.

---

## 9. THIẾT KẾ RESTFUL API

Base URL:

https://ocean-express-nha-trang.onrender.com

API Base URL:

https://ocean-express-nha-trang.onrender.com/api

### 9.1. Authentication

| Method | Endpoint | Chức năng |
|---|---|---|
| POST | /api/auth/register | Đăng ký |
| POST | /api/auth/login | Đăng nhập |
| GET | /api/auth/profile | Xem hồ sơ |
| PUT | /api/auth/profile | Cập nhật hồ sơ |

### 9.2. Routes

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/routes | Danh sách tuyến |
| POST | /api/routes | Thêm tuyến |
| PUT | /api/routes/:id | Cập nhật tuyến |
| DELETE | /api/routes/:id | Xóa tuyến |

### 9.3. Stops

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/stops | Danh sách điểm đón |
| POST | /api/stops | Thêm điểm đón |
| PUT | /api/stops/:id | Cập nhật điểm đón |
| DELETE | /api/stops/:id | Xóa điểm đón |

### 9.4. Vehicles

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/vehicles | Danh sách phương tiện |
| POST | /api/vehicles | Thêm phương tiện |
| PUT | /api/vehicles/:id | Cập nhật phương tiện |
| DELETE | /api/vehicles/:id | Xóa phương tiện |

### 9.5. Drivers

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/drivers | Danh sách tài xế |
| POST | /api/drivers | Thêm tài xế |
| PUT | /api/drivers/:id | Cập nhật tài xế |
| DELETE | /api/drivers/:id | Xóa tài xế theo điều kiện nghiệp vụ |

### 9.6. Trips

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/trips | Danh sách chuyến |
| POST | /api/trips | Thêm chuyến |
| PUT | /api/trips/:id | Cập nhật chuyến |
| DELETE | /api/trips/:id | Xóa chuyến |
| PUT | /api/trips/:id/status | Cập nhật trạng thái |

### 9.7. Bookings

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/bookings | Danh sách vé |
| GET | /api/bookings/:id | Chi tiết vé |
| POST | /api/bookings | Đặt vé |
| PUT | /api/bookings/:id | Cập nhật thông tin vé |
| DELETE | /api/bookings/:id | Hủy vé |
| PUT | /api/bookings/:id/board | Xác nhận lên xe |
| PUT | /api/bookings/:id/complete | Hoàn thành vé |

### 9.8. Health Check

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/health | Kiểm tra trạng thái Backend |

Các API đã được xác nhận thông qua Postman được liệt kê tại mục 15. Các API bổ sung cần đối chiếu với Routes và Controllers của phiên bản mã nguồn nộp bài.

---

## 10. MẪU REQUEST VÀ RESPONSE

### 10.1. Đăng nhập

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
  "message": "Đăng nhập thành công",
  "token": "JWT_TOKEN",
  "user": {
    "role": "admin"
  }
}
```

### 10.2. Tạo tuyến xe

POST /api/routes

Authorization: Bearer adminToken.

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

HTTP 201 khi tạo thành công.

### 10.3. Đặt vé

POST /api/bookings

Authorization: Bearer passengerToken.

```json
{
  "trip": "{{tripId}}",
  "pickupStop": "{{stopId}}",
  "quantity": 1,
  "note": "Dat ve kiem thu Postman"
}
```

Response minh họa rút gọn:

```json
{
  "success": true,
  "message": "Đặt vé thành công",
  "data": {
    "quantity": 1,
    "totalPrice": 70000,
    "status": "confirmed"
  }
}
```

### 10.4. Hủy vé

DELETE /api/bookings/:id

Response minh họa rút gọn:

```json
{
  "success": true,
  "message": "Hủy vé thành công",
  "data": {
    "status": "cancelled"
  }
}
```

### 10.5. Cập nhật hồ sơ

PUT /api/auth/profile

```json
{
  "fullname": "Đỗ Trung Ngọc Bảo - Demo"
}
```

---

## 11. XÁC THỰC VÀ PHÂN QUYỀN

### 11.1. Authentication

- Người dùng cung cấp Email và mật khẩu.
- Backend tìm tài khoản.
- bcryptjs kiểm tra mật khẩu.
- Backend kiểm tra trạng thái tài khoản.
- JWT được tạo khi đăng nhập hợp lệ.
- Client sử dụng Token cho API yêu cầu xác thực.

### 11.2. Authorization

| Chức năng | Admin | Passenger | Driver |
|---|---|---|---|
| Quản lý tuyến xe | Có | Không | Không |
| Quản lý phương tiện | Có | Không | Không |
| Quản lý tài xế | Có | Không | Không |
| Xem chuyến xe | Toàn hệ thống | Chuyến phù hợp | Chuyến được phân công |
| Đặt vé | Không phải vai trò chính | Có | Không |
| Xem vé | Toàn hệ thống | Vé cá nhân | Vé thuộc chuyến được phân công |
| Xác nhận lên xe | Theo quyền | Không | Theo chuyến |
| Quản lý trạng thái chuyến | Có | Không | Theo chuyến |

### 11.3. Kiểm tra quyền sở hữu

Ngoài kiểm tra vai trò, hệ thống phải kiểm tra người dùng có quyền đối với tài nguyên đang truy cập hay không.

Hành khách không được xem vé thuộc tài khoản hành khách khác.

---

## 12. QUY TRÌNH NGHIỆP VỤ

### 12.1. Đặt vé

```mermaid
flowchart TD
    A[Đăng nhập] --> B[Chọn chuyến xe]
    B --> C[Chọn điểm đón]
    C --> D[Nhập số lượng ghế]
    D --> E{Dữ liệu hợp lệ}
    E -->|Không| F[Trả lỗi]
    E -->|Có| G{Đủ số ghế}
    G -->|Không| F
    G -->|Có| H[Tính tổng tiền]
    H --> I[Tạo Booking]
    I --> J[Cập nhật bookedSeats]
    J --> K[Trả kết quả]
```

Tổng tiền = Số lượng ghế × Giá vé chuyến.

Số ghế còn trống = capacity − bookedSeats.

### 12.2. Hủy vé

- Kiểm tra Token.
- Kiểm tra quyền sở hữu vé.
- Kiểm tra trạng thái và thời gian chuyến.
- Chuyển vé sang cancelled nếu hợp lệ.
- Giảm số ghế đã đặt tương ứng.
- Trả kết quả cho người dùng.

### 12.3. Tài xế quản lý chuyến

- Đăng nhập tài khoản Driver.
- Xem chuyến được phân công.
- Kiểm tra danh sách hành khách.
- Xác nhận hành khách lên xe.
- Cập nhật trạng thái chuyến.
- Hoàn thành chuyến theo điều kiện nghiệp vụ.

---

## 13. SƠ ĐỒ TRẠNG THÁI

### 13.1. Trạng thái chuyến xe

```mermaid
stateDiagram-v2
    [*] --> scheduled
    scheduled --> departed
    departed --> completed
    scheduled --> cancelled
    completed --> [*]
    cancelled --> [*]
```

### 13.2. Trạng thái vé

```mermaid
stateDiagram-v2
    [*] --> confirmed
    confirmed --> boarded
    boarded --> completed
    confirmed --> cancelled
    completed --> [*]
    cancelled --> [*]
```

Các chuyển đổi trạng thái được kiểm tra dựa trên vai trò và điều kiện nghiệp vụ.

---

## 14. XỬ LÝ LỖI

| HTTP Code | Ý nghĩa |
|---|---|
| 200 | Thành công |
| 201 | Tạo dữ liệu thành công |
| 400 | Dữ liệu không hợp lệ |
| 401 | Chưa xác thực |
| 403 | Không có quyền |
| 404 | Không tìm thấy |
| 500 | Lỗi máy chủ |
| 409 | Xung đột dữ liệu hoặc trạng thái nghiệp vụ |

Ví dụ kết quả thực tế khi không có Token:

```json
{
  "success": false,
  "message": "Vui lòng đăng nhập"
}
```

Ví dụ khi không có quyền quản lý:

```json
{
  "success": false,
  "message": "Bạn không có quyền thực hiện chức năng này"
}
```

Ví dụ khi hành khách truy cập vé của tài khoản khác:

```json
{
  "success": false,
  "message": "Bạn không có quyền xem vé này"
}
```

---

## 15. KIỂM THỬ POSTMAN

Postman Collection gồm 21 Request, trong đó có 15 cặp HTTP Method và Endpoint nghiệp vụ khác nhau đã được xác nhận thành công.

| STT | Request | HTTP | Kết quả |
|---|---|---|---|
| 01 | Login Admin | 200 | PASS |
| 02 | Get Routes | 200 | PASS |
| 03 | Get Stops | 200 | PASS |
| 04 | Get Vehicles | 200 | PASS |
| 05 | Get Drivers | 200 | PASS |
| 06 | Get Trips | 200 | PASS |
| 07 | Get Bookings | 200 | PASS |
| 08 | Create Route | 201 | PASS |
| 09 | Update Route | 200 | PASS |
| 10 | Delete Route | 200 | PASS |
| 11 | Login Passenger | 200 | PASS |
| 12 | Get Profile | 200 | PASS |
| 13 | Update Profile | 200 | PASS |
| 14 | Create Booking | 201 | PASS |
| 15 | Cancel Booking | 200 | PASS |
| 16 | Get Booking Detail | 200 | PASS |
| 17 | Unauthorized Access | 401 | PASS |
| 18 | Forbidden Access | 403 | PASS |
| 19 | Invalid ID | 400 | PASS |
| 20 | Invalid Input | 400 | PASS |
| 21 | Booking Ownership | 403 | PASS |

### 15.1. Kiểm thử quyền sở hữu vé

Điều kiện:

- Tồn tại hai tài khoản hành khách thử nghiệm.
- Hành khách thứ hai đã tạo vé thành công.
- Hành khách thứ nhất có Token hợp lệ.

Thực hiện:

- Sử dụng Token của hành khách thứ nhất.
- Gửi yêu cầu GET chi tiết vé của hành khách thứ hai.

Kết quả thực tế:

- HTTP 403 Forbidden.
- success: false.
- Không trả thông tin chi tiết vé.

Kết luận: Đạt.

### 15.2. Kiểm thử hủy vé

- Vé được tạo thành công với trạng thái confirmed.
- Hủy vé bằng API DELETE.
- Backend trả HTTP 200.
- Trạng thái vé chuyển thành cancelled.
- Số ghế đã đặt được cập nhật.
- GET chi tiết vé xác nhận kết quả.

Kết luận: Đạt.

### 15.3. Collection Variables

- baseUrl
- adminEmail
- adminPassword
- adminToken
- passengerEmail
- passengerPassword
- passengerToken
- driverToken
- testRouteId
- bookingId
- otherBookingId
- tripId
- stopId

Sử dụng Scripts After response để lưu Token và ID của dữ liệu kiểm thử.

### 15.4. File Postman

### 15.4. Tài nguyên kiểm thử Postman

- [Postman Collection](./postman/OceanExpress.postman_collection.json)
- [Postman Environment](./postman/OceanExpress.postman_environment.json)
- [README.md và tài khoản kiểm thử](./README.md)
- [Hình ảnh minh chứng](./screenshots)

Thông tin đăng nhập kiểm thử 
gbao2984@gmail.com
dtnbdnn29804

---

## 16. KIỂM THỬ TÍCH HỢP

| Trường hợp | Kết quả hoặc nội dung cần kiểm tra |
|---|---|
| Backend kết nối MongoDB | Đã kết nối thành công |
| Mobile đặt vé | Đã tạo vé thành công |
| Admin API đọc vé từ Mobile | Đã nhận dữ liệu vé mới |
| Cập nhật số ghế | Đã xác nhận qua API |
| Hủy vé | Đã xác nhận |
| Tạo chuyến từ Website, đọc từ Mobile | Đối chiếu hình ảnh kiểm thử |
| Mobile cập nhật, Website hiển thị | Đối chiếu hình ảnh kiểm thử |
| Mất kết nối mạng | Đối chiếu hình ảnh kiểm thử |
| GPS và quyền vị trí | Đối chiếu hình ảnh kiểm thử |
| Cài đặt APK | Đã thực hiện trên Android |

---

## 17. THIẾT KẾ MOBILE

Ứng dụng sử dụng React Native và Expo.

Các nhóm màn hình:

- Đăng nhập.
- Đăng ký.
- Trang chủ hành khách.
- Danh sách chuyến xe.
- Chi tiết và đặt vé.
- Vé cá nhân.
- Chi tiết vé.
- Hồ sơ cá nhân.
- Trang chủ tài xế.
- Chuyến xe được phân công.
- Danh sách hành khách.

Kỹ thuật sử dụng:

- Component.
- Props.
- State.
- React Hooks.
- Gọi RESTful API.
- Xử lý trạng thái tải.
- Xử lý lỗi.
- Theo dõi trạng thái kết nối mạng.
- Sử dụng tính năng vị trí thiết bị.

---

## 18. TRIỂN KHAI BACKEND

Backend được triển khai trên Render.

Website:

https://ocean-express-nha-trang.onrender.com

Health Check:

https://ocean-express-nha-trang.onrender.com/api/health

Biến môi trường:

- PORT
- MONGO_URI
- JWT_SECRET
- JWT_EXPIRES_IN
- NODE_ENV

Các giá trị bí mật chỉ được cấu hình trong môi trường chạy ứng dụng.

---

## 19. TRIỂN KHAI MOBILE VÀ APK

- Công nghệ: React Native và Expo.
- Công cụ đóng gói: EAS Build.
- Nền tảng: Android.
- Phiên bản: 1.0.1.
- Logo: Ocean Express.

Lệnh đóng gói:

```bash
eas build --platform android --profile preview
```

Đường dẫn APK:

https://expo.dev/accounts/dotrungngocbao/projects/mobile/builds/5c1122e2-2c6b-4a10-a694-6fdec474f4b9

---

## 20. BẢO MẬT HỆ THỐNG

- Băm mật khẩu bằng bcryptjs.
- Sử dụng JWT.
- Middleware xác thực.
- Middleware phân quyền.
- Kiểm tra quyền sở hữu dữ liệu.
- Kiểm tra dữ liệu đầu vào.
- Kiểm tra ID.
- Sử dụng HTTPS.
- Quản lý bí mật bằng biến môi trường.
- Không công khai thông tin kết nối cơ sở dữ liệu.
- Không công khai mật khẩu và Token.
- Không đưa file sao lưu cơ sở dữ liệu lên GitHub.

---

## 21. HƯỚNG DẪN BẢO TRÌ

- Kiểm tra Render khi Website không phản hồi.
- Kiểm tra MongoDB Atlas khi Backend không kết nối được.
- Kiểm tra API Base URL khi Mobile không tải được dữ liệu.
- Đăng nhập lại khi Token hết hạn.
- Chọn chuyến xe còn hiệu lực khi kiểm thử đặt vé.
- Kiểm tra số ghế và trạng thái chuyến.
- Cập nhật các biến Postman khi thay đổi dữ liệu kiểm thử.
- Sao lưu cơ sở dữ liệu ở nơi riêng tư, không công khai.

---

## 22. HÌNH ẢNH MINH CHỨNG

Các hình ảnh được lưu trong thư mục:

[📁 screenshots](./screenshots)

Bao gồm các nhóm:

- Backend và MongoDB.
- Website quản trị.
- Mobile Passenger.
- Mobile Driver.
- Postman.
- Kiểm thử bảo mật.
- GPS và kết nối mạng.
- Render Deployment.
- EAS Build.
- Cài đặt APK.

---

## 23. HẠN CHẾ VÀ HƯỚNG PHÁT TRIỂN

### Hạn chế

- Chưa tích hợp thanh toán trực tuyến thực tế.
- Chưa có hệ thống thông báo chuyến xe hoàn chỉnh.
- Cần mở rộng kiểm thử tự động.
- Cần kiểm thử tình huống nhiều người đặt ghế đồng thời.
- Chưa phát hành trên kho ứng dụng chính thức.

### Hướng phát triển

- Thanh toán trực tuyến.
- Vé điện tử bằng QR Code.
- Theo dõi phương tiện theo thời gian thực.
- Tích hợp bản đồ.
- Thông báo chuyến xe.
- Báo cáo doanh thu.
- Đánh giá chất lượng dịch vụ.
- Phát triển phiên bản iOS.

---

## 24. LIÊN KẾT DỰ ÁN

| Thành phần | Liên kết |
|---|---|
| GitHub | https://github.com/DoTrungNgocBao/FinalExam |
| Website | https://ocean-express-nha-trang.onrender.com |
| Health Check | https://ocean-express-nha-trang.onrender.com/api/health |
| APK | https://expo.dev/accounts/dotrungngocbao/projects/mobile/builds/5c1122e2-2c6b-4a10-a694-6fdec474f4b9 |
| README | [README.md](./README.md) |
| Postman | [Collection JSON](./postman/OceanExpress.postman_collection.json) |
| Video demo | [Xem video trình diễn dự án](https://drive.google.com/file/d/1FOFxUrY1Er2J28nPZ1giz-ZWszCfKUjG/view?usp=sharing) |
---
---

# 25. API CONTRACT – ĐẶC TẢ GIAO TIẾP API

## 25.1. Thông tin chung

- Base URL: https://ocean-express-nha-trang.onrender.com
- Định dạng trao đổi: JSON.
- Giao thức triển khai: HTTPS.
- Xác thực: JWT Bearer Token.
- Content-Type: application/json.

## 25.2. Đặc tả các API đã kiểm thử

| Method | Endpoint | Quyền truy cập | Tham số hoặc Request Body | HTTP thành công |
|---|---|---|---|---|
| POST | /api/auth/login | Public | email, password | 200 |
| GET | /api/routes | Đã đăng nhập | Bộ lọc theo hỗ trợ của API | 200 |
| GET | /api/stops | Đã đăng nhập | Bộ lọc điểm đón | 200 |
| GET | /api/vehicles | Admin | Không bắt buộc | 200 |
| GET | /api/drivers | Admin | Không bắt buộc | 200 |
| GET | /api/trips | Đã đăng nhập | route, status | 200 |
| GET | /api/bookings | Đã đăng nhập | status, bookingCode | 200 |
| POST | /api/routes | Admin | code, name, origin, destination, distance, duration, price, active | 201 |
| PUT | /api/routes/:id | Admin | ID tuyến và thông tin cập nhật | 200 |
| DELETE | /api/routes/:id | Admin | ID tuyến xe | 200 |
| GET | /api/auth/profile | Đã đăng nhập | JWT Token | 200 |
| PUT | /api/auth/profile | Đã đăng nhập | fullname, phone | 200 |
| POST | /api/bookings | Passenger | trip, pickupStop, quantity, note | 201 |
| DELETE | /api/bookings/:id | Theo quyền sở hữu | ID vé | 200 |
| GET | /api/bookings/:id | Theo quyền truy cập vé | ID vé | 200 |

## 25.3. Đặc tả dữ liệu phản hồi

- Login: Trả success, message, token và thông tin user.
- Get Routes: Trả danh sách tuyến xe.
- Get Stops: Trả danh sách điểm đón.
- Get Vehicles: Trả danh sách phương tiện.
- Get Drivers: Trả danh sách tài xế.
- Get Trips: Trả danh sách chuyến xe và thông tin liên quan.
- Get Bookings: Trả danh sách vé theo quyền truy cập.
- Create Route: Trả thông tin tuyến vừa tạo.
- Update Route: Trả thông tin tuyến sau khi cập nhật.
- Delete Route: Trả kết quả xóa tuyến.
- Get Profile: Trả thông tin hồ sơ người dùng.
- Update Profile: Trả hồ sơ đã cập nhật.
- Create Booking: Trả mã vé, chuyến xe, điểm đón, số ghế, tổng tiền và trạng thái.
- Cancel Booking: Trả thông tin vé với trạng thái cancelled.
- Get Booking Detail: Trả thông tin chi tiết vé và dữ liệu liên quan.

## 25.4. Các mã lỗi

| HTTP Status | Trường hợp |
|---|---|
| 400 Bad Request | Dữ liệu đầu vào hoặc ID không hợp lệ |
| 401 Unauthorized | Chưa đăng nhập hoặc Token không hợp lệ |
| 403 Forbidden | Không có quyền thực hiện hoặc truy cập dữ liệu |
| 404 Not Found | Không tìm thấy tài nguyên |
| 500 Internal Server Error | Lỗi xử lý phía máy chủ |
| 409 | Xung đột dữ liệu hoặc trạng thái nghiệp vụ |

## 25.5. Quy tắc nghiệp vụ

- Mật khẩu được kiểm tra bằng bcryptjs.
- API yêu cầu đăng nhập phải xác thực JWT.
- Người dùng chỉ được thực hiện chức năng phù hợp với vai trò.
- Hành khách không được truy cập vé của hành khách khác.
- Số lượng ghế đặt phải hợp lệ và không vượt quá số ghế còn trống.
- Điểm đón phải phù hợp với tuyến xe.
- Vé chỉ được hủy hoặc cập nhật khi đáp ứng điều kiện nghiệp vụ.
- Tổng tiền được tính ở phía Backend.

## 25.6. Kiểm thử

Chi tiết Request Body, Authorization và Scripts kiểm thử được cung cấp trong:

[OceanExpress.postman_collection.json](./postman/OceanExpress.postman_collection.json)

Collection gồm 21 Request phục vụ kiểm thử nghiệp vụ, xác thực, phân quyền và xử lý lỗi.

## 25.7. Wireframe Website quản trị

| Khu vực | Nội dung |
|---|---|
| Header | Logo Ocean Express, tài khoản quản trị |
| Sidebar | Dashboard, tuyến xe, điểm đón, phương tiện, tài xế, chuyến xe, vé |
| Dashboard | Thống kê hoạt động vận tải |
| Nội dung | Danh sách dữ liệu và biểu mẫu quản lý |
| Thao tác | Thêm, sửa, xóa, tìm kiếm, lọc |
| Footer | Đỗ Trung Ngọc Bảo - FinalExam 2026 |

## 25.8. Thiết kế điều hướng Mobile

```mermaid
flowchart TD
    A[Đăng nhập] --> B{Vai trò}
    B -->|Passenger| C[Trang chủ hành khách]
    B -->|Driver| D[Trang chủ tài xế]
    C --> E[Danh sách chuyến xe]
    E --> F[Chi tiết chuyến]
    F --> G[Đặt vé]
    C --> H[Vé cá nhân]
    H --> I[Chi tiết vé]
    C --> J[Hồ sơ cá nhân]
    D --> K[Chuyến được phân công]
    K --> L[Danh sách hành khách]
    L --> M[Xác nhận lên xe]
    K --> N[Cập nhật trạng thái chuyến]
```

## 25.9. Ràng buộc dữ liệu nghiệp vụ

Các quy tắc cần được kiểm tra khi nghiệm thu:

- Email tài khoản không được trùng.
- Mật khẩu phải được băm trước khi lưu.
- Mã tuyến xe và biển số xe không được trùng.
- Sức chứa phương tiện phải là số nguyên dương.
- Giá vé không được âm.
- Số lượng ghế đặt phải lớn hơn 0.
- Số ghế đã đặt không vượt quá sức chứa.
- Điểm đón phải thuộc tuyến xe tương ứng.
- Thời gian đến phải sau thời gian khởi hành.
- Hành khách chỉ được quản lý vé của mình.
- Tài xế chỉ được xử lý chuyến được phân công.
- Tổng tiền phải được tính tại Backend.
- Không xóa dữ liệu đang được tham chiếu nếu gây mất tính toàn vẹn.
- Kiểm tra tình huống đặt vé đồng thời để tránh vượt sức chứa.

## 25.10. Kế hoạch thực hiện dự án

| Giai đoạn | Nội dung thực hiện |
|---|---|
| 1. Phân tích | Xác định bài toán, vai trò, nghiệp vụ, MongoDB, API Contract và giao diện |
| 2. Xây dựng | Phát triển Backend MVC, Website, JWT, CRUD và Mobile |
| 3. Tích hợp | Kết nối REST API, đồng bộ dữ liệu, kiểm thử phân quyền và nghiệp vụ |
| 4. Nghiệm thu | Deploy Render, build APK, hoàn thiện Postman, README, DOC và video demo |

 ## 25.11. Kịch bản nghiệm thu bổ sung

| Mã | Nội dung | Kết quả mong đợi | Trạng thái |
|---|---|---|---|
| T01 | Đăng nhập theo vai trò | Hiển thị đúng chức năng | Đối chiếu minh chứng |
| T02 | Web tạo chuyến xe | Mobile nhận dữ liệu mới | Đối chiếu minh chứng |
| T03 | Mobile đặt vé | Web hiển thị vé mới | PASS |
| T04 | Mobile sửa vé | Dữ liệu được cập nhật | Đối chiếu minh chứng |
| T05 | Hủy vé | Hoàn lại số ghế tương ứng | PASS |
| T06 | Thiếu token | HTTP 401 | PASS |
| T07 | Sai quyền | HTTP 403 | PASS |
| T08 | Truy cập vé người khác | HTTP 403 | PASS |
| T09 | Đặt vé với số lượng ghế âm | HTTP 400 | PASS |
| T10 | Đặt vượt số ghế | Từ chối đặt vé | Cần xác nhận |
| T11 | Mất kết nối mạng | Thông báo lỗi, không crash | Đối chiếu minh chứng |
| T12 | Quyền truy cập GPS | Xử lý đúng quyền thiết bị | Đối chiếu minh chứng |
| T13 | Tài xế xác nhận lên xe | Trạng thái vé được cập nhật | Đối chiếu minh chứng |
| T14 | Đặt vé đồng thời | Không vượt sức chứa | Cần xác nhận |
| T15 | Cài APK Android | Kết nối API HTTPS | Đã cài đặt, đối chiếu kết nối |

### Kết luận nghiệm thu

Hệ thống đã triển khai các chức năng quản lý vận tải,
đặt vé, xác thực, phân quyền và đồng bộ dữ liệu giữa
Website, Mobile và MongoDB Atlas.

Backend từ chối dữ liệu đặt vé có số lượng ghế âm
và trả về HTTP 400 Bad Request.

Các kết quả kiểm thử được ghi nhận thông qua Postman
và hình ảnh minh chứng trong thư mục screenshots.

### Tài liệu minh chứng

- [Postman Collection](./postman/OceanExpress.postman_collection.json)
- [Postman Environment](./postman/OceanExpress.postman_environment.json)
- [Hình ảnh kiểm thử](./screenshots)
- [README.md](./README.md)

## 25.12. Bảng đối chiếu yêu cầu giảng viên

| Nội dung | Minh chứng |
|---|---|
| Backend MVC | Thư mục backend |
| MongoDB | 5 collection nghiệp vụ và users |
| REST API | API Contract và Postman |
| Website quản trị | Render |
| React Native | Thư mục mobile |
| Kiểm thử | Postman và screenshots |
| APK Android | Liên kết EAS Build |
| Tài liệu | README.md và DOC.md |
| Quản lý mã nguồn | GitHub FinalExam |
| Video demo | [Xem video trình diễn dự án](https://drive.google.com/file/d/1FOFxUrY1Er2J28nPZ1giz-ZWszCfKUjG/view?usp=sharing) |


## PHỤ LỤC: API CONTRACT VÀ KIỂM THỬ REST API

### 1. Thông tin hệ thống

- Dự án: OCEAN EXPRESS NHA TRANG
- Sinh viên: Đỗ Trung Ngọc Bảo
- Lớp: CDCNTT18A
- MSSV: CDCNT18A05
- Backend: NodeJS, Express, MongoDB
- Giao thức: HTTPS
- Định dạng dữ liệu: JSON
- Xác thực: JWT Bearer Token

Base URL:

https://ocean-express-nha-trang.onrender.com

### 2. Danh sách 15 REST API

| STT | Method | Endpoint | Tài khoản kiểm thử | HTTP thành công |
|---|---|---|---|---|
| 01 | POST | /api/auth/login | Admin, Passenger | 200 |
| 02 | GET | /api/routes | Admin | 200 |
| 03 | GET | /api/stops | Admin | 200 |
| 04 | GET | /api/vehicles | Admin | 200 |
| 05 | GET | /api/drivers | Admin | 200 |
| 06 | GET | /api/trips | Admin | 200 |
| 07 | GET | /api/bookings | Admin | 200 |
| 08 | POST | /api/routes | Admin | 201 |
| 09 | PUT | /api/routes/:id | Admin | 200 |
| 10 | DELETE | /api/routes/:id | Admin | 200 |
| 11 | GET | /api/auth/profile | Passenger | 200 |
| 12 | PUT | /api/auth/profile | Passenger | 200 |
| 13 | POST | /api/bookings | Passenger | 201 |
| 14 | DELETE | /api/bookings/:id | Passenger | 200 |
| 15 | GET | /api/bookings/:id | Passenger | 200 |

Danh sách trên được đối chiếu từ Postman Collection.
Các vai trò trong bảng là tài khoản được sử dụng để kiểm thử,
không phải toàn bộ quyền truy cập của Backend.

### 3. API đăng nhập

POST /api/auth/login

Request:

```json
{
  "email": "{{adminEmail}}",
  "password": "{{adminPassword}}"
}
```

Response thành công mong đợi:

```json
{
  "success": true,
  "token": "JWT_TOKEN",
  "user": {
    "role": "admin"
  }
}
```

Token được sử dụng cho các API yêu cầu xác thực.

### 4. API thêm tuyến xe

POST /api/routes

Authorization: Bearer {{adminToken}}

Request:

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

Response mong đợi: HTTP 201.

```json
{
  "success": true,
  "data": {
    "_id": "ROUTE_ID"
  }
}
```

Postman tự động lưu ID tuyến xe vào testRouteId.

### 5. API cập nhật tuyến xe

PUT /api/routes/{{testRouteId}}

Authorization: Bearer {{adminToken}}

Request:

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

Response mong đợi: HTTP 200, success = true.

### 6. API xóa tuyến xe

DELETE /api/routes/{{testRouteId}}

Authorization: Bearer {{adminToken}}

Không yêu cầu Request Body.

Response mong đợi: HTTP 200, success = true.

### 7. API cập nhật hồ sơ cá nhân

PUT /api/auth/profile

Authorization: Bearer {{passengerToken}}

Request:

```json
{
  "fullname": "Đỗ Trung Ngọc Bảo - Demo"
}
```

Response mong đợi: HTTP 200, success = true.

### 8. API đặt vé xe

POST /api/bookings

Authorization: Bearer {{passengerToken}}

Request:

```json
{
  "trip": "{{tripId}}",
  "pickupStop": "{{stopId}}",
  "quantity": 1,
  "note": "Dat ve kiem thu Postman"
}
```

Response mong đợi: HTTP 201.

```json
{
  "success": true,
  "data": {
    "_id": "BOOKING_ID",
    "status": "confirmed"
  }
}
```

Postman tự động lưu ID vé vào bookingId.

### 9. API hủy vé

DELETE /api/bookings/{{bookingId}}

Authorization: Bearer {{passengerToken}}

Response mong đợi: HTTP 200.

```json
{
  "success": true,
  "data": {
    "status": "cancelled"
  }
}
```

Vé được chuyển sang trạng thái cancelled.

### 10. API xem chi tiết vé

GET /api/bookings/{{bookingId}}

Authorization: Bearer {{passengerToken}}

Response mong đợi: HTTP 200.

```json
{
  "success": true,
  "data": {
    "_id": "BOOKING_ID",
    "status": "cancelled"
  }
}
```

### 11. Quy ước mã trạng thái HTTP

| Mã HTTP | Ý nghĩa |
|---|---|
| 200 | Xử lý thành công |
| 201 | Tạo dữ liệu thành công |
| 400 | Dữ liệu đầu vào không hợp lệ |
| 401 | Chưa xác thực |
| 403 | Không có quyền truy cập |
| 404 | Không tìm thấy tài nguyên |
| 409 | Xung đột dữ liệu |
| 500 | Lỗi máy chủ |

### 12. Danh sách kiểm thử Postman

| STT | Kịch bản | HTTP mong đợi | Kết quả |
|---|---|---|---|
| 01 | Đăng nhập Admin | 200 | PASS |
| 02 | Danh sách tuyến xe | 200 | PASS |
| 03 | Danh sách điểm đón | 200 | PASS |
| 04 | Danh sách phương tiện | 200 | PASS |
| 05 | Danh sách tài xế | 200 | PASS |
| 06 | Danh sách chuyến xe | 200 | PASS |
| 07 | Danh sách vé | 200 | PASS |
| 08 | Thêm tuyến xe | 201 | PASS |
| 09 | Sửa tuyến xe | 200 | PASS |
| 10 | Xóa tuyến xe | 200 | PASS |
| 11 | Đăng nhập Passenger | 200 | PASS |
| 12 | Xem hồ sơ cá nhân | 200 | PASS |
| 13 | Cập nhật hồ sơ | 200 | PASS |
| 14 | Đặt vé xe | 201 | PASS |
| 15 | Hủy vé | 200 | PASS |
| 16 | Xem chi tiết vé đã hủy | 200 | PASS |
| 17 | Truy cập không có token | 401 | PASS |
| 18 | Passenger truy cập tài nguyên Admin | 403 | PASS |
| 19 | ObjectId sai định dạng | 400 | PASS |
| 20 | Đặt vé với số lượng âm | 400 | PASS |
| 21 | Truy cập vé của người khác | 403 | PASS |

#### Tổng hợp kết quả

- Tổng số Request kiểm thử cơ bản: 21.
- Số REST API khác nhau được kiểm thử: 15.
- Số Request đạt: 21/21.
- Số Request không đạt: 0.
- Tỷ lệ đạt của nhóm kiểm thử cơ bản: 100%.
- Tổng số REST API xác thực và nghiệp vụ: 38.
- API kiểm tra trạng thái máy chủ: 1.

#### Kết luận kiểm thử

Các kịch bản kiểm thử cơ bản đã đạt kết quả mong đợi
theo kết quả kiểm thử được ghi nhận.

Hệ thống đáp ứng các yêu cầu về xác thực, phân quyền,
quản lý dữ liệu, đặt vé, hủy vé và kiểm tra dữ liệu
đầu vào.

Backend từ chối số lượng ghế âm và trả về HTTP 400.

Hành khách không được phép truy cập tài nguyên
quản trị hoặc vé thuộc tài khoản khác.

Kết quả kiểm thử được ghi nhận thông qua Postman
và hình ảnh minh chứng của dự án.

Tỷ lệ đạt 100% chỉ áp dụng cho 21 Request kiểm thử
cơ bản, không đại diện cho toàn bộ 38 REST API.

### 13. Tài liệu Postman

- [Postman Collection](./postman/OceanExpress.postman_collection.json)
- [Postman Environment](./postman/OceanExpress.postman_environment.json)
- [Hình ảnh minh chứng](./screenshots)
- [README.md và tài khoản kiểm thử](./README.md)
- [Website quản trị](https://ocean-express-nha-trang.onrender.com)
- [API Health Check](https://ocean-express-nha-trang.onrender.com/api/health)
- [Video demo dự án](https://drive.google.com/file/d/1FOFxUrY1Er2J28nPZ1giz-ZWszCfKUjG/view?usp=sharing)

Giảng viên có thể tải Postman Collection và Environment,
sử dụng tài khoản kiểm thử trong README.md để kiểm tra
các chức năng của hệ thống.

Không công khai JWT Token, JWT_SECRET hoặc thông tin
kết nối MongoDB Atlas.
### 14. Hướng dẫn kiểm thử

1. Import Collection và Environment vào Postman.
2. Chọn Environment Ocean Express - FinalExam.
3. Nhập tài khoản demo Admin và Passenger.
4. Kiểm tra tripId, stopId và otherBookingId còn hợp lệ.
5. Chạy lần lượt các request từ 01 đến 21.
6. Kiểm tra HTTP Status và Test Results.
7. Ghi nhận PASS hoặc FAIL theo kết quả thực tế.
8. Không đưa JWT hoặc mật khẩu thật lên GitHub.


## PHỤ LỤC: DANH SÁCH REST API MỞ RỘNG

Sau khi đối chiếu mã nguồn Backend, hệ thống có
38 REST API thuộc các nhóm tài khoản và nghiệp vụ,
cùng 1 API kiểm tra trạng thái máy chủ.

### Nhóm xác thực

| Method | Endpoint |
|---|---|
| POST | /api/auth/register |
| POST | /api/auth/login |
| GET | /api/auth/profile |
| PUT | /api/auth/profile |
| GET | /api/auth/admin-check |

### Nhóm tuyến xe

| Method | Endpoint |
|---|---|
| GET | /api/routes |
| GET | /api/routes/:id |
| POST | /api/routes |
| PUT | /api/routes/:id |
| DELETE | /api/routes/:id |

### Nhóm điểm đón

| Method | Endpoint |
|---|---|
| GET | /api/stops |
| GET | /api/stops/:id |
| POST | /api/stops |
| PUT | /api/stops/:id |
| DELETE | /api/stops/:id |

### Nhóm phương tiện

| Method | Endpoint |
|---|---|
| GET | /api/vehicles |
| GET | /api/vehicles/:id |
| POST | /api/vehicles |
| PUT | /api/vehicles/:id |
| DELETE | /api/vehicles/:id |

### Nhóm tài xế

| Method | Endpoint |
|---|---|
| GET | /api/drivers |
| GET | /api/drivers/:id |
| POST | /api/drivers |
| PUT | /api/drivers/:id |
| DELETE | /api/drivers/:id |

### Nhóm chuyến xe

| Method | Endpoint |
|---|---|
| GET | /api/trips |
| GET | /api/trips/:id |
| POST | /api/trips |
| PUT | /api/trips/:id |
| PUT | /api/trips/:id/status |
| DELETE | /api/trips/:id |

### Nhóm vé xe

| Method | Endpoint |
|---|---|
| GET | /api/bookings |
| GET | /api/bookings/:id |
| POST | /api/bookings |
| PUT | /api/bookings/:id |
| DELETE | /api/bookings/:id |
| PUT | /api/bookings/:id/board |
| PUT | /api/bookings/:id/complete |

### Kiểm tra máy chủ

GET /api/health

### Tổng kết

- 38 REST API tài khoản và nghiệp vụ.
- 1 API kiểm tra máy chủ.
- 15 API khác nhau trong Postman Collection hiện tại.
- 21 request kiểm thử trong Collection.
- 3 vai trò: Admin, Passenger và Driver.
- 5 collection nghiệp vụ, không tính users.
- Website và Android sử dụng chung Backend.

Số lượng API được xác định từ mã nguồn thực tế.
Kết quả kiểm thử từng API được ghi nhận riêng
thông qua Postman và minh chứng thực tế.


## 26. KẾT LUẬN

Ocean Express Nha Trang là hệ thống quản lý vận tải hành khách tích hợp Backend, Website, Mobile và cơ sở dữ liệu MongoDB.

Dự án vận dụng mô hình MVC, RESTful API, JWT, phân quyền người dùng, quản lý dữ liệu và các kỹ thuật phát triển ứng dụng React Native.

Quá trình triển khai và kiểm thử giúp sinh viên củng cố kiến thức lập trình Full-stack, thiết kế cơ sở dữ liệu, bảo mật ứng dụng và triển khai sản phẩm trên môi trường Internet.

---

---

# PHỤ LỤC: TỔNG HỢP NGHIỆM THU DỰ ÁN

## 1. Thông tin sản phẩm

- Tên dự án: OCEAN EXPRESS NHA TRANG.
- Chủ đề: 15.
- Sinh viên: Đỗ Trung Ngọc Bảo.
- Công nghệ: NodeJS, ExpressJS, MongoDB và React Native.
- Mô hình kiến trúc: Client – Server và MVC.

## 2. Đối chiếu yêu cầu kỹ thuật

| STT | Yêu cầu | Nội dung triển khai |
|---|---|---|
| 1 | Backend NodeJS | NodeJS và ExpressJS |
| 2 | Kiến trúc MVC | Models, Views, Controllers, Routes |
| 3 | Tối thiểu 3 Collection nghiệp vụ | 5 Collection nghiệp vụ |
| 4 | Quản lý tài khoản | Collection users |
| 5 | Tối thiểu 15 RESTful API | 38 API nghiệp vụ và xác thực |
| 6 | CRUD | Tuyến xe, điểm đón, phương tiện, tài xế và chuyến xe |
| 7 | Tìm kiếm và lọc | Tìm kiếm và lọc dữ liệu nghiệp vụ |
| 8 | Xác thực | JWT |
| 9 | Phân quyền | Admin, Passenger, Driver |
| 10 | Tối thiểu 5 trang Website | 8 nhóm trang chức năng quản trị |
| 11 | Tối thiểu 5 màn hình Mobile | Các màn hình hành khách và tài xế |
| 12 | Component và Props | React Native |
| 13 | State và Hooks | useState, useEffect, useCallback |
| 14 | Navigation | Stack Navigation và Tab Navigation |
| 15 | API Service | mobile/services/api.js |
| 16 | Tính năng thiết bị | GPS |
| 17 | Xử lý trạng thái | Loading, Empty và Error |
| 18 | Đồng bộ dữ liệu | Website, Mobile và MongoDB Atlas |
| 19 | Kiểm thử API | Postman Collection và Environment |
| 20 | Triển khai HTTPS | Render |
| 21 | Đóng gói Android | APK thông qua EAS Build |
| 22 | Quản lý mã nguồn | GitHub |
| 23 | Tài liệu hướng dẫn | README.md và DOC.md |
| 24 | Minh chứng thực hành | Thư mục screenshots |

## 3. Quy trình nghiệm thu

### Website quản trị

- Đăng nhập bằng tài khoản Admin.
- Kiểm tra Dashboard.
- Kiểm tra chức năng quản lý tuyến xe.
- Kiểm tra phương tiện, điểm đón và tài xế.
- Kiểm tra chức năng quản lý chuyến xe.
- Kiểm tra danh sách hành khách và vé.

### Mobile hành khách

- Đăng nhập và xem chuyến xe.
- Chọn điểm đón và đặt vé.
- Kiểm tra tổng tiền và số lượng ghế.
- Xem vé cá nhân.
- Cập nhật điểm đón.
- Hủy vé theo điều kiện nghiệp vụ.
- Kiểm tra GPS và trạng thái mạng.

### Mobile tài xế

- Đăng nhập tài khoản Driver.
- Xem chuyến xe được phân công.
- Xem danh sách hành khách.
- Xác nhận hành khách lên xe.
- Cập nhật trạng thái chuyến xe.
- Hoàn thành hành trình.

### Kiểm thử bảo mật

- Kiểm tra yêu cầu không có JWT Token.
- Kiểm tra Token không hợp lệ hoặc hết hạn.
- Kiểm tra truy cập sai quyền.
- Kiểm tra quyền sở hữu vé.
- Kiểm tra dữ liệu đầu vào không hợp lệ.

Kết quả PASS hoặc FAIL được xác định dựa trên kết quả chạy thực tế và hình ảnh minh chứng.

## 4. Liên kết nghiệm thu

- [Website quản trị](https://ocean-express-nha-trang.onrender.com)
- [API Health Check](https://ocean-express-nha-trang.onrender.com/api/health)
- [GitHub Repository](https://github.com/DoTrungNgocBao/FinalExam)
- [APK Android](https://expo.dev/accounts/dotrungngocbao/projects/mobile/builds/5c1122e2-2c6b-4a10-a694-6fdec474f4b9)
- [Postman Collection](./postman/OceanExpress.postman_collection.json)
- [Postman Environment](./postman/OceanExpress.postman_environment.json)
- [README.md](./README.md)
- [Hình ảnh minh chứng](./screenshots)

---
**Developed by Đỗ Trung Ngọc Bảo**

**OCEAN EXPRESS NHA TRANG**

**FINAL EXAM 2026**

🌊 Kết nối hành trình – Nâng tầm trải nghiệm.
