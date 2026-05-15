import React from 'react';
import { 
  BarChart3, 
  Users, 
  TestTube2, 
  Calendar, 
  Settings, 
  Menu, 
  X, 
  LogOut, 
  Microscope,
  Stethoscope,
  ClipboardList,
  CreditCard,
  UserCheck,
  LayoutDashboard,
  MessageSquare,
  Activity
} from 'lucide-react';
import { useAuth } from '../AuthContext';
import { UserRole } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const MENU_ITEMS = [
  { 
    id: 'dashboard', 
    label: 'Dashboard', 
    icon: BarChart3, 
    roles: [UserRole.SUPER_ADMIN, UserRole.LAB_SCIENTIST, UserRole.DOCTOR, UserRole.NURSE, UserRole.RECEPTIONIST] 
  },
  { 
    id: 'portal', 
    label: 'Health Portal', 
    icon: LayoutDashboard, 
    roles: [UserRole.PATIENT] 
  },
  { 
    id: 'appointments', 
    label: 'Appointments', 
    icon: Calendar, 
    roles: [UserRole.SUPER_ADMIN, UserRole.RECEPTIONIST, UserRole.NURSE, UserRole.DOCTOR, UserRole.PATIENT] 
  },
  { 
    id: 'patients', 
    label: 'Patient CRM', 
    icon: Users, 
    roles: [UserRole.SUPER_ADMIN, UserRole.RECEPTIONIST, UserRole.NURSE, UserRole.DOCTOR] 
  },
  { 
    id: 'lab', 
    label: 'Laboratory', 
    icon: Microscope, 
    roles: [UserRole.SUPER_ADMIN, UserRole.LAB_SCIENTIST, UserRole.NURSE, UserRole.DOCTOR] 
  },
  { 
    id: 'billing', 
    label: 'Finance', 
    icon: CreditCard, 
    roles: [UserRole.SUPER_ADMIN, UserRole.FINANCE_OFFICER, UserRole.PATIENT] 
  },
  { 
    id: 'messages', 
    label: 'Messaging', 
    icon: MessageSquare, 
    roles: [UserRole.PATIENT, UserRole.DOCTOR, UserRole.LAB_SCIENTIST] 
  },
  { 
    id: 'hr', 
    label: 'Human Resources', 
    icon: UserCheck, 
    roles: [UserRole.SUPER_ADMIN, UserRole.HR_OFFICER] 
  },
  { 
    id: 'inventory', 
    label: 'Inventory', 
    icon: ClipboardList, 
    roles: [UserRole.SUPER_ADMIN, UserRole.LAB_SCIENTIST] 
  },
  { 
    id: 'settings', 
    label: 'Settings', 
    icon: Settings, 
    roles: [UserRole.SUPER_ADMIN] 
  },
];

export function Sidebar({ 
  activeTab, 
  setActiveTab,
  isMobileOpen,
  setIsMobileOpen
}: { 
  activeTab: string, 
  setActiveTab: (id: string) => void,
  isMobileOpen?: boolean,
  setIsMobileOpen?: (open: boolean) => void
}) {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = React.useState(true);

  if (!user) return null;

  const filteredItems = MENU_ITEMS.filter(item => item.roles.includes(user.role));

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen?.(false)}
            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
          />
        )}
      </AnimatePresence>

      <div 
        className={`fixed inset-y-0 left-0 lg:static h-screen bg-brand text-white transition-all duration-300 flex flex-col z-[60] shadow-2xl lg:shadow-none ${
          isMobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'
        } ${isOpen ? 'lg:w-64' : 'lg:w-20'}`}
      >
        <div className="p-6 flex items-center justify-between">
          <div className={`flex items-center gap-3 overflow-hidden ${!isOpen && 'lg:justify-center lg:w-full'}`}>
            <TestTube2 className="w-8 h-8 text-accent shrink-0" />
            {(isOpen || isMobileOpen) && <span className="font-serif font-bold text-xl tracking-tight whitespace-nowrap">MLMS <span className="text-accent underline decoration-2 underline-offset-4">Lab</span></span>}
          </div>
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="p-1 hover:bg-brand-light rounded-md hidden lg:block"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <button 
            onClick={() => setIsMobileOpen?.(false)} 
            className="p-1 hover:bg-brand-light rounded-md lg:hidden"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1 mt-4 overflow-y-auto custom-scrollbar">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all group relative ${
                  isActive 
                    ? 'bg-accent text-white shadow-lg shadow-accent/20' 
                    : 'text-slate-400 hover:bg-brand-light hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                {(isOpen || isMobileOpen) && <span className="font-medium text-sm">{item.label}</span>}
                {isActive && (isOpen || isMobileOpen) && (
                  <motion.div layoutId="active-nav" className="absolute left-0 w-1 h-6 bg-white rounded-r-full" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-brand-light">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {(isOpen || isMobileOpen) && <span className="font-medium text-sm">Sign Out</span>}
          </button>
        </div>
      </div>
    </>
  );
}
