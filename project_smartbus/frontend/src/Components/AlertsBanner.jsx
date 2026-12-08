import { AlertTriangle, Bell, Info, Navigation, X } from 'lucide-react';

const SEVERITY_STYLES = {
  warning: {
    container: 'border-amber-200 bg-amber-50/70',
    iconBg: 'bg-amber-100 text-amber-800',
    badge: 'bg-amber-100 text-amber-800',
    Icon: AlertTriangle,
  },
  diversion: {
    container: 'border-rose-200 bg-rose-50/60',
    iconBg: 'bg-rose-100 text-rose-700',
    badge: 'bg-rose-100 text-rose-800',
    Icon: Navigation,
  },
  info: {
    container: 'border-sky-200 bg-sky-50/60',
    iconBg: 'bg-sky-100 text-sky-700',
    badge: 'bg-sky-100 text-sky-800',
    Icon: Info,
  },
};

/**
 * Displays important bus notifications, delays, and diversion notices.
 */
const AlertsBanner = ({ alerts, onDismissAlert }) => {
  if (!alerts || alerts.length === 0) {
    return null;
  }

  return (
    <section id="alerts-section" aria-label="Important Bus Notifications" className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#0f4c81]" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900">
            Important Bus Notifications
          </h2>
          <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-700">
            {alerts.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {alerts.map((alert) => {
          const style = SEVERITY_STYLES[alert.severity] || SEVERITY_STYLES.info;
          const IconComponent = style.Icon;

          return (
            <div
              key={alert.id}
              className={`rounded-xl border p-3.5 flex items-start gap-3 ${style.container}`}
            >
              <div className={`rounded-lg p-2 shrink-0 ${style.iconBg}`}>
                <IconComponent className="w-4 h-4" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-semibold ${style.badge}`}
                  >
                    Bus {alert.busNumber}
                  </span>
                  <span className="text-[11px] text-slate-500">{alert.updatedAt}</span>
                </div>

                <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                  {alert.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {alert.description}
                </p>
              </div>

              {onDismissAlert && (
                <button
                  type="button"
                  onClick={() => onDismissAlert(alert.id)}
                  aria-label={`Dismiss notification: ${alert.title}`}
                  className="rounded p-1 text-slate-400 hover:bg-white/70 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AlertsBanner;
