import React, {useState} from 'react';
import {MD3LightTheme, PaperProvider} from 'react-native-paper';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import AuthScreen from './src/AuthScreen';
import HomeScreen from './src/HomeScreen';

const theme = {
  ...MD3LightTheme,
  colors: {...MD3LightTheme.colors, primary: '#173A62'},
};

export default function App() {
  const [register, setRegister] = useState(false);
  const [user, setUser] = useState(null);

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        {user ? <HomeScreen user={user} onLogout={() => { setUser(null); setRegister(false); }} /> : <AuthScreen
          key={register ? 'register' : 'login'}
          register={register}
          onSwitch={() => setRegister(value => !value)}
          onSuccess={setUser}
        />}
      </PaperProvider>
    </SafeAreaProvider>
  );
}

