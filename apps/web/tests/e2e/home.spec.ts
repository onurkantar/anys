import { test, expect } from '@playwright/test'

test.describe('Home Page E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should display the main page elements', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Anayasa Değişim İzleyici' })).toBeVisible()
    await expect(page.getByText('Kanun metinlerini karşılaştırın ve değişiklikleri görün')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Mevcut Kanunlar' })).toBeVisible()
  })

  test('should display available documents', async ({ page }) => {
    await expect(page.getByText('Türkiye Cumhuriyeti Anayasası')).toBeVisible()
    await expect(page.getByText('2 versiyon mevcut')).toBeVisible()
  })

  test('should show version selection when document is clicked', async ({ page }) => {
    // Click on the document
    await page.getByText('Türkiye Cumhuriyeti Anayasası').click()
    
    // Check if version selection appears
    await expect(page.getByRole('heading', { name: 'Versiyon Seçimi' })).toBeVisible()
    await expect(page.getByText('1982 Anayasası - Orijinal Metin')).toBeVisible()
    await expect(page.getByText('2010 Referandumu Sonrası Metin')).toBeVisible()
  })

  test('should allow selecting versions for comparison', async ({ page }) => {
    // Select document
    await page.getByText('Türkiye Cumhuriyeti Anayasası').click()
    
    // Select first version
    await page.getByText('1982 Anayasası - Orijinal Metin').click()
    
    // Check if version is selected
    await expect(page.getByText('✓ Seçildi')).toBeVisible()
  })

  test('should enable compare button when two versions are selected', async ({ page }) => {
    // Select document
    await page.getByText('Türkiye Cumhuriyeti Anayasası').click()
    
    // Select two versions
    await page.getByText('1982 Anayasası - Orijinal Metin').click()
    await page.getByText('2010 Referandumu Sonrası Metin').click()
    
    // Check if compare button is enabled
    await expect(page.getByRole('button', { name: 'Karşılaştırmayı Başlat' })).toBeVisible()
  })

  test('should show instruction when only one version is selected', async ({ page }) => {
    // Select document
    await page.getByText('Türkiye Cumhuriyeti Anayasası').click()
    
    // Select one version
    await page.getByText('1982 Anayasası - Orijinal Metin').click()
    
    // Check if instruction appears
    await expect(page.getByText('Karşılaştırma için 2 versiyon seçin')).toBeVisible()
  })

  test('should be responsive on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })
    
    // Check if main elements are still visible
    await expect(page.getByRole('heading', { name: 'Anayasa Değişim İzleyici' })).toBeVisible()
    await expect(page.getByText('Türkiye Cumhuriyeti Anayasası')).toBeVisible()
    
    // Check if layout adapts to mobile
    const documentSection = page.locator('text=Mevcut Kanunlar').locator('..')
    await expect(documentSection).toBeVisible()
  })
})
