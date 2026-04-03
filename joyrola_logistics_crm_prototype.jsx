import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock3,
  DollarSign,
  Filter,
  LayoutDashboard,
  Mail,
  Menu,
  Package,
  Phone,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Truck,
  UserPlus,
  Users,
  XCircle,
} from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "contacts", label: "Contacts", icon: Users },
  { id: "deals", label: "Deals", icon: DollarSign },
  { id: "dispatch", label: "Dispatch", icon: Truck },
  { id: "email", label: "Email Center", icon: Mail },
  { id: "calendar", label: "Calendar", icon: CalendarDays },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

const kpis = [
  { label: "Open Deals", value: 28, sub: "+6 this week", icon: DollarSign },
  { label: "Active Loads", value: 16, sub: "4 arriving today", icon: Truck },
  { label: "Clients", value: 124, sub: "12 new this month", icon: Users },
  { label: "Follow-Ups", value: 19, sub: "7 overdue", icon: ClipboardList },
];

const pipeline = {
  "New Lead": [
    { id: "L-101", company: "Fresh Gulf Produce", value: "$5,800", owner: "Rudy" },
    { id: "L-102", company: "Atlas Retail Supply", value: "$3,200", owner: "Sandra" },
  ],
  Quoted: [
    { id: "Q-204", company: "Prime Temp Cargo", value: "$9,400", owner: "Rudy" },
    { id: "Q-205", company: "Metro Building Goods", value: "$6,150", owner: "Jean" },
  ],
  Booked: [
    { id: "B-311", company: "Sunline Auto Movers", value: "$12,000", owner: "Dispatcher" },
  ],
  "In Transit": [
    { id: "T-411", company: "Gulf Fresh Logistics", value: "$8,900", owner: "Ops" },
    { id: "T-412", company: "National Reefer Group", value: "$10,200", owner: "Ops" },
  ],
  Delivered: [
    { id: "D-510", company: "Bay Area Foods", value: "$4,750", owner: "Accounting" },
  ],
};

const contactsSeed = [
  { name: "Maria Thompson", company: "Prime Temp Cargo", role: "Shipping Manager", email: "maria@primetemp.com", phone: "(813) 555-0145", status: "Hot" },
  { name: "Kevin Saint", company: "Sunline Auto Movers", role: "Fleet Coordinator", email: "kevin@sunlineauto.com", phone: "(813) 555-0131", status: "Active" },
  { name: "Angela Pierre", company: "Fresh Gulf Produce", role: "Operations Lead", email: "angela@freshgulf.com", phone: "(813) 555-0188", status: "Hot" },
  { name: "David Brooks", company: "Metro Building Goods", role: "Procurement", email: "david@metrobg.com", phone: "(813) 555-0177", status: "Warm" },
  { name: "Lisa Bernard", company: "Bay Area Foods", role: "Warehouse Admin", email: "lisa@bayfoods.com", phone: "(813) 555-0112", status: "Active" },
];

const loads = [
  { ref: "JR-2201", client: "Prime Temp Cargo", route: "Tampa, FL → Atlanta, GA", equipment: "Reefer", status: "Booked", eta: "Today 4:30 PM" },
  { ref: "JR-2202", client: "Sunline Auto Movers", route: "Orlando, FL → Charlotte, NC", equipment: "Car Hauler", status: "In Transit", eta: "Tomorrow 11:00 AM" },
  { ref: "JR-2203", client: "Fresh Gulf Produce", route: "Lakeland, FL → Miami, FL", equipment: "Dry Van", status: "Delivered", eta: "Completed" },
  { ref: "JR-2204", client: "Metro Building Goods", route: "Tampa, FL → Jacksonville, FL", equipment: "Flatbed", status: "Needs Dispatch", eta: "Pending" },
];

const calendarEventsSeed = [
  { title: "Client Follow-Up: Prime Temp Cargo", time: "9:00 AM", day: "Mon", type: "Call" },
  { title: "Dispatch Review Meeting", time: "11:30 AM", day: "Tue", type: "Internal" },
  { title: "Warehouse Pickup Window", time: "2:00 PM", day: "Wed", type: "Pickup" },
  { title: "Invoice Approval Block", time: "4:00 PM", day: "Thu", type: "Finance" },
  { title: "Weekly Sales + Operations Sync", time: "10:00 AM", day: "Fri", type: "Meeting" },
];

