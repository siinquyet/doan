import { Star, Users, Eye } from 'lucide-react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils'
import { Course } from '@/data/mockCourses'
import Link from 'react-router-dom?Link'

interface CourseCardProps {
  course: Course
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="group h-full overflow-hidden hover:shadow-lg transition-all duration-300 hover:shadow-card hover:shadow-xl hover:-translate-y-2">
      <CardHeader className="p-0">
        <div className="relative overflow-hidden aspect-video bg-neutral-100 group-hover:scale-105 transition-transform duration-500">
          <img 
            src={course.thumbnail} 
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-4">
        <CardTitle className="line-clamp-2 text-lg leading-6 group-hover:text-primary transition-colors">
          {course.title}
        </CardTitle>
        
        <CardDescription className="text-sm text-neutral-500">
          {course.instructor}
        </CardDescription>
        
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star 
                  key={i} 
                  className={cn(
                    "w-4 h-4",
                    i < Math.floor(course.rating) ? "text-accent fill-accent" : "text-neutral-300"
                  )} 
                />
              ))}
            </div>
            <span className="text-sm text-neutral-600 font-medium">({course.rating})</span>
          </div>
          
          <div className="flex items-center gap-1 text-sm">
            <Users className="w-3 h-3 text-neutral-500" />
            <span className="text-neutral-500">{course.students.toLocaleString()}</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-6 pt-0 pb-6 border-t border-neutral-200">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-accent">
            {course.price.toLocaleString()}₫
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="group opacity-0 translate-y-2 invisible group-hover:visible transition-all duration-300"
            asChild
          >
            <Link to={`/courses/${course.id}`}>
              Xem chi tiết <Eye className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

