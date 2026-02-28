/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, Alert } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import CustomButton from './Component/CustomButton';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

    const handlePress = () => {
    Alert.alert('확인', '컴포넌트가 정상적으로 동작합니다!');
  };

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
       <CustomButton
        title="트러블슈팅 시작하기"
        onPress={handlePress}
      />
       <CustomButton
        title="삭제하기"
        onPress={handlePress}
        style={{ backgroundColor: '#FF3B30' }}
      />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default App;
