import type { StoreType } from '../App';

interface StoreCardProps {
  store: StoreType;
}

export function StoreCard({ store }: StoreCardProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={store.image}
          alt={store.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute bottom-3 left-3 w-12 h-12 rounded-full bg-white shadow-md overflow-hidden border-2 border-white">
          <img
            src={store.logo}
            alt={store.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="p-3">
        <h3 className="text-sm text-gray-900 mb-1 truncate">{store.name}</h3>
        <p className="text-xs text-gray-600 truncate">{store.description}</p>
      </div>
    </div>
  );
}
