import { GraduationCap, Clock, Users, Headphones } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BENEFITS } from '@/utils/constants'

const ICON_MAP = {
  Clock,
  GraduationCap: GraduationCap,
  Users,
  Headphones,
} as const

interface BenefitCardProps {
  icon: keyof typeof ICON_MAP
  title: string
  description: string
}

function BenefitCard({ icon, title, description }: BenefitCardProps) {
  const IconComponent = ICON_MAP[icon]
  
  return (
    <Card className="group hover:shadow-xl hover:shadow-accent/10 hover:border-accent/30 transition-all duration-300 hover:-translate-y-2 border-2 border-transparent">
      <CardHeader className="pb-4">
        <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
          <IconComponent className="w-8 h-8 text-white" />
        </div>
      </CardHeader>
      <CardTitle className="text-xl font-bold text-foreground mb-3 leading-tight group-hover:text-primary transition-colors">
        {title}
      </CardTitle>
      <CardDescription className="text-lg text-neutral-600 leading-relaxed">
        {description}
      </CardDescription>
    </Card>
  )
}

export default function BenefitsGrid() {
  return (
    <section className="py-24 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-neutral-700 to-accent bg-clip-text text-transparent mb-6">
            Tại sao chọn LMS?
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            Nền tảng học tập được thiết kế dành riêng cho nhu cầu của bạn
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BENEFITS.map((benefit, index) => (
            <BenefitCard 
              key={index}
              icon={benefit.icon as keyof typeof ICON_MAP}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

