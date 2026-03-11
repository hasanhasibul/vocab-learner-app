import { Redirect } from 'expo-router';

export default function Index() {
  // On cold app start (e.g., tapping the icon), redirect `/`
  // to the tabs home screen.
  return <Redirect href="/(tabs)" />;
}
