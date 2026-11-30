import React, {useState} from 'react';
import {MD3LightTheme, PaperProvider} from 'react-native-paper';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import AuthScreen from './src/AuthScreen';

const theme = {
  ...MD3LightTheme,
  colors: {...MD3LightTheme.colors, primary: '#173A62'},
};

export default function App() {
  const [register, setRegister] = useState(false);

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <AuthScreen
          key={register ? 'register' : 'login'}
          register={register}
          onSwitch={() => setRegister(value => !value)}
        />
      </PaperProvider>
    </SafeAreaProvider>
  );
}
