import { LucideIcon, LogIn, UserPlus } from 'lucide-react'
import Link from 'react-router-dom?Link'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils'

const Logo = () => (
  <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
    LMS
  </div>
)

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-primary/95 backdrop-blur-md border-b border-neutral-200/20 supports-[backdrop-filter:blur(20px)]:bg-primary/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Logo />
        
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link to="/" className="text-primary-foreground/90 hover:text-primary-foreground/100 transition-colors">
            Home
          </Link>
          <Link to="/courses" className="text-primary-foreground/90 hover:text-primary-foreground/100 transition-colors">
            Courses
          </Link>
          <Link to="/about" className="text-primary-foreground/90 hover:text-primary-foreground/100 transition-colors">
            About
          </Link>
        </nav>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="text-primary-foreground/90 hover:text-primary-foreground">
            <LogIn className="w-4 h-4 mr-1" />
            Login
          </Button>
          <Button size="sm" className="bg-accent hover:bg-accent/90">
            <UserPlus className="w-4 h-4 mr-1" />
            Register
          </Button>
        </div>
      </div>
    </header>
  )
}

