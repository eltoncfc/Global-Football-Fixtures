import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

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
  return null;
};
