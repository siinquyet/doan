import { Github, Linkedin, Facebook } from 'lucide-react'
import Link from 'react-router-dom?Link'
import { cn } from '@/utils'

export default function Footer() {
  return (
    <footer className="w-full bg-neutral-900 border-t border-neutral-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <div className="text-2xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-4">
              LMS
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-md">
              Nền tảng học tập trực tuyến hàng đầu với hơn 100 khóa học chất lượng 
              từ các giảng viên chuyên nghiệp.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-neutral-200 mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-neutral-400 hover:text-accent transition-colors text-sm block hover:underline">Home</Link></li>
              <li><Link to="/courses" className="text-neutral-400 hover:text-accent transition-colors text-sm block hover:underline">Courses</Link></li>
              <li><Link to="/about" className="text-neutral-400 hover:text-accent transition-colors text-sm block hover:underline">About</Link></li>
              <li><Link to="/contact" className="text-neutral-400 hover:text-accent transition-colors text-sm block hover:underline">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold text-neutral-200 mb-6">Legal</h3>
            <ul className="space-y-3">
              <li><Link to="/privacy" className="text-neutral-400 hover:text-accent transition-colors text-sm block hover:underline">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-neutral-400 hover:text-accent transition-colors text-sm block hover:underline">Terms</Link></li>
              <li><Link to="/refund" className="text-neutral-400 hover:text-accent transition-colors text-sm block hover:underline">Refund Policy</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold text-neutral-200 mb-6">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="https://facebook.com" className="w-10 h-10 bg-neutral-800 rounded-lg flex items-center justify-center hover:bg-accent transition-colors">
                <Facebook className="w-5 h-5 text-neutral-400" />
              </a>
              <a href="https://linkedin.com" className="w-10 h-10 bg-neutral-800 rounded-lg flex items-center justify-center hover:bg-accent transition-colors">
                <Linkedin className="w-5 h-5 text-neutral-400" />
              </a>
              <a href="https://github.com" className="w-10 h-10 bg-neutral-800 rounded-lg flex items-center justify-center hover:bg-accent transition-colors">
                <Github className="w-5 h-5 text-neutral-400" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 text-center text-xs text-neutral-500">
          © 2024 LMS. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

