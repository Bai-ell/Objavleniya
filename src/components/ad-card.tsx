import type { Ad } from '../App';

interface AdCardProps {
  ad: Ad;
  onClick: () => void;
}

export function AdCard({ ad, onClick }: AdCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' сом';
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group relative"
    >
      {/* Badges */}
      {(ad.isVip || ad.isUrgent) && (
        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
          {ad.isVip && (
            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
              ⭐ VIP
            </span>
          )}
          {ad.isUrgent && (
            <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded">
              СРОЧНО
            </span>
          )}
        </div>
      )}

      <div className="aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={ad.image}
          alt={ad.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-3">
        <h3 className="text-sm text-gray-900 mb-2 line-clamp-2 min-h-[40px]">
          {ad.title}
        </h3>

        <div className="text-blue-600 mb-2">{formatPrice(ad.price)}</div>

        <div className="text-xs text-gray-500">
          {ad.location}
        </div>
      </div>
    </div>
  );
}
