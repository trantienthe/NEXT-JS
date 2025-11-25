import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useAuth } from '../hooks/useAuth';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();

  // Redirect nếu đã đăng nhập
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  const validate = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email là bắt buộc';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Email không hợp lệ';
    }

    if (!password) {
      newErrors.password = 'Mật khẩu là bắt buộc';
    } else if (password.length < 6) {
      newErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    const result = await login(email, password);

    if (result.success) {
      toast.success('Đăng nhập thành công!');
      setTimeout(() => {
        router.push('/');
      }, 1000);
    } else {
      toast.error(result.error || 'Đăng nhập thất bại');
    }

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-gray-50 items-center justify-center p-12">
        <div className="relative w-full max-w-md">
          {/* Large Circle with Laptop */}
          <div className="relative w-64 h-64 mx-auto">
            <div className="absolute inset-0 bg-gray-200 rounded-full"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Laptop Icon */}
              <div className="relative">
                <svg className="w-32 h-32 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z"/>
                </svg>
                {/* User Icon on Screen */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Shapes */}
          <div className="absolute top-10 left-10 w-8 h-8 bg-blue-300 rounded-full opacity-60"></div>
          <div className="absolute bottom-20 left-16 w-6 h-6 bg-green-300 rounded-full opacity-60"></div>
          <div className="absolute top-32 right-16 w-4 h-4 bg-green-300 transform rotate-45 opacity-60"></div>
          <div className="absolute bottom-32 right-12 w-6 h-6 border-2 border-gray-300 rounded opacity-60"></div>
          <div className="absolute top-1/2 right-8 w-5 h-5 bg-blue-300 transform rotate-45 opacity-60"></div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center">
        <div className="w-full max-w-md">
          {/* Title */}
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Đăng Nhập
          </h2>

          <form className="space-y-8" onSubmit={handleSubmit}>
            {/* Email Input */}
            <div className="space-y-2">
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                error={errors.email}
              />
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                error={errors.password}
              />
            </div>

            {/* Login Button */}
            <div className="pt-2">
              <Button
                type="submit"
                disabled={isSubmitting}
                isLoading={isSubmitting}
                variant="primary"
              >
                LOGIN
              </Button>
            </div>

            {/* Forgot Password Link */}
            <div className="text-center pt-2">
              <Link href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Forgot Username / Password?
              </Link>
            </div>
          </form>

          {/* Create Account Link - Bottom Right */}
          <div className="mt-8 text-right">
            <Link href="/register" className="text-sm text-gray-600 hover:text-gray-900 transition-colors inline-flex items-center">
              Create your Account
              <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}
