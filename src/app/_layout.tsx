import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function RootLayout() {
  return (
    <Stack 
      screenOptions={{
        headerShown:false,
        
      }}>

      <Stack.Screen name="tabs" options={{ headerShown: false }}/>
    </Stack>
    // <Stack  screenOptions={{
    //   headerStyle:{
    //     backgroundColor: "red"
    //   },
    //   headerTintColor:"white",
    //   headerTitleAlign:"center",
    //   headerTitleStyle:{
    //     fontWeight: "100"
    //   }

    // }}>
    //   <Stack.Screen name="index" options={{title:"Home"}}/>
    //   <Stack.Screen name="about" options={{title:"About"}}/>
    //   <Stack.Screen name="details" options={{title:"Details"}}/>
    // </Stack>
    // <Stack screenOptions={{ headerShown: false }}>
    //   <Stack.Screen name="(tab)" />
    //   {/* <Stack.Screen name="index" /> */}
    // </Stack>
  );
}

const styles = StyleSheet.create({
  header:{flex:1, justifyContent: "center", alignItems:"center"}
})










// // import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
// // import * as SplashScreen from 'expo-splash-screen';
// // import { useColorScheme } from 'react-native';

// // import { AnimatedSplashOverlay } from '@/components/animated-icon';
// // import AppTabs from '@/components/app-tabs';

// // SplashScreen.preventAutoHideAsync();

// // export default function TabLayout() {
// //   const colorScheme = useColorScheme();
// //   return (
// //     <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
// //       <AnimatedSplashOverlay />
// //       <AppTabs />
// //     </ThemeProvider>
// //   );
// // }
