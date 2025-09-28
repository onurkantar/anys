import { render, screen, fireEvent } from '@testing-library/react'
import DocumentList from '../../components/DocumentList'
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

const mockDocuments: LegalDocument[] = [
  {
    id: 'anayasa',
    title: 'Türkiye Cumhuriyeti Anayasası',
    versions: [
      {
        versionId: 'v1982',
        date: '1982-11-07',
        description: '1982 Anayasası - Orijinal Metin',
        content: '1982 Anayasası içeriği...'
      }
    ]
  }
]

describe('DocumentList', () => {
  const mockOnDocumentSelect = jest.fn()

  beforeEach(() => {
    mockOnDocumentSelect.mockClear()
  })

  it('renders document list', () => {
    render(
      <DocumentList
        documents={mockDocuments}
        selectedDocument={null}
        onDocumentSelect={mockOnDocumentSelect}
      />
    )

    expect(screen.getByText('Türkiye Cumhuriyeti Anayasası')).toBeInTheDocument()
    expect(screen.getByText('1 versiyon mevcut')).toBeInTheDocument()
  })

  it('calls onDocumentSelect when document is clicked', () => {
    render(
      <DocumentList
        documents={mockDocuments}
        selectedDocument={null}
        onDocumentSelect={mockOnDocumentSelect}
      />
    )

    const documentCard = screen.getByText('Türkiye Cumhuriyeti Anayasası')
    fireEvent.click(documentCard)

    expect(mockOnDocumentSelect).toHaveBeenCalledWith(mockDocuments[0])
  })

  it('applies selected styling when document is selected', () => {
    render(
      <DocumentList
        documents={mockDocuments}
        selectedDocument={mockDocuments[0]}
        onDocumentSelect={mockOnDocumentSelect}
      />
    )

    const documentCard = screen.getByText('Türkiye Cumhuriyeti Anayasası')
    expect(documentCard.closest('div')).toHaveClass('border-primary', 'bg-primary/5')
  })
})
