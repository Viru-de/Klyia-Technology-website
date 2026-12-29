import React from 'react';
import {ArrowRight} from 'lucide-react';
import {toWebpAssetPath} from '../../config/banners.ts';
import {CORE_SERVICES} from '../../config/homeData.ts';
import {ROUTES} from '../../config/routes.ts';
import {Link} from '../../lib/router.tsx';
import {Button} from '../ui/Button.tsx';
import {Container} from '../ui/Container.tsx';
import {ServiceIcon} from '../ui/Icon.tsx';
import {MediaFrame} from '../ui/MediaFrame.tsx';
import {SectionHeading} from '../ui/SectionHeading.tsx';

export function ServicesPreview() {
  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-20 lg:py-24 border-b border-[#013230]/15">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Core Capabilities"
            title="Software, ERP & Digital Growth Services"
            description="End-to-end engineering and search growth capabilities built to modernize operations and expand customer reach."
          />
          <Button href={ROUTES.SERVICES} variant="outline" size="md" className="self-start md:self-auto">
            <span>Explore All Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="relative group flex flex-col overflow-hidden rounded-xl border border-[#013230]/15 bg-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6A1F] hover:shadow-[0_14px_34px_-16px_rgba(1,50,48,0.2)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#013230]">
                <MediaFrame
                  src={service.image}
                  webpSrc={service.webpImage ?? toWebpAssetPath(service.image)}
                  alt={service.alt}
                  width={640}
                  height={400}
                  fallbackLabel={service.title}
                  imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#013230]/60 via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#013230] border border-[#013230] text-[#FF6A1F] group-hover:bg-[#FF6A1F] group-hover:text-[#013230] group-hover:border-[#FF6A1F] transition-colors duration-200">
                      <ServiceIcon name={service.icon} className="w-4 h-4" />
                    </div>
                    <h3 className="text-[17px] font-bold leading-snug text-[#013230] group-hover:text-[#C9480A] transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-[1.65] text-[#2D5452]">
                    {service.description}
                  </p>
                </div>

                <Link
                  href={service.href}
                  className="mt-5 pt-3.5 border-t border-[#013230]/15 inline-flex items-center gap-1.5 text-sm font-semibold text-[#013230] group-hover:text-[#C9480A] transition-colors after:absolute after:inset-0"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#C9480A] transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
