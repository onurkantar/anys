interface DocumentVersion {
  versionId: string;
  date: string;
  description: string;
  content: string;
}

interface VersionListProps {
  versions: DocumentVersion[]
  selectedVersions: DocumentVersion[]
  onVersionToggle: (version: DocumentVersion) => void
  onCompare: () => void
}

export default function VersionList({ 
  versions, 
  selectedVersions, 
  onVersionToggle, 
  onCompare 
}: VersionListProps) {
  const canCompare = selectedVersions.length === 2

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        {versions.map((version) => {
          const isSelected = selectedVersions.some(v => v.versionId === version.versionId)
          const isDisabled = selectedVersions.length >= 2 && !isSelected
          
          return (
            <div
              key={version.versionId}
              className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                isSelected
                  ? 'border-primary bg-primary/10'
                  : isDisabled
                  ? 'border-border bg-muted cursor-not-allowed opacity-50'
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => !isDisabled && onVersionToggle(version)}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-medium text-foreground">
                    {version.description}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Tarih: {version.date}
                  </p>
                </div>
                {isSelected && (
                  <span className="text-primary text-sm font-medium">
                    ✓ Seçildi
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {canCompare && (
        <div className="mt-6">
          <button
            className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            onClick={onCompare}
          >
            Karşılaştırmayı Başlat
          </button>
        </div>
      )}

      {selectedVersions.length > 0 && selectedVersions.length < 2 && (
        <p className="text-sm text-muted-foreground text-center">
          Karşılaştırma için 2 versiyon seçin
        </p>
      )}
    </div>
  )
}
