import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useNotificationsCtx } from '@/store/contexts/notifications.context';
import { NotifiactionsTypes } from '@/types/notifications';
import {
  CircleCheck,
  Info,
  LucideIcon,
  TriangleExclamationPoint,
} from 'lucide-react-native';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { runOnJS } from 'react-native-worklets';

const SPRING_CONFIG = {
  stiffness: 300,
  damping: 45,
  reduceMotion: ReduceMotion.System,
};

const NOTIFICATION_ICONS: Record<NotifiactionsTypes, LucideIcon> = {
  error: Info,
  warning: TriangleExclamationPoint,
  success: CircleCheck,
};

const NOTIFICATION_VARIANTS: Record<
  NotifiactionsTypes,
  'destructive' | 'default'
> = {
  error: 'destructive',
  warning: 'default',
  success: 'default',
};

export default function NotificationsProvider() {
  const notif = useNotificationsCtx();
  const opacity = useSharedValue(0);
  const translateX = useSharedValue(-300);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      {
        translateX: translateX.value,
      },
    ],
  }));

  useEffect(() => {
    if (!notif.notification) return;

    const playAnimation = () => {
      // eslint-disable-next-line react-hooks/immutability
      opacity.value = withSpring(1);
      // eslint-disable-next-line react-hooks/immutability
      translateX.value = withSpring(0, SPRING_CONFIG);
    };

    const timer = setTimeout(() => {
      opacity.value = withSpring(0);

      translateX.value = withSpring(-50, SPRING_CONFIG, finished => {
        if (finished) {
          opacity.value = 0;

          translateX.value = -300;
          runOnJS(notif.onClear)();
        }
      });
    }, notif.notification.duration);
    playAnimation();

    return () => clearTimeout(timer);
  }, [notif.notification, opacity, translateX, notif.onClear]);

  return (
    <View className="absolute top-0 left-0 z-10 pt-12 px-4">
      {notif.notification && (
        <Animated.View style={animatedStyle}>
          <Alert
            icon={NOTIFICATION_ICONS[notif.notification.type]}
            variant={NOTIFICATION_VARIANTS[notif.notification.type]}>
            <AlertTitle>{notif.notification.notif.title}</AlertTitle>
            <AlertDescription>
              {notif.notification.notif.description}
            </AlertDescription>
          </Alert>
        </Animated.View>
      )}
    </View>
  );
}
