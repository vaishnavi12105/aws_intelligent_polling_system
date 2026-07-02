const styles = {
  ACTIVE: 'border-app-success/30 bg-app-success/15 text-green-300',
  RUNNING: 'border-app-warning/30 bg-app-warning/15 text-amber-300',
  FAILED: 'border-app-error/30 bg-app-error/15 text-red-300',
};

export default function StatusBadge({ status }) {
  const label = status?.toUpperCase() || 'RUNNING';

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${styles[label] || styles.RUNNING}`}
    >
      {label}
    </span>
  );
}
