import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "../Login";

export type RootStackParamList = {
  Login: undefined;
  TransferScreen: undefined;
  BalanceScreen: undefined;
  Home: undefined;
  UserSuccess: undefined;
  Scheduling: undefined;
  TransferList: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

type PropsMain = {
  screen: keyof RootStackParamList;
  params?: any;
};

export const MainNavigation = ({ screen, params }: PropsMain) => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={screen}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Login" component={Login} initialParams={params} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
