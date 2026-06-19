import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type ToastType = 'success' | 'error' | 'info' | 'warning';

type ToastMsg = {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  action?: { label: string; onPress: () => void };
};

type ToastCtx = {
  show: (opts: Omit<ToastMsg, 'id'>) => void;
  success: (title: string, message?: string) => void;
  error:   (title: string, message?: string) => void;
  info:    (title: string, message?: string) => void;
  warning: (title: string, message?: string) => void;
};

const ToastContext = createContext<ToastCtx | null>(null);

const CONFIG: Record<ToastType, { color: string; icon: string; bg: string }> = {
  success: { color: Colors.success, icon: 'checkmark-circle', bg: '#F0FFF4' },
  error:   { color: Colors.danger,  icon: 'close-circle',     bg: '#FFF0F0' },
  info:    { color: Colors.primary, icon: 'information-circle', bg: Colors.primaryLight },
  warning: { color: '#FF9500',      icon: 'warning',           bg: '#FFF8EC' },
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMsg[]>([]);

  const show = useCallback((opts: Omit<ToastMsg, 'id'>) => {
    const id = Date.now().toString();
    setToasts(p => [...p, { ...opts, id }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
  }, []);

  const success = (title: string, message?: string) => show({ type: 'success', title, message });
  const error   = (title: string, message?: string) => show({ type: 'error',   title, message });
  const info    = (title: string, message?: string) => show({ type: 'info',    title, message });
  const warning = (title: string, message?: string) => show({ type: 'warning', title, message });

  return (
    <ToastContext.Provider value={{ show, success, error, info, warning }}>
      {children}
      <View style={styles.container} pointerEvents="box-none">
        {toasts.map((t) => <ToastItem key={t.id} toast={t} onDismiss={() =>
          setToasts(p => p.filter(x => x.id !== t.id))} />)}
      </View>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onDismiss }: { toast: ToastMsg; onDismiss: () => void }) {
  const cfg  = CONFIG[toast.type];
  const anim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.spring(anim, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }).start();
  }, []);

  return (
    <Animated.View style={[
      styles.toast,
      { backgroundColor: cfg.bg, borderLeftColor: cfg.color },
      { opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0,1], outputRange: [-20,0] }) }] },
    ]}>
      <Icon family="ion" name={cfg.icon as any} size={22} color={cfg.color} />
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, { color: cfg.color }]}>{toast.title}</Text>
        {toast.message && <Text style={styles.msg}>{toast.message}</Text>}
        {toast.action && (
          <TouchableOpacity onPress={toast.action.onPress}>
            <Text style={[styles.action, { color: cfg.color }]}>{toast.action.label}</Text>
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity onPress={onDismiss}>
        <Icon family="ion" name="close" size={18} color={cfg.color} />
      </TouchableOpacity>
    </Animated.View>
  );
}

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast doit être dans ToastProvider');
  return ctx;
};

const styles = StyleSheet.create({
  container: { position: 'absolute', top: 56, left: 16, right: 16, zIndex: 9999, gap: 10 },
  toast:     { flexDirection: 'row', alignItems: 'flex-start', gap: 12, backgroundColor: '#fff', borderRadius: 16, padding: 14, borderLeftWidth: 4, shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 14, elevation: 8 },
  title:     { fontFamily: Fonts.bold, fontSize: 14 },
  msg:       { fontFamily: Fonts.regular, fontSize: 13, color: Colors.charcoal, marginTop: 2 },
  action:    { fontFamily: Fonts.bold, fontSize: 13, marginTop: 6, textDecorationLine: 'underline' },
});