import React from 'react';
import {ArrowRight} from 'lucide-react';
import {SERVICES_MEGA_MENU} from '../../config/navigation.ts';
import {ROUTES, normalizePathname} from '../../config/routes.ts';
import {Link, useRouter} from '../../lib/router.tsx';
import {Container} from '../ui/Container.tsx';

interface ServicesMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ServicesMegaMenu({isOpen, onClose}: ServicesMegaMenuProps) {
  const {pathname} = useRouter();
  const currentPath = normalizePathname(pathname);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      id="services-mega-menu"
      role="region"
      aria-label="Services Menu"
      className="absolute left-0 right-0 top-full z-[80] max-h-[calc(100vh-4.5rem)] overflow-y-auto border-b border-[#134E4B] bg-[#012523] shadow-[0_24px_60px_-16px_rgba(1,37,35,0.65)]"
    >
      <Container className="py-7">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SERVICES_MEGA_MENU.map((column) => (
            <div
              key={column.heading}
              className="rounded-xl border border-[#134E4B] bg-[#013230] p-4 space-y-2.5 shadow-[0_8px_24px_rgba(1,37,35,0.4)]"
            >
              <Link
                href={column.href}
                onNavigate={onClose}
                className="text-xs font-bold uppercase tracking-[0.08em] text-[#FFFFFF] hover:text-[#FF6A1F] pb-2.5 border-b border-[#134E4B] flex items-center gap-2 transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-xs bg-[#FF6A1F]" aria-hidden="true" />
                <span>{column.heading}</span>
              </Link>
              <ul className="space-y-1 bg-[#013230]">
                {column.items.map((item) => {
                  const isItemActive = currentPath === normalizePathname(item.href);

                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onNavigate={onClose}
                        aria-current={isItemActive ? 'page' : undefined}
                        className={`group flex items-center justify-between rounded-md px-2.5 py-1.5 text-[13px] transition-colors duration-150 ${
                          isItemActive
                            ? 'bg-[#034C48] border-l-2 border-[#FF6A1F] text-[#FFFFFF] font-semibold'
                            : 'bg-[#013230] text-[#FFFFFF] font-medium hover:bg-[#024542] hover:text-[#FF6A1F]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          className={`w-3.5 h-3.5 text-[#FF6A1F] transition-all duration-150 shrink-0 ${
                            isItemActive
                              ? 'opacity-100 translate-x-0'
                              : 'opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-5 border-t border-[#134E4B] flex flex-wrap items-center justify-between gap-6">
          <p className="text-sm text-[#FFFFFF]/80">
            Need an integrated software, ERP, and digital growth roadmap tailored to your operations?
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <Link
              href={ROUTES.SERVICES}
              onNavigate={onClose}
              className="text-sm font-semibold text-[#FFFFFF] hover:text-[#FF6A1F] bg-[#013230] hover:bg-[#024542] border border-[#1D5E5A] hover:border-[#FF6A1F] rounded-lg px-3.5 py-2 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4 text-[#FF6A1F]" aria-hidden="true" />
            </Link>
            <Link
              href={ROUTES.GET_A_QUOTE}
              onNavigate={onClose}
              className="rounded-lg bg-[#FF6A1F] px-4 py-2 text-xs font-bold text-[#013230] hover:bg-[#E8590C] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
            >
              Request Consultation
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
