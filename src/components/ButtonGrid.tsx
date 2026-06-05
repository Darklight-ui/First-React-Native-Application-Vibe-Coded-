import { View } from 'react-native';
import { BUTTONS } from '../constants/buttons';
import Button from './Button';

interface ButtonGridProps {
  onPress: (value: string) => void;
}

export default function ButtonGrid({ onPress }: ButtonGridProps) {
  return (
    <View className="px-3 pb-8 gap-y-3">
      {BUTTONS.map((row, rowIndex) => (
        <View key={rowIndex} className="flex-row gap-x-3" style={{ height: 80 }}>
          {row.map((btn) => (
            <Button key={btn.value + btn.label} config={btn} onPress={onPress} />
          ))}
        </View>
      ))}
    </View>
  );
}