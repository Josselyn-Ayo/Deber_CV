// app/_layout,tsx
import { Stack } from "expo-router";
import { EPN_COLORS } from "../constants/epn-theme";
import { CVProvider } from "../context/CVContext";

export default function RootLayout() {
  return (
    <CVProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: EPN_COLORS.primary,
          },
          headerTintColor: EPN_COLORS.card,
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "Crear CV",
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="personal-info"
          options={{
            title: "Información Personal",
          }}
        />
        <Stack.Screen
          name="experience"
          options={{ 
            title: "Experiencia Laboral", 
            }}
        />
        <Stack.Screen
          name="education"
          options={{
            title: "Educación",
          }}
        />
        <Stack.Screen
          name="skills"
          options={{
            title: "Habilidades",
          }}
        />
        <Stack.Screen
          name="preview"
          options={{
            title: "Vista previa",
          }}
        />
      </Stack>
      
    </CVProvider>
  );
}