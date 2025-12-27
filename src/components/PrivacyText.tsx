import { cn } from '@/lib/utils';
import { usePrivacy } from '@/hooks/usePrivacy';

interface PrivacyTextProps {
  children: React.ReactNode;
  className?: string;
}

export const PrivacyText = ({ children, className }: PrivacyTextProps) => {
  const { isPrivacyMode } = usePrivacy();

  return (
    <span className={cn(isPrivacyMode && 'privacy-blur transition-all duration-300', className)}>
      {children}
    </span>
  );
};
