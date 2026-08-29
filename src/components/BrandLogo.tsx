import React from 'react';
import { Leaf, UtensilsCrossed } from 'lucide-react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'light' | 'dark' | 'white';
  showSubtitle?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  variant = 'dark',
  showSubtitle = true,
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  };

  const titleSizes = {
    sm: 'text-base font-bold',
    md: 'text-xl font-extrabold',
    lg: 'text-2xl font-extrabold tracking-tight',
    xl: 'text-3xl font-black tracking-tight',
  };

  const textColor = variant === 'white' ? 'text-white' : 'text-stone-900';
  const subColor = variant === 'white' ? 'text-emerald-200' : 'text-emerald-700';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${iconSizes[size]} relative flex items-center justify-center rounded-xl bg-emerald-600 shadow-sm text-white shrink-0`}
      >
        <div className="relative flex items-center justify-center">
          <Leaf className="w-5/8 h-5/8 drop-shadow-xs fill-white/20" />
          <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-stone-900 text-[8px] text-emerald-400 font-black border border-emerald-500">
            ★
          </span>
        </div>
      </div>
      <div className="flex flex-col">
        <span className={`${titleSizes[size]} ${textColor} leading-none tracking-tight font-black`}>
          THE HEALTHY CLUB
        </span>
        {showSubtitle && (
          <span className={`text-[10px] font-bold tracking-wider uppercase ${subColor} mt-1`}>
            Viandas Saludables • Repartidores
          </span>
        )}
      </div>
    </div>
  );
};
