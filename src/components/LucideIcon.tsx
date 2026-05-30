import { 
  Star, 
  Users, 
  Award, 
  Clock, 
  ShieldCheck, 
  Wrench, 
  Zap, 
  Headphones, 
  FileSpreadsheet, 
  Compass, 
  Hammer, 
  CheckCircle, 
  HelpCircle,
  Phone,
  MapPin,
  Mail,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  MessageCircle,
  ExternalLink,
  Facebook
} from 'lucide-react';

const iconMap = {
  Star,
  Users,
  Award,
  Clock,
  ShieldCheck,
  Wrench,
  Zap,
  Headphones,
  FileSpreadsheet,
  Compass,
  Hammer,
  CheckCircle,
  HelpCircle,
  Phone,
  MapPin,
  Mail,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  MessageCircle,
  ExternalLink,
  Facebook
};

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className, size = 24 }: LucideIconProps) {
  // If DraftingComp was requested, fall back to Compass
  const finalName = name === 'DraftingComp' ? 'Compass' : name;
  const IconComponent = (iconMap as any)[finalName] || HelpCircle;
  return <IconComponent className={className} size={size} />;
}
