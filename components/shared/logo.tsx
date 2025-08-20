import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type LogoVariant = 'full' | 'compact' | 'icon'
type LogoSize = 'sm' | 'md' | 'lg' | 'xl'

interface LogoProps {
  variant?: LogoVariant
  size?: LogoSize
  className?: string
  asLink?: boolean
  href?: string
  showText?: boolean
}

const sizeMap = {
  sm: {
    full: { width: 140, height: 40 },
    compact: { width: 100, height: 30 },
    icon: { width: 30, height: 30 }
  },
  md: {
    full: { width: 200, height: 57 },
    compact: { width: 143, height: 43 },
    icon: { width: 40, height: 40 }
  },
  lg: {
    full: { width: 280, height: 80 },
    compact: { width: 200, height: 60 },
    icon: { width: 60, height: 60 }
  },
  xl: {
    full: { width: 350, height: 100 },
    compact: { width: 250, height: 75 },
    icon: { width: 80, height: 80 }
  }
}

export function Logo({ 
  variant = 'compact', 
  size = 'md', 
  className = '', 
  asLink = true,
  href = '/',
  showText = false
}: LogoProps) {
  const dimensions = sizeMap[size][variant]
  const logoSrc = `/logo-${variant}.svg`
  
  const logoImage = (
    <Image
      src={logoSrc}
      alt="فودز سبلاي - مورد المواد الغذائية المجمدة"
      width={dimensions.width}
      height={dimensions.height}
      priority
      className={cn("object-contain", className)}
    />
  )
  
  const logoContent = showText && variant === 'icon' ? (
    <div className="flex items-center gap-2">
      {logoImage}
      <div className="flex flex-col">
        <span className={cn(
          "font-bold text-gray-900",
          size === 'sm' && "text-sm",
          size === 'md' && "text-base",
          size === 'lg' && "text-xl",
          size === 'xl' && "text-2xl"
        )}>
          فودز سبلاي
        </span>
        {size !== 'sm' && (
          <span className={cn(
            "text-gray-600",
            size === 'md' && "text-xs",
            size === 'lg' && "text-sm",
            size === 'xl' && "text-base"
          )}>
            مورد المواد الغذائية المجمدة
          </span>
        )}
      </div>
    </div>
  ) : logoImage
  
  if (asLink) {
    return (
      <Link 
        href={href} 
        className={cn(
          "inline-flex items-center transition-transform hover:scale-105",
          className
        )}
      >
        {logoContent}
      </Link>
    )
  }
  
  return logoContent
}

// Export a simple wrapper component for the icon with custom styling
export function LogoIcon({ className = '', size = 40 }: { className?: string, size?: number }) {
  return (
    <div 
      className={cn(
        "inline-flex items-center justify-center rounded-xl",
        className
      )}
      style={{ width: size, height: size }}
    >
      <Image
        src="/logo-icon.svg"
        alt="فودز سبلاي"
        width={size}
        height={size}
        priority
        className="object-contain"
      />
    </div>
  )
}