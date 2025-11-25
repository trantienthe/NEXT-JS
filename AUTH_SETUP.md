# 🔐 Hướng Dẫn Tích Hợp Authentication với NestJS Backend

## ✅ Đã Hoàn Thành

Hệ thống authentication đã được tích hợp đầy đủ với backend NestJS:

- ✅ API Client với axios và interceptors
- ✅ Auth Service (login, register, getProfile, logout)
- ✅ Auth Context/Hook để quản lý state
- ✅ Login Page với validation
- ✅ Register Page với validation
- ✅ Protected Route Component
- ✅ Token management tự động
- ✅ UI đẹp với Tailwind CSS

---

## 📁 Cấu Trúc Files Đã Tạo

```
src/
├── services/
│   ├── api/
│   │   └── client.js              # Axios client với interceptors
│   └── auth/
│       └── authService.js         # Auth service functions
├── hooks/
│   └── useAuth.js                 # Auth context và hook
├── components/
│   └── ProtectedRoute.jsx        # Component bảo vệ routes
└── pages/
    ├── login.jsx                  # Trang đăng nhập
    ├── register.jsx               # Trang đăng ký
    ├── profile.jsx                # Trang profile (protected)
    └── _app.jsx                   # Đã tích hợp AuthProvider
```

---

## 🚀 Cấu Hình

### 1. **Tạo File .env**

Tạo file `.env` trong thư mục root và thêm:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_APP_NAME=My NextJS App
```

**Lưu ý:** Đảm bảo URL này khớp với URL của backend NestJS của bạn.

---

## 💻 Cách Sử Dụng

### **1. Đăng Ký Tài Khoản**

Truy cập: `http://localhost:3000/register`

- Nhập email, password, và tên (tùy chọn)
- Hệ thống sẽ tự động validate
- Sau khi đăng ký thành công, sẽ redirect về trang chủ

### **2. Đăng Nhập**

Truy cập: `http://localhost:3000/login`

- Nhập email và password
- Token sẽ được lưu tự động vào localStorage
- Sau khi đăng nhập thành công, sẽ redirect về trang chủ

### **3. Xem Profile (Protected Route)**

Truy cập: `http://localhost:3000/profile`

- Chỉ có thể truy cập khi đã đăng nhập
- Nếu chưa đăng nhập, sẽ tự động redirect về `/login`
- Hiển thị thông tin user hiện tại

### **4. Đăng Xuất**

Click nút "Đăng xuất" ở trang profile hoặc gọi hàm `logout()` từ `useAuth` hook.

---

## 🔧 Sử Dụng trong Code

### **1. Sử dụng useAuth Hook**

```jsx
import { useAuth } from '../hooks/useAuth';

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();

  if (isAuthenticated) {
    return <div>Xin chào, {user.email}</div>;
  }

  return <div>Vui lòng đăng nhập</div>;
}
```

### **2. Bảo Vệ Route**

```jsx
import ProtectedRoute from '../components/ProtectedRoute';

export default function MyProtectedPage() {
  return (
    <ProtectedRoute>
      <div>Nội dung chỉ dành cho user đã đăng nhập</div>
    </ProtectedRoute>
  );
}
```

### **3. Gọi Auth Service Trực Tiếp**

```jsx
import * as authService from '../services/auth/authService';

// Login
const result = await authService.login({ email, password });
if (result.success) {
  console.log('Login thành công!', result.data);
}

// Register
const result = await authService.register({ email, password, name });
if (result.success) {
  console.log('Register thành công!', result.data);
}

// Get Profile
const result = await authService.getProfile();
if (result.success) {
  console.log('Profile:', result.data);
}
```

---

## 🛡️ Tính Năng Bảo Mật

### **1. Token Management**

- Token được lưu trong `localStorage`
- Tự động thêm vào header `Authorization: Bearer <token>` cho mọi request
- Tự động xóa token khi hết hạn hoặc không hợp lệ

### **2. Auto Redirect**

- Tự động redirect về `/login` nếu token hết hạn
- Tự động redirect về `/` nếu đã đăng nhập nhưng truy cập `/login` hoặc `/register`

### **3. Protected Routes**

- Component `ProtectedRoute` tự động kiểm tra authentication
- Hiển thị loading khi đang check auth
- Redirect về login nếu chưa authenticated

---

## 📊 API Endpoints Sử Dụng

Hệ thống gọi các API sau từ backend NestJS:

1. **POST** `/auth/register` - Đăng ký
2. **POST** `/auth/login` - Đăng nhập
3. **GET** `/auth/profile` - Lấy thông tin profile (cần token)

Tất cả đều được định nghĩa trong `src/services/auth/authService.js`

---

## 🎨 UI Components

### **Login Page**
- Form validation real-time
- Error messages rõ ràng
- Loading state khi submit
- Toast notifications
- Responsive design

### **Register Page**
- Form validation đầy đủ
- Xác nhận password
- Error handling
- Loading state
- Toast notifications

### **Profile Page**
- Hiển thị thông tin user
- Nút đăng xuất
- Protected route

---

## 🐛 Xử Lý Lỗi

Hệ thống tự động xử lý các lỗi phổ biến:

1. **401 Unauthorized**: Token hết hạn → Tự động logout và redirect về login
2. **Validation errors**: Hiển thị lỗi ngay trong form
3. **Network errors**: Hiển thị toast notification với thông báo lỗi

---

## ✅ Checklist

- [x] API Client với axios
- [x] Auth Service functions
- [x] Auth Context/Hook
- [x] Login Page
- [x] Register Page
- [x] Profile Page
- [x] Protected Route Component
- [x] Token management
- [x] Auto redirect
- [x] Error handling
- [x] Toast notifications
- [x] Form validation
- [x] UI/UX đẹp

---

## 🚀 Bắt Đầu Sử Dụng

1. **Cấu hình .env**:
   ```bash
   cp .env.example .env
   # Chỉnh sửa NEXT_PUBLIC_API_URL nếu cần
   ```

2. **Chạy development server**:
   ```bash
   npm run dev
   # hoặc
   yarn dev
   ```

3. **Truy cập**:
   - Login: http://localhost:3000/login
   - Register: http://localhost:3000/register
   - Profile: http://localhost:3000/profile

4. **Đảm bảo backend NestJS đang chạy** trên port 8080 (hoặc port bạn đã config)

---

**Chúc bạn sử dụng thành công! 🎉**

