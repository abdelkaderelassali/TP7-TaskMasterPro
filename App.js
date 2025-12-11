// File: App.js
// Implements Module 2 (Auth) [cite: 17] and Module 3 (Navigation) [cite: 25]

import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';

// Import the components we just created
import TaskCard from './components/TaskCard';
import UserProfile from './components/UserProfile';

// Data for the tasks
const TASKS = [
  { id: '1', title: 'Faire le TP React Native', desc: 'Terminer la navigation et les composants.' },
  { id: '2', title: 'Réviser pour l\'examen', desc: 'Revoir les hooks et le cycle de vie.' },
  { id: '3', title: 'Acheter du café', desc: 'Indispensable pour coder.' },
];

// --- SCREENS ---

// 1. Login Screen (Auth Zone) [cite: 19]
function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  
  const handleLogin = () => {
    // Logic: Navigate to MainApp and pass a userId/role object [cite: 22]
    navigation.replace('MainApp', { 
      screen: 'Profile', 
      params: { userId: 101, role: 'Admin', username: 'Etudiant' } 
    });
  };

  return (
    <View style={styles.center}>
      <Text style={styles.header}>TaskMaster Pro</Text>
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} />
      <TextInput 
  placeholder="Mot de passe" 
  secureTextEntry={true} 
  style={styles.input} 
/>
      <Button title="Connexion" onPress={handleLogin} />
    </View>
  );
}

// 2. Tasks List Screen (Stack inside Tab) [cite: 33]
function TasksScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={TASKS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TaskCard 
            title={item.title} 
            description={item.desc}
            // Logic: Pass taskId to details screen [cite: 37]
            onPress={() => navigation.navigate('TaskDetails', { taskId: item.id, task: item })}
          />
        )}
      />
    </View>
  );
}

// 3. Task Details Screen (Stack inside Tab) [cite: 34]
function TaskDetailsScreen({ route }) {
  // Logic: Retrieve taskId from route params [cite: 41]
  const { taskId, task } = route.params;

  return (
    <View style={styles.center}>
      <Text style={styles.header}>Détails de la tâche</Text>
      <Text style={styles.label}>ID Tâche: {taskId}</Text>
      <Text style={styles.title}>{task.title}</Text>
      <Text style={styles.desc}>{task.desc}</Text>
    </View>
  );
}

// 4. Profile Screen (Tab) [cite: 30]
function ProfileScreen({ route }) {
  // Logic: Retrieve userId from Login params [cite: 36]
  const { userId, role, username } = route.params || { userId: 0, role: 'Guest', username: 'Guest' };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mon Profil</Text>
      <UserProfile username={username} role={role} />
      <Text>User ID: {userId}</Text>
    </View>
  );
}

// --- NAVIGATORS ---

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack for Tasks (List -> Details) [cite: 32]
function TasksStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="TasksList" component={TasksScreen} options={{ title: 'Mes Tâches' }} />
      <Stack.Screen name="TaskDetails" component={TaskDetailsScreen} options={{ title: 'Détails' }} />
    </Stack.Navigator>
  );
}

// Main Tab Navigator (Private Zone) [cite: 27]
function MainAppNavigator({ route }) {
  // Pass params from Login down to screens
  const userParams = route.params || {};

  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Tasks" component={TasksStackNavigator} />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen} 
        initialParams={userParams} // Passing data to Profile [cite: 42]
      />
    </Tab.Navigator>
  );
}

// Root Navigator (Switch between Auth and App) [cite: 8]
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="MainApp" component={MainAppNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5', paddingTop: 50 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: { width: '100%', height: 50, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 15, backgroundColor: 'white' },
  label: { fontSize: 14, color: '#888', marginBottom: 5 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  desc: { fontSize: 16, textAlign: 'center', color: '#555' }
});