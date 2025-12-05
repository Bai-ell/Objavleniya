import { 
  Store, Shirt, Wrench, Monitor, Home, Baby, 
  Bike, Briefcase, Building, Car, BarChart2, 
  Dog, Cross as CrossIcon, Heart 
} from 'lucide-react';

interface CategoryIconProps {
  icon: string;
  label: string;
  onClick: () => void;
}

export function CategoryIcon({ icon, label, onClick }: CategoryIconProps) {
  const getIcon = () => {
    const iconMap: { [key: string]: any } = {
      store: Store,
      shirt: Shirt,
      wrench: Wrench,
      monitor: Monitor,
      home: Home,
      baby: Baby,
      bike: Bike,
      briefcase: Briefcase,
      building: Building,
      car: Car,
      chart: BarChart2,
      paw: Dog,
      medical: CrossIcon,
      heart: Heart
    };
    
    const IconComponent = iconMap[icon] || Store;
    return <IconComponent className="w-8 h-8" />;
  };

  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-2 min-w-[80px] group"
    >
      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center text-blue-600 group-hover:from-blue-200 group-hover:to-cyan-200 transition-all">
        {getIcon()}
      </div>
      <span className="text-xs text-gray-700 text-center leading-tight">{label}</span>
    </button>
  );
}