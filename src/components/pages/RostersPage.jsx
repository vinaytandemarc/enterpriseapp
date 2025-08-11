import Tabs from '../ui/Tabs'
import BatchRecordsTab from '../features/BatchRecords/BatchRecordsTab'
import FileUpload from '../features/FileUpload/FileUpload'

const RostersPage = () => {
  const tabsData = [
    {
      id: 'batch-records',
      label: 'Batch Records',
      content: <BatchRecordsTab />
    },
    {
      id: 'file-upload',
      label: 'File Upload',
      content: <FileUpload />
    }
  ]

  return (
    <div className="p-4 space-y-4">
      {/* Tabs */}
      <Tabs
        tabs={tabsData}
        defaultTab={0}
        variant="underline"
        className="mt-2"
      />
    </div>
  )
}

export default RostersPage 