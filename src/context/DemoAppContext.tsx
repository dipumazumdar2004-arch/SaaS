import React, { createContext, useContext, useState, useEffect } from 'react';
import { PricingTier } from '../data/siteContent';

export type BillingCycle = 'monthly' | 'annual';

export interface DemoUser {
  name: string;
  email: string;
  company: string;
  planId: PricingTier['id'];
  signedInAt: string;
}

interface DemoAppContextValue {
  billingCycle: BillingCycle;
  setBillingCycle: (cycle: BillingCycle) => void;
  selectedPlan: PricingTier['id'];
  setSelectedPlan: (plan: PricingTier['id']) => void;
  demoUser: DemoUser | null;
  signInDemo: (user: Omit<DemoUser, 'signedInAt'>) => void;
  signOutDemo: () => void;
}

const DemoAppContext = createContext<DemoAppContextValue | undefined>(undefined);

const STORAGE_KEY_USER = 'kestrel_demo_user';
const STORAGE_KEY_PLAN = 'kestrel_selected_plan';

export function DemoAppProvider({ children }: { children: React.ReactNode }) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');
  const [selectedPlan, setSelectedPlan] = useState<PricingTier['id']>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY_PLAN);
      if (saved === 'starter' || saved === 'growth' || saved === 'enterprise') {
        return saved;
      }
    } catch {
      // Ignore storage restrictions
    }
    return 'growth';
  });

  const [demoUser, setDemoUser] = useState<DemoUser | null>(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY_USER);
      return raw ? (JSON.parse(raw) as DemoUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY_PLAN, selectedPlan);
    } catch {
      // Ignore storage restrictions
    }
  }, [selectedPlan]);

  const signInDemo = (user: Omit<DemoUser, 'signedInAt'>) => {
    const record: DemoUser = {
      ...user,
      signedInAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setDemoUser(record);
    try {
      sessionStorage.setItem(STORAGE_KEY_USER, JSON.stringify(record));
    } catch {
      // Ignore storage restrictions
    }
  };

  const signOutDemo = () => {
    setDemoUser(null);
    try {
      sessionStorage.removeItem(STORAGE_KEY_USER);
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <DemoAppContext.Provider
      value={{
        billingCycle,
        setBillingCycle,
        selectedPlan,
        setSelectedPlan,
        demoUser,
        signInDemo,
        signOutDemo,
      }}
    >
      {children}
    </DemoAppContext.Provider>
  );
}

export function useDemoApp() {
  const ctx = useContext(DemoAppContext);
  if (!ctx) {
    throw new Error('useDemoApp must be used within DemoAppProvider');
  }
  return ctx;
}
