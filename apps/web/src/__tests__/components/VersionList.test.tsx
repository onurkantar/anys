import { render, screen, fireEvent } from '@testing-library/react'
import VersionList from '../../components/VersionList'
interface DocumentVersion {
  versionId: string;
  date: string;
  description: string;
  content: string;
}

const mockVersions: DocumentVersion[] = [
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

describe('VersionList', () => {
  const mockOnVersionToggle = jest.fn()
  const mockOnCompare = jest.fn()

  beforeEach(() => {
    mockOnVersionToggle.mockClear()
    mockOnCompare.mockClear()
  })

  it('renders version list', () => {
    render(
      <VersionList
        versions={mockVersions}
        selectedVersions={[]}
        onVersionToggle={mockOnVersionToggle}
        onCompare={mockOnCompare}
      />
    )

    expect(screen.getByText('1982 Anayasası - Orijinal Metin')).toBeInTheDocument()
    expect(screen.getByText('2010 Referandumu Sonrası Metin')).toBeInTheDocument()
  })

  it('calls onVersionToggle when version is clicked', () => {
    render(
      <VersionList
        versions={mockVersions}
        selectedVersions={[]}
        onVersionToggle={mockOnVersionToggle}
        onCompare={mockOnCompare}
      />
    )

    const versionCard = screen.getByText('1982 Anayasası - Orijinal Metin')
    fireEvent.click(versionCard)

    expect(mockOnVersionToggle).toHaveBeenCalledWith(mockVersions[0])
  })

  it('shows compare button when two versions are selected', () => {
    render(
      <VersionList
        versions={mockVersions}
        selectedVersions={mockVersions}
        onVersionToggle={mockOnVersionToggle}
        onCompare={mockOnCompare}
      />
    )

    expect(screen.getByText('Karşılaştırmayı Başlat')).toBeInTheDocument()
  })

  it('shows instruction when less than two versions are selected', () => {
    render(
      <VersionList
        versions={mockVersions}
        selectedVersions={[mockVersions[0]]}
        onVersionToggle={mockOnVersionToggle}
        onCompare={mockOnCompare}
      />
    )

    expect(screen.getByText('Karşılaştırma için 2 versiyon seçin')).toBeInTheDocument()
  })

  it('calls onCompare when compare button is clicked', () => {
    render(
      <VersionList
        versions={mockVersions}
        selectedVersions={mockVersions}
        onVersionToggle={mockOnVersionToggle}
        onCompare={mockOnCompare}
      />
    )

    const compareButton = screen.getByText('Karşılaştırmayı Başlat')
    fireEvent.click(compareButton)

    expect(mockOnCompare).toHaveBeenCalled()
  })
})
