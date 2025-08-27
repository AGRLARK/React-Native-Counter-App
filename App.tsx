import { SafeAreaProvider } from 'react-native-safe-area-context';
import CounterApp from './components/counterApp';

function App() {
  return (
    <SafeAreaProvider>
      <CounterApp />
    </SafeAreaProvider>
  );
}

export default App;
