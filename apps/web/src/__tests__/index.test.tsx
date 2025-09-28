import { render, screen, fireEvent } from '@testing-library/react'
import Home from '../pages/index'

// Types are defined locally in the component

describe('Home Page', () => {
  it('renders the main heading', () => {
    render(<Home />)
    expect(screen.getByText('Anayasa Değişim İzleyici')).toBeInTheDocument()
  })

  it('renders the subtitle', () => {
    render(<Home />)
    expect(screen.getByText('Kanun metinlerini karşılaştırın ve değişiklikleri görün')).toBeInTheDocument()
  })

  it('displays available documents', () => {
    render(<Home />)
    expect(screen.getByText('Mevcut Kanunlar')).toBeInTheDocument()
    expect(screen.getByText('Türkiye Cumhuriyeti Anayasası')).toBeInTheDocument()
  })

  it('shows version selection when document is selected', () => {
    render(<Home />)
    
    // Click on the document
    const documentCard = screen.getByText('Türkiye Cumhuriyeti Anayasası')
    fireEvent.click(documentCard)
    
    // Check if version selection appears
    expect(screen.getByText('Versiyon Seçimi')).toBeInTheDocument()
    expect(screen.getByText('1982 Anayasası - Orijinal Metin')).toBeInTheDocument()
    expect(screen.getByText('2010 Referandumu Sonrası Metin')).toBeInTheDocument()
  })

  it('allows selecting versions for comparison', () => {
    render(<Home />)
    
    // Select document
    const documentCard = screen.getByText('Türkiye Cumhuriyeti Anayasası')
    fireEvent.click(documentCard)
    
    // Select first version
    const firstVersion = screen.getByText('1982 Anayasası - Orijinal Metin')
    fireEvent.click(firstVersion)
    
    // Check if version is selected
    expect(screen.getByText('✓ Seçildi')).toBeInTheDocument()
  })

  it('enables compare button when two versions are selected', () => {
    render(<Home />)
    
    // Select document
    const documentCard = screen.getByText('Türkiye Cumhuriyeti Anayasası')
    fireEvent.click(documentCard)
    
    // Select two versions
    const firstVersion = screen.getByText('1982 Anayasası - Orijinal Metin')
    const secondVersion = screen.getByText('2010 Referandumu Sonrası Metin')
    
    fireEvent.click(firstVersion)
    fireEvent.click(secondVersion)
    
    // Check if compare button is enabled
    expect(screen.getByText('Karşılaştırmayı Başlat')).toBeInTheDocument()
  })

  it('shows instruction when only one version is selected', () => {
    render(<Home />)
    
    // Select document
    const documentCard = screen.getByText('Türkiye Cumhuriyeti Anayasası')
    fireEvent.click(documentCard)
    
    // Select one version
    const firstVersion = screen.getByText('1982 Anayasası - Orijinal Metin')
    fireEvent.click(firstVersion)
    
    // Check if instruction appears
    expect(screen.getByText('Karşılaştırma için 2 versiyon seçin')).toBeInTheDocument()
  })
})
