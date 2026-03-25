import { Card, CardContent } from '@/components/ui/card'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function KontakPage() {
  return (
    <section className="bg-white" id="kontak-page">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {/* Page Header */}
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Kunjungi Apotek Pahlawan
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Temukan lokasi kami atau hubungi langsung untuk informasi lebih
            lanjut.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Left: Contact Info */}
          <Card className="border-slate-200" id="contact-info-card">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold text-slate-900">
                Informasi Kontak
              </h2>

              <div className="mt-8 space-y-6">
                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-600">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">WhatsApp</p>
                    <a
                      href="https://wa.me/62811263716"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 text-base font-medium text-slate-900 hover:text-blue-600 transition-colors"
                      id="contact-whatsapp-link"
                    >
                      0811263716
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Email</p>
                    <a
                      href="mailto:handayanisaptarini@gmail.com"
                      className="mt-0.5 text-base font-medium text-slate-900 hover:text-blue-600 transition-colors"
                      id="contact-email-link"
                    >
                      handayanisaptarini@gmail.com
                    </a>
                  </div>
                </div>

                {/* Alamat */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Email</p>
                    <a
                      href="https://maps.app.goo.gl/XMvYmGikQUGu72HB6"
                      className="mt-0.5 text-base font-medium text-slate-900 hover:text-blue-600 transition-colors"
                      id="contact-email-link"
                    >
                      Jl. Pahlawan No. 06, Boyolali
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right: Google Maps */}
          <div className="overflow-hidden rounded-lg" id="google-maps-container">
            <iframe
              src="https://maps.google.com/maps?q=Apotek+Pahlawan+Boyolali&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Apotek Pahlawan"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
