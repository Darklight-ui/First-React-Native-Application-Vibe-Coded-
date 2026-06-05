import { Pressable, Text } from 'react-native';
import { ButtonConfig } from '../constants/buttons';

interface ButtonProps {
  config: ButtonConfig;
  onPress: (value: string) => void;
}

export default function Button({ config, onPress }: ButtonProps) {
  const { label, value, type, wide } = config;

  const baseClasses =
    'items-center justify-center rounded-full active:opacity-70';

  const typeClasses = {
    number: 'bg-zinc-700',
    action: 'bg-zinc-500',
    operator: 'bg-orange-500',
    equals: 'bg-orange-500',
  }[type];

  const textColor = type === 'action' ? 'text-black' : 'text-white';

  return (
    <Pressable
      onPress={() => onPress(value)}
      className={`
        ${baseClasses}
        ${typeClasses}
        ${wide ? 'flex-[2] mr-2' : 'flex-1'}
      `}
      style={({ pressed }) => ({ opacity: pressed ? 0.65 : 1 })}
    >
      <Text className={`text-3xl font-normal ${textColor}`}>{label}</Text>
    </Pressable>
  );
}