// components/MeatballLoader.jsx
export default function MeatballLoader({ size = 'md', color = 'primary' }) {
  const sizes = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
    xl: 'w-5 h-5'
  }

  const colors = {
    primary: 'bg-primary-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    purple: 'bg-purple-500',
    gray: 'bg-gray-500',
    white: 'bg-white'
  }

  return (
    <div className="flex items-center justify-center gap-2">
      <span 
        className={`${sizes[size]} ${colors[color]} rounded-full animate-bounce`}
        style={{ animationDelay: '0ms' }}
      />
      <span 
        className={`${sizes[size]} ${colors[color]} rounded-full animate-bounce`}
        style={{ animationDelay: '150ms' }}
      />
      <span 
        className={`${sizes[size]} ${colors[color]} rounded-full animate-bounce`}
        style={{ animationDelay: '300ms' }}
      />
    </div>
  )
}