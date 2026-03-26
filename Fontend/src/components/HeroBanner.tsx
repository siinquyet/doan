import { ArrowRight, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils'
import Link from 'react-router-dom?Link'

export default function HeroBanner() {
  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden bg-gradient-to-br from-primary/10 via-blue-50 to-indigo-100">
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10"
      />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between relative z-10">
        {/* Left - Content */}
        <div className="max-w-lg space-y-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 to-neutral-700 bg-clip-text text-transparent leading-tight">
            Học online mọi lúc, 
            <span className="block bg-gradient-to-r from-primary via-accent to-orange-500 bg-clip-text text-transparent">
              mọi nơi
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-neutral-600 leading-relaxed">
            Hơn 100 khóa học chất lượng từ giảng viên chuyên nghiệp. 
            Bắt đầu hành trình học tập ngay hôm nay!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="group bg-accent hover:bg-accent/90 text-lg font-semibold px-8 h-14 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <span className="flex items-center">
                Bắt đầu học ngay
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
            <Button variant="outline" size="lg" className="text-lg font-semibold px-8 h-14 border-2 hover:bg-accent/10">
              Xem khóa học <Play className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>

        {/* Right - Illustration */}
        <div className="hidden lg:block w-96 h-96 relative animate-float">
          <div className="absolute -top-10 -right-10 w-80 h-80 bg-gradient-to-br from-accent/20 to-primary/20 rounded-3xl blur-3xl" />
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Students learning online"
            className="relative z-10 w-full h-full object-cover rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}

