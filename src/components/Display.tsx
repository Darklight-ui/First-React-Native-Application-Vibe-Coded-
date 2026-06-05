import { Text, View } from 'react-native';

interface DisplayProps {
  value: string;
  expression: string;
}

export default function Display({ value, expression }: DisplayProps) {
  const fontSize =
    value.length > 9
      ? 'text-5xl'
      : value.length > 6
      ? 'text-6xl'
      : 'text-7xl';

  return (
    <View className="flex-1 justify-end px-6 pb-4">
      {/* Expression row */}
      <Text
        className="text-right text-gray-400 text-lg mb-1"
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {expression}
      </Text>

      {/* Main display */}
      <Text
        className={`text-right text-white font-light ${fontSize}`}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {value}
      </Text>
    </View>
  );
}