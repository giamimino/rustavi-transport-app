import { clsx } from 'clsx';
import React, { PropsWithChildren } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const Screen = ({
  children,
  className,
}: PropsWithChildren & { className?: string }) => {
  return (
    <SafeAreaView className={clsx('flex-1 bg-background', className)}>
      {children}
    </SafeAreaView>
  );
};

export default Screen;
