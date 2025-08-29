import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native'
import { View, Text } from 'react-native'
import 'react-native-reanimated'

import { useColorScheme } from '@/hooks/useColorScheme'

export default function App() {
  const colorScheme = useColorScheme()

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <View
        style={{
          flex: 1,
          backgroundColor: '#7E58A7',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Text
          style={{
            color: 'white',
            fontSize: 36,
            fontFamily: 'SpaceMono-Regular'
          }}
        >
          APPLICATION
        </Text>
      </View>
    </ThemeProvider>
  )
}
