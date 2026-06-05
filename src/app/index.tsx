import { Platform, StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ButtonGrid from '../components/ButtonGrid';
import Display from '../components/Display';
import { useCalculator } from '../hooks/useCalculator';

export default function CalculatorScreen() {
  const { display, expression, handleInput } = useCalculator();

  return (
    <SafeAreaView className="flex-1 bg-black">
      {Platform.OS !== 'web' && <StatusBar barStyle="light-content" />}
      <View className="flex-1">
        <Display value={display} expression={expression} />
        <ButtonGrid onPress={handleInput} />
      </View>
    </SafeAreaView>
  );
}