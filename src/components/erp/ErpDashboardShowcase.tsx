import React, {useState} from 'react';
import {
  ArrowUpRight,
  Boxes,
  Building2,
  ClipboardCheck,
  ExternalLink,
  Factory,
  FileSpreadsheet,
  SunMedium,
  Warehouse,
} from 'lucide-react';
import {BRAND} from '../../config/brand.ts';
import {ROUTES} from '../../config/routes.ts';
import {Link} from '../../lib/router.tsx';

type ConsoleTabId = 'manufacturing' | 'solar' | 'mandi' | 'finance';

interface ConsoleTabSpec {
  id: ConsoleTabId;
  label: string;
  moduleTitle: string;
  erpHref: string;
  erpLabel: string;
  icon: React.ComponentType<{className?: string; 'aria-hidden'?: boolean}>;
  summaryCells: {label: string; value: string; note: string}[];
  columns: string[];
  rows: string[][];
}

const CONSOLE_TABS: ConsoleTabSpec[] = [
  {
    id: 'manufacturing',
    label: 'Manufacturing & BOM',
    moduleTitle: 'Shop-Floor Work Orders & Dual-Unit Material Control',
    erpHref: '/erp/manufacturing-industrial-erp/',
    erpLabel: 'Explore Manufacturing ERP',
    icon: Factory,
    summaryCells: [
      {label: 'Active Work Orders', value: '14 Batches', note: 'Tracked across Rolling & QC'},
      {label: 'Raw Material Stock', value: '142.80 MT', note: 'Dual Weight + Bundle Ledger'},
      {label: 'Dispatch Ready Lots', value: '06 Lots', note: 'Weighbridge & Challan Linked'},
    ],
    columns: ['Batch Code', 'Stage', 'Material Input', 'Output / Yield', 'Status'],
    rows: [
      ['WO-MIL-204', 'Finishing Mill', '12.50 MT Billet', '12.15 MT (97.2%)', 'QC Passed'],
      ['WO-FAB-189', 'Cut & Bend', '4.20 MT Plates', '380 Units', 'In Progress'],
      ['WO-MIL-207', 'Raw Allocation', '8.00 MT Coil', 'Scheduled Shift-2', 'BOM Reserved'],
    ],
  },
  {
    id: 'solar',
    label: 'Solar EPC Projects',
    moduleTitle: 'Site Survey → BOM Serials → DISCOM & AMC Pipeline',
    erpHref: ROUTES.SOLAR_ERP,
    erpLabel: 'Explore Solar ERP Software',
    icon: SunMedium,
    summaryCells: [
      {label: 'Survey & Sizing Queue', value: '19 Sites', note: 'Rooftop & C&I Proposals'},
      {label: 'Serials Allocated', value: '412 Modules', note: 'Warranty-Linked Inventory'},
      {label: 'DISCOM Net Metering', value: '11 Files', note: 'Subsidy & Commissioning Logs'},
    ],
    columns: ['Project ID', 'Capacity', 'Site Stage', 'Serial Allocation', 'Next Action'],
    rows: [
      ['SOL-RES-412', '5 kW On-Grid', 'Installation Complete', '9 Panels + 1 Inv.', 'DISCOM Inspection'],
      ['SOL-IND-088', '120 kW C&I', 'Structure & DC Cabling', '216 Modules Issued', 'Earthing Sign-Off'],
      ['SOL-RES-419', '8 kW Hybrid', 'Site Survey Logged', 'Pending Approval', 'Generate BOM'],
    ],
  },
  {
    id: 'mandi',
    label: 'Mandi & Wholesale',
    moduleTitle: 'High-Speed Lot Auction, Farmer Patti & Crate Ledger',
    erpHref: '/erp/fruit-mandi-trading-erp/',
    erpLabel: 'Explore Fruit Mandi ERP',
    icon: Warehouse,
    summaryCells: [
      {label: 'Morning Lot Splits', value: '86 Entries', note: 'Keyboard-First Auction Grid'},
      {label: 'Crate Circulation', value: '1,240 Crates', note: 'Printed on Every Buyer Slip'},
      {label: 'Farmer Patti Sheets', value: '24 Settled', note: 'Commission & Hammali Auto'},
    ],
    columns: ['Party / Farmer', 'Lot Commodity', 'Net Weight', 'Crates Out/In', 'Settlement'],
    rows: [
      ['Lot #A-104 (Grower)', 'Nashik Pomegranate', '1,840 kg', '+92 Crates Inward', 'Patti Generated'],
      ['Buyer — City Mart', 'Apple + Citrus Split', '310 kg', '+16 / -12 Crates', 'Cash + Credit'],
      ['Warehouse — Bay 2', 'Cold Store Lot Transfer', '2,400 kg', '480 Boxes Sealed', 'Stock Verified'],
    ],
  },
  {
    id: 'finance',
    label: 'GST & Multi-Branch',
    moduleTitle: 'Unified Accounting, Branch Stock & Approval Governance',
    erpHref: '/erp/accounting-billing-erp/',
    erpLabel: 'Explore Accounting ERP',
    icon: FileSpreadsheet,
    summaryCells: [
      {label: 'Branch Warehouses', value: '04 Locations', note: 'Isolated Role Permissions'},
      {label: 'Credit Limit Alerts', value: '03 Held', note: 'Overdue Threshold Active'},
      {label: 'GST Register Status', value: 'Synchronized', note: 'Sales, Purchase & E-Way'},
    ],
    columns: ['Document Ref', 'Branch', 'Ledger Entry', 'Approval Rule', 'Accounting State'],
    rows: [
      ['INV-BHL-882', 'Bhilai Main', 'GST B2B Tax Invoice', 'Credit Limit Checked', 'Posted to Ledger'],
      ['TRN-RPR-114', 'Raipur Hub', 'Inter-Godown Transfer', 'Store Manager Approved', 'Stock Balanced'],
      ['PO-VND-309', 'Central Purchase', 'Vendor GRN Match', 'Director Sign-Off', 'Payable Scheduled'],
    ],
  },
];

