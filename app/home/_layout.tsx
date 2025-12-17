import { Stack } from "expo-router";

export default function HomeLayout() {
  return (
    <Stack >
      <Stack.Screen name="availability" options={{ title: "Set MyAvailability" }} />
      <Stack.Screen name="earnings" options={{ title: "My earnings & Metrics" }} />
      <Stack.Screen name="payout" options={{ title:"Payout History"}} />
    </Stack>
  );
}
