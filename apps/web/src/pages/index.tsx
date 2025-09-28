import { useState } from 'react'
// Temporary types - will be replaced with shared package
interface LegalDocument {
  id: string;
  title: string;
  versions: DocumentVersion[];
}

interface DocumentVersion {
  versionId: string;
  date: string;
  description: string;
  content: string;
}
import Layout from '../components/Layout'
import DocumentList from '../components/DocumentList'
import VersionList from '../components/VersionList'

// Mock data for development
const mockData: LegalDocument[] = [
  {
    id: 'anayasa',
    title: 'Türkiye Cumhuriyeti Anayasası',
    versions: [
      {
        versionId: 'v1982',
        date: '1982-11-07',
        description: '1982 Anayasası - Orijinal Metin',
        content: '1982 Anayasası içeriği...'
      },
      {
        versionId: 'v2010',
        date: '2010-09-12',
        description: '2010 Referandumu Sonrası Metin',
        content: '2010 değişiklikleri ile güncellenmiş anayasa...'
      }
    ]
  }
]

export default function Home() {
  const [selectedDocument, setSelectedDocument] = useState<LegalDocument | null>(null)
  const [selectedVersions, setSelectedVersions] = useState<DocumentVersion[]>([])

  const handleDocumentSelect = (document: LegalDocument) => {
    setSelectedDocument(document)
    setSelectedVersions([])
  }

  const handleVersionToggle = (version: DocumentVersion) => {
    setSelectedVersions(prev => {
      const isSelected = prev.some(v => v.versionId === version.versionId)
      if (isSelected) {
        return prev.filter(v => v.versionId !== version.versionId)
      } else if (prev.length < 2) {
        return [...prev, version]
      }
      return prev
    })
  }

  const handleCompare = () => {
    // Navigate to diff page
    console.log('Navigate to diff with versions:', selectedVersions)
  }

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Document Selection */}
        <div className="space-y-6">
          <h2 className="text-xl md:text-2xl font-semibold text-foreground">
            Mevcut Kanunlar
          </h2>
          <DocumentList
            documents={mockData}
            selectedDocument={selectedDocument}
            onDocumentSelect={handleDocumentSelect}
          />
        </div>

        {/* Version Selection */}
        {selectedDocument && (
          <div className="space-y-6">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">
              Versiyon Seçimi
            </h2>
            <VersionList
              versions={selectedDocument.versions}
              selectedVersions={selectedVersions}
              onVersionToggle={handleVersionToggle}
              onCompare={handleCompare}
            />
          </div>
        )}
      </div>
    </Layout>
  )
}
