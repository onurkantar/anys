import Head from 'next/head'

interface LayoutProps {
  children: React.ReactNode
  title?: string
  description?: string
}

export default function Layout({ 
  children, 
  title = 'Anayasa Değişim İzleyici',
  description = 'Kanun metinlerini karşılaştırın ve değişiklikleri görün'
}: LayoutProps) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Anayasa Değişim İzleyici
            </h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Kanun metinlerini karşılaştırın ve değişiklikleri görün
            </p>
          </header>
          {children}
        </div>
      </main>
    </>
  )
}
