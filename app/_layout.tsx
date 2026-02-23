import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Home',
          headerShown: true 
        }} 
      />
      <Stack.Screen 
        name="quiz" 
        options={{ 
          title: 'Quiz',
          headerShown: true 
        }} 
      />
      <Stack.Screen 
        name="results" 
        options={{ 
          title: 'Results',
          headerShown: true 
        }} 
      />
    </Stack>
  );
}