const templates = [
  "Rate confirmation",
  "Dispatch update",
  "Invoice reminder",
  "Delivery confirmation",
  "New client welcome",
];

function Badge({ children, tone = "default" }) {
  const tones = {
    default: "bg-slate-100 text-slate-700 border-slate-200",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    danger: "bg-rose-50 text-rose-700 border-rose-200",
    info: "bg-blue-50 text-blue-700 border-blue-200",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${tones[tone] || tones.default}`}>
      {children}
    </span>
  );
}

function Panel({ title, subtitle, right, children }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
        </div>
        {right}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function CRMButton({ icon: Icon, children, variant = "primary", onClick }) {
  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-slate-100 text-slate-800 hover:bg-slate-200",
    dark: "bg-slate-900 text-white hover:bg-slate-800",
    success: "bg-emerald-600 text-white hover:bg-emerald-700",
  };
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium transition ${styles[variant]}`}
    >
      {Icon ? <Icon className="h-4 w-4" /> : null}
      {children}
    </button>
  );
}

function Sidebar({ active, setActive, mobileOpen, setMobileOpen }) {
  return (
    <>
      <div className={`fixed inset-0 z-30 bg-slate-950/40 lg:hidden ${mobileOpen ? "block" : "hidden"}`} onClick={() => setMobileOpen(false)} />
      <aside
        className={`fixed left-0 top-0 z-40 h-full w-72 transform border-r border-slate-200 bg-slate-950 text-white transition duration-300 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold">J</div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-blue-200">JOYROLA</p>
            <h1 className="text-lg font-semibold">Logistics CRM</h1>
          </div>
        </div>

        <div className="px-4 py-5">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Workspace</p>
            <p className="mt-2 text-sm text-slate-200">Bitrix24-style operations center for leads, dispatch, email, and scheduling.</p>
          </div>
        </div>

        <nav className="space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActive(item.id);
                  setMobileOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm transition ${
                  isActive ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="flex-1">{item.label}</span>
                {isActive ? <ChevronRight className="h-4 w-4" /> : null}
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 p-4">
          <div className="rounded-3xl bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Rudolph Donatien</p>
                <p className="text-xs text-slate-400">Account Director</p>
              </div>
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function TopBar({ onQuickLead, onQuickEmail, onQuickEvent, search, setSearch, setMobileOpen }) {
  return (
    <div className="sticky top-0 z-20 border-b border-slate-200 bg-slate-50/85 backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 lg:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">JOYROLA Logistics CRM</h2>
            <p className="text-sm text-slate-500">Sales, dispatch, communications, and calendar in one place.</p>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end gap-3">
          <div className="relative min-w-[220px] max-w-md flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search clients, deals, loads..."
              className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none ring-0 transition focus:border-blue-400"
            />
          </div>

          <CRMButton icon={UserPlus} variant="secondary" onClick={onQuickLead}>New Lead</CRMButton>
          <CRMButton icon={Mail} onClick={onQuickEmail}>Email Push</CRMButton>
          <CRMButton icon={CalendarDays} variant="dark" onClick={onQuickEvent}>Add Event</CRMButton>
        </div>
      </div>
    </div>
  );
}

function KPISection() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {kpis.map((item, i) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-slate-500">{item.label}</p>
                <p className="mt-3 text-3xl font-semibold text-slate-950">{item.value}</p>
                <p className="mt-2 text-sm text-slate-500">{item.sub}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function PipelineBoard() {
  return (
    <div className="grid gap-4 xl:grid-cols-5">
      {Object.entries(pipeline).map(([stage, cards]) => (
        <div key={stage} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-slate-900">{stage}</h4>
              <p className="text-xs text-slate-500">{cards.length} items</p>
            </div>
            <Badge tone="info">Pipeline</Badge>
          </div>
          <div className="space-y-3">
            {cards.map((card) => (
              <motion.div
                key={card.id}
                whileHover={{ y: -2 }}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{card.company}</p>
                    <p className="mt-1 text-xs text-slate-500">{card.id} • Owner: {card.owner}</p>
                  </div>
                  <Badge tone="success">{card.value}</Badge>
                </div>
                <div className="mt-4 flex gap-2">
                  <button className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700">Open</button>
                  <button className="rounded-xl bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">Move</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ContactsView({ search, contacts, onEmail, onNewDeal }) {
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return contacts.filter((c) =>
      [c.name, c.company, c.role, c.email, c.phone, c.status].join(" ").toLowerCase().includes(q)
    );
  }, [contacts, search]);

  return (
    <Panel
      title="Client Contacts"
      subtitle="Manage shippers, brokers, operations contacts, and decision-makers."
      right={<CRMButton icon={Plus}>Add Contact</CRMButton>}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Filter className="h-4 w-4" />
          {filtered.length} visible contact{filtered.length === 1 ? "" : "s"}
        </div>
        <Badge tone="info">CRM Directory</Badge>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200">
        <div className="grid grid-cols-12 gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <div className="col-span-3">Name</div>
          <div className="col-span-2">Company</div>
          <div className="col-span-2">Role</div>
          <div className="col-span-2">Contact</div>
          <div className="col-span-1">Status</div>
          <div className="col-span-2">Actions</div>
        </div>
        {filtered.map((contact) => (
          <div key={contact.email} className="grid grid-cols-12 gap-3 border-b border-slate-100 px-4 py-4 text-sm last:border-b-0">
            <div className="col-span-3">
              <p className="font-semibold text-slate-900">{contact.name}</p>
            </div>
            <div className="col-span-2 text-slate-700">{contact.company}</div>
            <div className="col-span-2 text-slate-600">{contact.role}</div>
            <div className="col-span-2 text-slate-600">
              <p>{contact.email}</p>
              <p className="text-xs text-slate-500">{contact.phone}</p>
            </div>
            <div className="col-span-1">
              <Badge tone={contact.status === "Hot" ? "danger" : contact.status === "Warm" ? "warning" : "success"}>{contact.status}</Badge>
            </div>
            <div className="col-span-2 flex flex-wrap gap-2">
              <button onClick={() => onEmail(contact.name)} className="rounded-xl bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">Email</button>
              <button onClick={() => onNewDeal(contact.company)} className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700">New Deal</button>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function DispatchView() {
  return (
    <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
      <Panel title="Load Dispatch Board" subtitle="Track equipment, movement, and customer commitments." right={<CRMButton icon={Plus}>New Load</CRMButton>}>
        <div className="space-y-3">
          {loads.map((load) => (
            <div key={load.ref} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{load.ref} • {load.client}</p>
                  <p className="mt-1 text-sm text-slate-600">{load.route}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone={load.status === "Delivered" ? "success" : load.status === "Needs Dispatch" ? "warning" : "info"}>{load.status}</Badge>
                  <Badge>{load.equipment}</Badge>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
                <span>ETA: {load.eta}</span>
                <div className="flex gap-2">
                  <button className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700">Assign</button>
                  <button className="rounded-xl bg-blue-600 px-3 py-2 text-xs font-medium text-white">Update Client</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Dispatch Snapshot" subtitle="Critical actions that keep loads moving.">
        <div className="space-y-4">
          <div className="rounded-2xl bg-blue-50 p-4">
            <div className="flex items-center gap-3">
              <Truck className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-slate-900">4 loads need customer updates</p>
                <p className="text-sm text-slate-600">Push delivery ETA changes before noon.</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-amber-50 p-4">
            <div className="flex items-center gap-3">
              <Clock3 className="h-5 w-5 text-amber-600" />
              <div>
                <p className="font-medium text-slate-900">2 pickup windows approaching</p>
                <p className="text-sm text-slate-600">Confirm driver arrival and dock instructions.</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <div>
                <p className="font-medium text-slate-900">Invoices ready for 3 delivered loads</p>
                <p className="text-sm text-slate-600">Send accounting handoff before end of day.</p>
              </div>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function EmailCenter({ emailDraft, setEmailDraft, onPush }) {
  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_0.85fr]">
      <Panel title="Email Push Center" subtitle="Fast client communication, rate confirmations, reminders, and updates." right={<Badge tone="info">Connected-ready</Badge>}>
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <input className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400" placeholder="To" defaultValue="client@company.com" />
            <input className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400" placeholder="Subject" defaultValue="Load update from JOYROLA Logistics" />
          </div>
          <textarea
            value={emailDraft}
            onChange={(e) => setEmailDraft(e.target.value)}
            className="min-h-[220px] w-full rounded-2xl border border-slate-200 px-4 py-4 text-sm outline-none focus:border-blue-400"
          />
          <div className="flex flex-wrap gap-3">
            <CRMButton icon={Mail} onClick={onPush}>Send Email Push</CRMButton>
            <CRMButton icon={Bell} variant="secondary">Save Template</CRMButton>
            <CRMButton icon={Phone} variant="secondary">Create Follow-Up Call</CRMButton>
          </div>
        </div>
      </Panel>

      <Panel title="Quick Templates" subtitle="Common logistics communication shortcuts.">
        <div className="space-y-3">
          {templates.map((template) => (
            <button key={template} className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left hover:bg-slate-100">
              <span className="text-sm font-medium text-slate-800">{template}</span>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </button>
          ))}
          <div className="rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
            Connect Gmail or Outlook later to send real messages, save threads to CRM, and create calendar events from emails.
          </div>
        </div>
      </Panel>
    </div>
  );
}

function CalendarView({ events, onAddEvent }) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
      <Panel title="Operations Calendar" subtitle="Meetings, pickups, client calls, reminders, and invoicing blocks." right={<CRMButton icon={Plus} onClick={onAddEvent}>New Event</CRMButton>}>
        <div className="grid grid-cols-7 gap-3">
          {days.map((day) => (
            <div key={day} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
              <p className="mb-3 text-sm font-semibold text-slate-900">{day}</p>
              <div className="space-y-2">
                {events.filter((e) => e.day === day).map((event, index) => (
                  <div key={`${event.title}-${index}`} className="rounded-xl bg-white p-3 shadow-sm">
                    <p className="text-xs font-semibold text-blue-700">{event.time}</p>
                    <p className="mt-1 text-sm font-medium text-slate-900">{event.title}</p>
                    <p className="mt-1 text-xs text-slate-500">{event.type}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Today’s Agenda" subtitle="Calendar synced actions and reminders.">
        <div className="space-y-3">
          {events.slice(0, 4).map((event, i) => (
            <div key={`${event.title}-${i}`} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{event.title}</p>
                  <p className="mt-1 text-xs text-slate-500">{event.day} • {event.time}</p>
                </div>
                <Badge tone="info">{event.type}</Badge>
              </div>
            </div>
          ))}
          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
            Later, this can sync with Google Calendar or Outlook and generate reminders automatically.
          </div>
        </div>
      </Panel>
    </div>
  );
}

function ReportsView() {
  const bars = [72, 58, 86, 64, 92, 70];
  const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
      <Panel title="Sales + Operations Performance" subtitle="Simple executive snapshot for leadership.">
        <div className="space-y-4">
          {bars.map((bar, i) => (
            <div key={labels[i]}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">{labels[i]}</span>
                <span className="text-slate-500">{bar}% target achieved</span>
              </div>
              <div className="h-3 rounded-full bg-slate-100">
                <div className="h-3 rounded-full bg-blue-600" style={{ width: `${bar}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Executive Summary" subtitle="Key focus areas this month.">
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-2xl bg-slate-50 p-4"><span className="font-semibold text-slate-900">Revenue trend:</span> Consistent growth driven by reefer and auto-hauler lanes.</div>
          <div className="rounded-2xl bg-slate-50 p-4"><span className="font-semibold text-slate-900">Client retention:</span> Strong, with repeat business from top 10 active accounts.</div>
          <div className="rounded-2xl bg-slate-50 p-4"><span className="font-semibold text-slate-900">Operational risk:</span> Dispatch follow-up timing needs improvement on late-day loads.</div>
        </div>
      </Panel>
    </div>
  );
}

function SettingsView() {
  return (
    <Panel title="Workspace Settings" subtitle="Branding, user permissions, integrations, and workflow rules.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[
          "Branding & Logo",
          "Users & Roles",
          "Email Integration",
          "Calendar Sync",
          "Automation Rules",
          "Notification Center",
        ].map((item) => (
          <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="font-medium text-slate-900">{item}</p>
            <p className="mt-2 text-sm text-slate-500">Configure and expand this module for your live CRM deployment.</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export default function JoyrolaLogisticsCRM() {
  const [active, setActive] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [contacts] = useState(contactsSeed);
  const [events, setEvents] = useState(calendarEventsSeed);
  const [notifications, setNotifications] = useState([
    "New lead added: Atlantic Cold Chain",
    "Dispatch alert: JR-2204 needs assignment",
    "Invoice reminder sent to Bay Area Foods",
  ]);
  const [emailDraft, setEmailDraft] = useState(
    "Hello,\n\nThis is a quick update from JOYROLA Logistics regarding your shipment. We are monitoring the load closely and will keep you informed of any ETA changes.\n\nThank you,\nJOYROLA Logistics"
  );

  const addNotification = (message) => {
    setNotifications((prev) => [message, ...prev].slice(0, 6));
  };

  const handleQuickLead = () => {
    addNotification("Quick action: New lead created in pipeline.");
    setActive("deals");
  };

  const handleQuickEmail = () => {
    addNotification("Email push prepared for client communication.");
    setActive("email");
  };

  const handleQuickEvent = () => {
    setEvents((prev) => [
      { title: "New client calendar hold", time: "1:30 PM", day: "Thu", type: "Call" },
      ...prev,
    ]);
    addNotification("Calendar event added successfully.");
    setActive("calendar");
  };

  const handleSendPush = () => {
    addNotification("Email push sent from JOYROLA Email Center.");
  };

  const handleEmailContact = (name) => {
    setEmailDraft(`Hello ${name},\n\nThank you for working with JOYROLA Logistics. I wanted to follow up with a quick update on your shipping needs and next available capacity.\n\nBest regards,\nJOYROLA Logistics`);
    setActive("email");
    addNotification(`Email draft opened for ${name}.`);
  };

  const handleNewDeal = (company) => {
    addNotification(`New deal workflow started for ${company}.`);
    setActive("deals");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar active={active} setActive={setActive} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <div className="lg:pl-72">
        <TopBar
          onQuickLead={handleQuickLead}
          onQuickEmail={handleQuickEmail}
          onQuickEvent={handleQuickEvent}
          search={search}
          setSearch={setSearch}
          setMobileOpen={setMobileOpen}
        />

        <main className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
            <div className="space-y-6">
              {active === "dashboard" && (
                <>
                  <KPISection />
                  <PipelineBoard />
                  <DispatchView />
                </>
              )}

              {active === "contacts" && (
                <ContactsView search={search} contacts={contacts} onEmail={handleEmailContact} onNewDeal={handleNewDeal} />
              )}

              {active === "deals" && <PipelineBoard />}
              {active === "dispatch" && <DispatchView />}
              {active === "email" && <EmailCenter emailDraft={emailDraft} setEmailDraft={setEmailDraft} onPush={handleSendPush} />}
              {active === "calendar" && <CalendarView events={events} onAddEvent={handleQuickEvent} />}
              {active === "reports" && <ReportsView />}
              {active === "settings" && <SettingsView />}
            </div>

            <div className="space-y-6">
              <Panel
                title="Activity Feed"
                subtitle="Recent actions across CRM, dispatch, and communications."
                right={<Badge tone="success">Live</Badge>}
              >
                <div className="space-y-3">
                  {notifications.map((note, i) => (
                    <div key={`${note}-${i}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                      {note}
                    </div>
                  ))}
                </div>
              </Panel>

              <Panel title="Quick Buttons" subtitle="Shortcuts for everyday work.">
                <div className="grid gap-3">
                  <CRMButton icon={UserPlus} onClick={handleQuickLead}>Create Lead</CRMButton>
                  <CRMButton icon={Mail} variant="secondary" onClick={handleQuickEmail}>Open Email Push</CRMButton>
                  <CRMButton icon={CalendarDays} variant="dark" onClick={handleQuickEvent}>Schedule Follow-Up</CRMButton>
                  <CRMButton icon={Truck} variant="success">Dispatch Load</CRMButton>
                </div>
              </Panel>

              <Panel title="Automation Status" subtitle="Bitrix24-style workflow ideas for JOYROLA.">
                <div className="space-y-3 text-sm text-slate-600">
                  <div className="flex items-center justify-between rounded-2xl border border-slate-200 p-4">
                    <span>Auto-create follow-up after quote</span>
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border border-slate-200 p-4">
                    <span>Email push on ETA change</span>
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border border-slate-200 p-4">
                    <span>Invoice reminder automation</span>
                    <XCircle className="h-5 w-5 text-amber-600" />
                  </div>
                </div>
              </Panel>

              <Panel title="Service Coverage" subtitle="Core JOYROLA equipment profile.">
                <div className="flex flex-wrap gap-2">
                  {[
                    "Flatbed",
                    "Dry Van",
                    "Reefer",
                    "Swing Doors",
                    "Roll Up Doors",
                    "Day Cab",
                    "Sleeper Cab",
                    "Car Hauler",
                    "Van / Mini Van",
                    "Bobtail",
                  ].map((service) => (
                    <Badge key={service}>{service}</Badge>
                  ))}
                </div>
              </Panel>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
