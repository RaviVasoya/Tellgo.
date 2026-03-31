import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Tabs } from 'expo-router';
import { TellgoColors } from '../../constants/tellgo-theme';
export default function TabsLayout() {
    return (<Tabs screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: TellgoColors.purple,
            tabBarInactiveTintColor: TellgoColors.textMuted,
            tabBarStyle: {
                height: 76,
                paddingTop: 8,
                paddingBottom: 12,
                borderTopColor: TellgoColors.border,
                backgroundColor: '#FFFFFF',
            },
            tabBarLabelStyle: {
                fontSize: 11,
                fontWeight: '600',
            },
        }}>
      <Tabs.Screen name="home" options={{
            title: 'Home',
            tabBarIcon: ({ color }) => (<MaterialCommunityIcons color={color} name="home-outline" size={22}/>),
        }}/>
      <Tabs.Screen name="data-plans" options={{
            title: 'Data Plans',
            tabBarIcon: ({ color }) => (<MaterialCommunityIcons color={color} name="sim-outline" size={22}/>),
        }}/>
      <Tabs.Screen name="account" options={{
            title: 'My Account',
            tabBarIcon: ({ color }) => (<MaterialCommunityIcons color={color} name="account-outline" size={22}/>),
        }}/>
    </Tabs>);
}
