import { useState } from 'react'

const Tabs = ({
  tabs = [],
  defaultTab = 0,
  onChange,
  className = '',
  tabsClassName = '',
  contentClassName = '',
  variant = 'default' // 'default', 'pills', 'underline'
}) => {
  const [activeTab, setActiveTab] = useState(defaultTab)

  const handleTabClick = (index, tab) => {
    setActiveTab(index)
    if (onChange) {
      onChange(index, tab)
    }
  }

  const getTabVariantClasses = (isActive) => {
    switch (variant) {
      case 'pills':
        return isActive
          ? 'bg-blue-600 text-white'
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
      case 'underline':
        return isActive
          ? 'border-b-2 border-blue-600 text-blue-600'
          : 'text-gray-600 hover:text-gray-900'
      default:
        return isActive
          ? 'bg-white border-gray-300 text-gray-900 border-b-white'
          : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
    }
  }

  const getTabBaseClasses = () => {
    switch (variant) {
      case 'pills':
        return 'px-4 py-2 rounded-md font-medium text-sm transition-colors'
      case 'underline':
        return 'px-4 py-3 font-medium text-sm transition-colors focus:outline-none'
      default:
        return 'px-6 py-3 font-medium text-sm border-l border-t border-r rounded-t-lg transition-colors'
    }
  }

  const getContainerClasses = () => {
    switch (variant) {
      case 'pills':
        return 'flex space-x-2'
      case 'underline':
        return 'flex space-x-8'
      default:
        return 'flex border-b border-gray-300'
    }
  }

  if (!tabs || tabs.length === 0) {
    return <div>No tabs provided</div>
  }

  return (
    <div className={`w-full ${className}`}>
      {/* Tab Headers */}
      <div className={`${getContainerClasses()} ${tabsClassName}`}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id || index}
            onClick={() => handleTabClick(index, tab)}
            disabled={tab.disabled}
            className={`
              ${getTabBaseClasses()}
              ${getTabVariantClasses(activeTab === index)}
              ${tab.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              ${variant === 'underline' ? '' : 'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'}
            `}
            role="tab"
            aria-selected={activeTab === index}
            aria-controls={`tabpanel-${tab.id || index}`}
          >
            {tab.icon && (
              <span className="mr-2">
                {typeof tab.icon === 'string' ? tab.icon : <tab.icon className="h-4 w-4" />}
              </span>
            )}
            {tab.label}
            {tab.badge && (
              <span className="ml-2 px-2 py-0.5 text-xs bg-gray-200 text-gray-700 rounded-full">
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div 
        className={`mt-4 ${contentClassName}`}
        role="tabpanel"
        id={`tabpanel-${tabs[activeTab]?.id || activeTab}`}
        aria-labelledby={`tab-${tabs[activeTab]?.id || activeTab}`}
      >
        {tabs[activeTab]?.content}
      </div>
    </div>
  )
}

export default Tabs 