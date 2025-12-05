import { useState } from 'react';
import { AdCard } from './components/ad-card';
import { AdForm } from './components/ad-form';
import { AdDetails } from './components/ad-details';
import { CategoryIcon } from './components/category-icon';
import { StoreCard } from './components/store-card';
import { Search, MapPin, Plus, Store, Zap, ChevronRight } from 'lucide-react';

export interface Ad {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  location: string;
  date: string;
  contactName: string;
  contactPhone: string;
  isVip?: boolean;
  isUrgent?: boolean;
}

export interface StoreType {
  id: string;
  name: string;
  description: string;
  image: string;
  logo: string;
}

const categories = [
  { id: 'shops', name: 'Магазины', icon: 'store' },
  { id: 'clothing', name: 'Личные вещи', icon: 'shirt' },
  { id: 'services', name: 'Услуги', icon: 'wrench' },
  { id: 'electronics', name: 'Электроника', icon: 'monitor' },
  { id: 'home', name: 'Дом и дача', icon: 'home' },
  { id: 'children', name: 'Детям', icon: 'baby' },
  { id: 'hobbies', name: 'Хобби и отдых', icon: 'bike' },
  { id: 'work', name: 'Работа', icon: 'briefcase' },
  { id: 'realestate', name: 'Недвижимость', icon: 'building' },
  { id: 'transport', name: 'Транспорт', icon: 'car' },
  { id: 'business', name: 'Для бизнеса', icon: 'chart' },
  { id: 'animals', name: 'Животные', icon: 'paw' },
  { id: 'medical', name: 'Медицинские товары', icon: 'medical' },
  { id: 'charity', name: 'Благотворительность', icon: 'heart' }
];

const stores: StoreType[] = [
  {
    id: '1',
    name: 'Tech Shop',
    description: 'Магазин электроники и гаджетов',
    image: 'https://images.unsplash.com/photo-1601524909162-ae8725290836?w=400',
    logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100'
  },
  {
    id: '2',
    name: 'Fashion Style',
    description: 'Одежда и аксессуары',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
    logo: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=100'
  },
  {
    id: '3',
    name: 'Home Decor',
    description: 'Товары для дома',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=400',
    logo: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=100'
  },
  {
    id: '4',
    name: 'Sport Pro',
    description: 'Спортивные товары',
    image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400',
    logo: 'https://images.unsplash.com/photo-1611004847263-4ed6d4a2e1b4?w=100'
  }
];

const initialAds: Ad[] = [
  {
    id: '1',
    title: 'iPhone 14 Pro 256GB фиолетовый',
    description: 'В отличном состоянии, всегда в чехле',
    price: 85000,
    category: 'Электроника',
    image: 'https://images.unsplash.com/photo-1678652197342-4e4d99652d37?w=400',
    location: 'Бишкек',
    date: '2025-12-05',
    contactName: 'Алексей',
    contactPhone: '+996 555 123 456',
    isVip: true,
    isUrgent: true
  },
  {
    id: '2',
    title: 'MacBook Pro 16" M2 Pro',
    description: 'Идеальное состояние, 512GB SSD',
    price: 180000,
    category: 'Электроника',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
    location: 'Бишкек',
    date: '2025-12-05',
    contactName: 'Мария',
    contactPhone: '+996 555 234 567',
    isVip: true
  },
  {
    id: '3',
    title: 'Офисное помещение 150 м²',
    description: 'Центр города, евроремонт',
    price: 50000,
    category: 'Недвижимость',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
    location: 'Бишкек',
    date: '2025-12-04',
    contactName: 'Дмитрий',
    contactPhone: '+996 555 345 678',
    isVip: false
  },
  {
    id: '4',
    title: 'Паркетная доска дубовая',
    description: 'Премиум качество, экологичный материал',
    price: 3500,
    category: 'Дом и дача',
    image: 'https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=400',
    location: 'Бишкек',
    date: '2025-12-03',
    contactName: 'Сергей',
    contactPhone: '+996 555 456 789',
    isVip: true,
    isUrgent: true
  },
  {
    id: '5',
    title: 'Доставка Яндекс Еда',
    description: 'Курьер на личном авто',
    price: 15000,
    category: 'Работа',
    image: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?w=400',
    location: 'Бишкек',
    date: '2025-12-02',
    contactName: 'Елена',
    contactPhone: '+996 555 567 890',
    isVip: true
  },
  {
    id: '6',
    title: 'Принтер HP LaserJet Pro',
    description: 'Черно-белый, сетевой',
    price: 12000,
    category: 'Электроника',
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400',
    location: 'Бишкек',
    date: '2025-12-01',
    contactName: 'Ольга',
    contactPhone: '+996 555 678 901',
    isVip: true
  }
];

export default function App() {
  const [ads, setAds] = useState<Ad[]>(initialAds);
  const [showForm, setShowForm] = useState(false);
  const [selectedAd, setSelectedAd] = useState<Ad | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleAddAd = (ad: Omit<Ad, 'id' | 'date'>) => {
    const newAd: Ad = {
      ...ad,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0]
    };
    setAds([newAd, ...ads]);
    setShowForm(false);
  };

  if (selectedAd) {
    return <AdDetails ad={selectedAd} onClose={() => setSelectedAd(null)} />;
  }

  if (showForm) {
    return <AdForm onSubmit={handleAddAd} onCancel={() => setShowForm(false)} />;
  }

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
            <div className="flex items-center gap-4">
              <button className="hover:text-cyan-400 transition-colors">РУС</button>
              <button className="hover:text-cyan-400 transition-colors">Вход/регистрация</button>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-8 mb-4">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Store className="w-8 h-8 text-blue-600" />
              <span className="text-blue-600 text-2xl">bazar.kg</span>
            </div>

            {/* Search */}
            <div className="flex-1 flex gap-2">
              <select className="px-4 py-3 border border-gray-300 rounded-lg bg-white text-sm min-w-[200px] focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Во всех категориях</option>
                <option>Электроника</option>
                <option>Недвижимость</option>
                <option>Транспорт</option>
                <option>Работа</option>
              </select>
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Я ищу..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Найти
              </button>
            </div>

            {/* Location */}
            <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 whitespace-nowrap">
              <MapPin className="w-5 h-5" />
              Любой регион
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-cyan-500 text-white px-4 py-2 rounded-lg hover:bg-cyan-600 transition-colors text-sm">
              <Store className="w-4 h-4" />
              Магазины
            </button>
            <button className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors text-sm">
              <Zap className="w-4 h-4" />
              Срочно
            </button>
            <button
              onClick={() => setShowForm(true)}
              className="ml-auto flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              <Plus className="w-4 h-4" />
              Добавить объявление
            </button>
          </div>
        </div>
      </header>

      {/* Categories */}
      <div className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            {categories.map(cat => (
              <CategoryIcon
                key={cat.id}
                icon={cat.icon}
                label={cat.name}
                onClick={() => setSelectedCategory(cat.id)}
              />
            ))}
            <button className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stores Section */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900">Магазины</h2>
            <div className="flex items-center gap-4">
              <a href="#" className="text-orange-500 hover:text-orange-600 text-sm flex items-center gap-1">
                Создать магазин бесплатно
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm flex items-center gap-1">
                Смотреть все
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stores.map(store => (
              <StoreCard key={store.id} store={store} />
            ))}
          </div>
        </section>

        {/* Ads Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900">Объявления в Кыргызстане</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {ads.map(ad => (
              <AdCard
                key={ad.id}
                ad={ad}
                onClick={() => setSelectedAd(ad)}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
