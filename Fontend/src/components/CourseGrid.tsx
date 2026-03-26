import { mockCourses } from '@/data/mockCourses'
import CourseCard from './CourseCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function CourseGrid() {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-neutral-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="max-w-4xl mx-auto mb-16 shadow-card">
          <CardHeader>
            <CardTitle className="text-3xl md:text-4xl font-bold text-center bg-gradient-to-r from-gray-900 to-neutral-700 bg-clip-text text-transparent">
              Khóa học nổi bật
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {mockCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

