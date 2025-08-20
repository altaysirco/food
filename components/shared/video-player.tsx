'use client'

interface VideoPlayerProps {
  src: string
  title?: string
  description?: string
  autoplay?: boolean
  loop?: boolean
  muted?: boolean
  controls?: boolean
  className?: string
  poster?: string
}

export default function VideoPlayer({
  src,
  title,
  description,
  autoplay = false,
  loop = true,
  muted = true,
  controls = true,
  className = '',
  poster
}: VideoPlayerProps) {
  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`}>
      <video
        className="w-full h-full object-cover"
        autoPlay={autoplay}
        loop={loop}
        muted={muted}
        controls={controls}
        poster={poster}
        playsInline
      >
        <source src={src} type="video/mp4" />
        <p className="text-center p-4 text-muted-foreground">
          متصفحك لا يدعم تشغيل الفيديو. 
          <a href={src} className="text-primary hover:underline">
            انقر هنا لتحميل الفيديو
          </a>
        </p>
      </video>
      
      {(title || description) && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
          {title && (
            <h3 className="font-medium mb-1">{title}</h3>
          )}
          {description && (
            <p className="text-sm opacity-90">{description}</p>
          )}
        </div>
      )}
    </div>
  )
}
