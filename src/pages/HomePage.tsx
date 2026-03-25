import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Clock, ArrowRight, Store } from 'lucide-react'

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-white" id="hero-section">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left: Text Content */}
            <div className="max-w-xl">
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Solusi Sehat Optimal
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                Melayani kebutuhan kesehatan masyarakat Boyolali dengan sepenuh
                hati dan kualitas terjamin sejak 2010.
              </p>
              <div className="mt-8">
                <Link to="/layanan">
                  <Button size="lg" id="hero-cta-btn">
                    Lihat Layanan
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right: Image Placeholder */}
            <div className="flex items-center justify-center">
              <div className="flex h-72 w-full items-center justify-center rounded-lg bg-slate-100 sm:h-80 lg:h-96" id="hero-image-placeholder">
                <div className="text-center">
                  <Store className="mx-auto h-16 w-16 text-slate-300" />
                  <p className="mt-3 text-sm text-slate-400">Foto Apotek Pahlawan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Banner */}
      <section className="bg-blue-50" id="info-banner">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-6">
            <div className="flex items-center gap-2 text-blue-700">
              <Clock className="h-5 w-5" />
              <span className="text-sm font-semibold">Jam Operasional</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <span className="text-sm font-medium text-slate-700">
                Senin – Sabtu: 07.00 – 21.00
              </span>
              <span className="hidden text-slate-300 sm:inline">|</span>
              <span className="text-sm font-medium text-red-600">
                Tanggal Merah: Tutup
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
