const ProgressBar = ({ progress, showPercentage = true, size = 'sm' }) => {
  const getProgressColor = (progress) => {
    if (progress >= 100) return 'bg-green-500'
    if (progress >= 75) return 'bg-blue-500'
    if (progress >= 50) return 'bg-yellow-500'
    if (progress >= 25) return 'bg-orange-500'
    return 'bg-red-500'
  }

  const getSize = (size) => {
    switch (size) {
      case 'xs':
        return 'h-1'
      case 'sm':
        return 'h-2'
      case 'md':
        return 'h-3'
      case 'lg':
        return 'h-4'
      default:
        return 'h-2'
    }
  }

  const progressValue = Math.min(Math.max(progress || 0, 0), 100)

  return (
    <div className="flex items-center space-x-2">
      <div className={`flex-1 bg-gray-200 rounded-full ${getSize(size)}`}>
        <div
          className={`${getSize(size)} rounded-full transition-all duration-300 ease-in-out ${getProgressColor(progressValue)}`}
          style={{ width: `${progressValue}%` }}
        />
      </div>
      {showPercentage && (
        <span className="text-xs font-medium text-gray-600 min-w-[3rem] text-right">
          {progressValue.toFixed(1)}%
        </span>
      )}
    </div>
  )
}

export default ProgressBar 