import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Pill, HeartPulse, Syringe, Activity } from 'lucide-react'

const services = [
  {
    icon: Pill,
    title: 'Obat & Resep',
    description: 'Layanan obat lengkap, aman, dan terjamin keasliannya.',
  },
  {
    icon: HeartPulse,
    title: 'Vitamin & Suplemen',
    description: 'Jaga daya tahan tubuh dengan berbagai suplemen pilihan.',
  },
  {
    icon: Syringe,
    title: 'Alat Kesehatan',
    description: 'Kebutuhan alat medis dasar untuk perawatan di rumah.',
  },
  {
    icon: Activity,
    title: 'Cek Kesehatan',
    description: 'Fasilitas cek tensi, gula darah, asam urat, dan kolesterol.',
  },
]

export default function LayananPage() {
  return (
    <section className="bg-white" id="layanan-page">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {/* Page Header */}
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Produk &amp; Layanan Kami
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Kami menyediakan berbagai produk dan layanan kesehatan untuk memenuhi
            kebutuhan Anda dan keluarga.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card
                key={service.title}
                className="group hover:shadow-md"
                id={`service-card-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <CardHeader>
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
