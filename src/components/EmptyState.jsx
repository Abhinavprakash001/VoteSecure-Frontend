/**
 * EmptyState – shown when a list has no items.
 */
const EmptyState = ({ icon: Icon, title, description }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center px-4">
    {Icon && (
      <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-slate-400" />
      </div>
    )}
    <h3 className="text-slate-700 font-semibold text-lg mb-1">{title}</h3>
    {description && <p className="text-slate-400 text-sm max-w-xs">{description}</p>}
  </div>
);

export default EmptyState;
