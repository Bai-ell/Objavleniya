import { X, MapPin, Calendar, User, Phone, Eye, Clock } from 'lucide-react';
import type { Ad } from '../App';

interface AdDetailsProps {
  ad: Ad;
  onClose: () => void;
}

export function AdDetails({ ad, onClose }: AdDetailsProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' сом';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', { 
      day: 'numeric', 
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Bar */}
      <div className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-cyan-400 transition-colors">Mashina.kg</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">House.kg</a>
              <a href="#" className="text-cyan-400">Bazar.kg</a>
            </div>
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-white hover:text-cyan-400 transition-colors"
            >
              <X className="w-4 h-4" />
              Вернуться к объявлениям
            </button>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={onClose}
            className="text-blue-600 hover:text-blue-700 flex items-center gap-2"
          >
            ← Назад к списку
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Image and Description */}
          <div className="lg:col-span-2 space-y-4">
            {/* Image */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="aspect-[4/3] bg-gray-900 flex items-center justify-center">
                <img
                  src={ad.image}
                  alt={ad.title}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-gray-900 mb-4">Описание</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {ad.description}
              </p>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Eye className="w-4 h-4" />
                    <span>152 просмотра</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>Обновлено: {formatDate(ad.date)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Price and Contact */}
          <div className="space-y-4">
            {/* Price Card */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="mb-4">
                {ad.isVip && (
                  <span className="inline-block bg-blue-600 text-white text-xs px-3 py-1 rounded mb-2">
                    ⭐ VIP объявление
                  </span>
                )}
                {ad.isUrgent && (
                  <span className="inline-block bg-orange-500 text-white text-xs px-3 py-1 rounded ml-2 mb-2">
                    СРОЧНО
                  </span>
                )}
              </div>

              <h1 className="text-gray-900 text-xl mb-4">{ad.title}</h1>
              <div className="text-blue-600 text-3xl mb-6">{formatPrice(ad.price)}</div>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4 text-cyan-500" />
                  <span>{ad.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4 text-cyan-500" />
                  <span>{formatDate(ad.date)}</span>
                </div>
              </div>

              <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors mb-3">
                Показать телефон
              </button>
              <button className="w-full bg-cyan-500 text-white py-3 rounded-lg hover:bg-cyan-600 transition-colors">
                Написать сообщение
              </button>
            </div>

            {/* Seller Card */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-gray-900 mb-4">Продавец</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-gray-900">{ad.contactName}</div>
                  <div className="text-sm text-gray-500">На сайте с 2023</div>
                </div>
              </div>
              <a 
                href={`tel:${ad.contactPhone}`}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm"
              >
                <Phone className="w-4 h-4" />
                {ad.contactPhone}
              </a>
            </div>

            {/* Safety Tips */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="text-gray-900 text-sm mb-2">Безопасная сделка</h4>
              <ul className="text-xs text-gray-700 space-y-1">
                <li>• Встречайтесь в людных местах</li>
                <li>• Проверяйте товар перед оплатой</li>
                <li>• Не отправляйте предоплату</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Similar Ads */}
        <div className="mt-10">
          <h2 className="text-gray-900 mb-6">Похожие объявления</h2>
          <div className="bg-white rounded-lg shadow-sm p-8 text-center text-gray-500">
            Здесь будут отображаться похожие объявления
          </div>
        </div>
      </div>
    </div>
  );
}
