import React from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
function Tab() {
  return (
    <Tabs>
      <Tabs.Screen
        name="Dashboard"
        options={{
          headerShown: false,
          title: "Dashboard",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Visits"
        options={{
          headerShown: false,
          title: "Visits",
          tabBarIcon: ({ color }) => (
            <Ionicons name="location-outline" size={26} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

export default Tab;
