import { Quote } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { testimonials } from '@/data/testimonials'
import { cn } from '@/utils'

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-neutral-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-neutral-700 bg-clip-text text-transparent mb-6">
            Học viên nói gì?
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            Hàng ngàn học viên đã thành công với LMS
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="shadow-xl hover:shadow-2xl hover:shadow-accent/10 transition-all duration-300 hover:-translate-y-3">
              <CardContent className="pt-10 pb-8">
                <div className="flex gap-3 items-start mb-6">
                  <div className="relative">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full ring-4 ring-accent/20 shadow-lg object-cover"
                    />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-bold text-foreground mb-1 leading-tight">
                      {testimonial.name}
                    </CardTitle>
                    <CardDescription className="text-sm text-neutral-500 font-medium">
                      {testimonial.role}
                    </CardDescription>
                  </div>
                </div>
                
                <Quote className="w-12 h-12 text-accent/50 mb-6 mx-auto" />
                
                <CardDescription className="text-lg font-medium text-foreground/90 leading-relaxed italic text-center">
                  "{testimonial.content}"
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

