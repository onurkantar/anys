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

interface DocumentListProps {
  documents: LegalDocument[]
  selectedDocument: LegalDocument | null
  onDocumentSelect: (document: LegalDocument) => void
}

export default function DocumentList({ 
  documents, 
  selectedDocument, 
  onDocumentSelect 
}: DocumentListProps) {
  return (
    <div className="space-y-4">
      {documents.map((document) => (
        <div
          key={document.id}
          className={`p-4 border rounded-lg cursor-pointer transition-colors ${
            selectedDocument?.id === document.id
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-primary/50'
          }`}
          onClick={() => onDocumentSelect(document)}
        >
          <h3 className="font-semibold text-foreground mb-2">
            {document.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {document.versions.length} versiyon mevcut
          </p>
        </div>
      ))}
    </div>
  )
}
