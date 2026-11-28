/**
 * EmptyState – shown when a list has no items.
 */
const EmptyState = ({ icon: Icon, title, description }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center px-4">
    {Icon && (
      <div className="relative mb-6">
        <div className="w-20 h-20 bg-gradient-to-br from-violet-100 to-purple-100 rounded-3xl flex items-center justify-center shadow-sm">
          <Icon className="w-10 h-10 text-violet-400" />
        </div>
        <div className="absolute -inset-2 bg-violet-50 rounded-[2rem] opacity-60" />
      </div>
    )}
    <h3 className="text-gray-700 font-semibold text-lg mb-2">{title}</h3>
    {description && <p className="text-gray-400 text-sm max-w-xs leading-relaxed">{description}</p>}
  </div>
);

export default EmptyState;