export function ErpDashboardShowcase() {
  const [activeTabId, setActiveTabId] = useState<ConsoleTabId>('manufacturing');
  const activeTab = CONSOLE_TABS.find((t) => t.id === activeTabId) ?? CONSOLE_TABS[0];
  const ActiveIcon = activeTab.icon;

  return (
    <div className="rounded-2xl border border-[#013230]/15 bg-[#FFFFFF] shadow-[0_24px_60px_-20px_rgba(1,50,48,0.18)] overflow-hidden">
      {/* Top Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#134E4B] bg-[#013230] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1D5E5A]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFFFFF]/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF6A1F]" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]">
            Klyia Unified ERP Workspace — Interactive Workflow Preview
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF6A1F]">
          <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Role-Based Multi-Department Architecture</span>
        </span>
      </div>

      {/* Tab Selector */}
      <div
        role="tablist"
        aria-label="ERP Workflow Modules Preview"
        className="flex flex-wrap gap-2 border-b border-[#013230]/15 bg-[#FFFFFF] px-5 py-3"
      >
        {CONSOLE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isSelected = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTabId(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#013230] text-[#FFFFFF] shadow-xs'
                  : 'bg-[#FFFFFF] text-[#013230] border border-[#013230]/15 hover:border-[#FF6A1F]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden={true} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Console Body */}
      <div className="p-5 sm:p-6 space-y-5 bg-[#FFFFFF]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#013230] text-[#FF6A1F] border border-[#013230]">
              <ActiveIcon className="w-5 h-5" aria-hidden={true} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C9480A]">
                Sample Screen Architecture
              </p>
              <h3 className="text-base sm:text-lg font-bold text-[#013230]">
                {activeTab.moduleTitle}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {activeTab.id === 'solar' ? (
              <a
                href={BRAND.solarDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#FF6A1F] px-3.5 py-1.5 text-xs font-bold text-[#013230] hover:bg-[#E8590C] hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            ) : null}
            <Link
              href={activeTab.erpHref}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#013230] hover:text-[#C9480A] whitespace-nowrap shrink-0"
            >
              <span>{activeTab.erpLabel}</span>
              <ArrowUpRight className="w-4 h-4 text-[#C9480A]" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {activeTab.summaryCells.map((cell) => (
            <div
              key={cell.label}
              className="rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-3.5 space-y-1"
            >
              <p className="text-xs font-medium text-[#2D5452]">{cell.label}</p>
              <p className="text-lg font-bold text-[#013230] tabular-nums">{cell.value}</p>
              <p className="text-xs text-[#446B68]">{cell.note}</p>
            </div>
          ))}
        </div>

        {/* Clean Tabular Data Sample */}
        <div className="overflow-x-auto rounded-xl border border-[#013230]/15">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead className="bg-[#FFFFFF] border-b border-[#013230]/15 text-[#013230]">
              <tr>
                {activeTab.columns.map((col) => (
                  <th key={col} className="px-4 py-2.5 font-semibold whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#013230]/15 bg-[#FFFFFF]">
              {activeTab.rows.map((row) => (
                <tr key={row[0]} className="hover:bg-[#FFFFFF]/70 transition-colors">
                  {row.map((val, idx) => (
                    <td
                      key={`${row[0]}-${idx}`}
                      className={`px-4 py-2.5 whitespace-nowrap ${
                        idx === 0
                          ? 'font-mono text-xs font-semibold text-[#C9480A]'
                          : idx === row.length - 1
                            ? 'font-semibold text-[#013230]'
                            : 'text-[#2D5452]'
                      }`}
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#446B68]">
          <span className="inline-flex items-center gap-1.5">
            <Boxes className="w-3.5 h-3.5 text-[#C9480A]" aria-hidden="true" />
            <span>Illustrative workflow screen — labels, approvals &amp; reports customized per client.</span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#013230]">
            <ClipboardCheck className="w-3.5 h-3.5 text-[#C9480A]" aria-hidden="true" />
            <span>Web + Mobile Responsive</span>
          </span>
        </div>
      </div>
    </div>
  );
}
