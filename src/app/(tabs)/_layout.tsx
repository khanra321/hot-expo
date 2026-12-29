import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";


const tabsLayout = () => {
    return (
        <Tabs
            screenOptions={{
                // headerShown: false,
                tabBarActiveTintColor: "blue",
                tabBarInactiveTintColor: "gray",
                tabBarStyle:{
                    backgroundColor:"black",
                    borderTopWidth: 0,
                    height: 50,

                },
                tabBarLabelStyle:{
                    fontSize: 20,
                    marginTop: 0,

                }


            }}
        >
            <Tabs.Screen
                name="index"
                options={{
            
                    title: "Profile",
                    tabBarIcon: ({size, color}) => (
                        <MaterialIcons name="person" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="details"
                options={{ 
                    title: "Details",
                    tabBarIcon:({size, color}) => (
                        <MaterialIcons name="details" size={size} color={color}/>
                    )
                }}
            />
            <Tabs.Screen
                name="about"
                options={{ 
                    title: "About",
                    tabBarIcon:({size,color}) =>(
                        <MaterialIcons name='info' size={size} color={color}/>
                    )

                    
                }} 
            />
        </Tabs>
    )
}

export default tabsLayout

const styles = StyleSheet.create({
    tab:{color:"blue"}
})