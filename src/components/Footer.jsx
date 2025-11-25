import Link from 'next/link';
import { useAuth } from '../hooks/useAuth';

export default function Footer() {
  const { isAuthenticated } = useAuth();

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h5 className="text-2xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              My App
            </h5>
            <p className="text-gray-400 mb-4 max-w-md">
              Ứng dụng hiện đại với công nghệ tiên tiến, mang lại trải nghiệm tuyệt vời cho người dùng.
            </p>
          </div>
          <div>
            <h5 className="text-lg font-bold mb-4">Liên kết nhanh</h5>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-white transition-colors">
                  News
                </Link>
              </li>
              {isAuthenticated ? (
                <li>
                  <Link href="/profile" className="hover:text-white transition-colors">
                    Profile
                  </Link>
                </li>
              ) : (
                <>
                  <li>
                    <Link href="/login" className="hover:text-white transition-colors">
                      Đăng nhập
                    </Link>
                  </li>
                  <li>
                    <Link href="/register" className="hover:text-white transition-colors">
                      Đăng ký
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
          <div>
            <h5 className="text-lg font-bold mb-4">Thông tin</h5>
            <p className="text-gray-400">
              Được xây dựng với Next.js và NestJS
              <br />
              © 2024 My App. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

