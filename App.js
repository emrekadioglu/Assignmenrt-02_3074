import React, { useEffect, useRef, useState } from 'react';
import {
  BackHandler, DrawerLayoutAndroid, Keyboard, Pressable, ScrollView,
  StatusBar, StyleSheet, Text, TextInput, View
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import student from './student.json';
const { calculate, money } = require('./pay');

const labels = ['Hours worked', 'Hourly rate ($)', 'Tax rate (%)'];
const rows = [['Pay', 'pay'], ['Overtime pay', 'overtime'], ['Total pay', 'total'], ['Tax', 'tax']];

function Action({ title, onPress, light = false }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress}
      style={({ pressed }) => [s.button, light && s.light, pressed && { opacity: 0.65 }]}>
      <Text style={[s.buttonText, light && s.label]}>{title}</Text>
    </Pressable>
  );
}

function Main({ inputs, setInputs, output, setOutput }) {
  function change(index, value) {
    setInputs(inputs.map((old, i) => i === index ? value : old));
    setOutput(null);
  }
  function submit() {
    Keyboard.dismiss();
    setOutput(calculate(...inputs));
  }
  const result = output?.result;
  return (
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.body}>
      <Text style={s.heading}>Pay calculator</Text>
      <View style={s.card}>
        {labels.map((label, i) => (
          <View key={label}>
            <Text style={s.label}>{label}</Text>
            <TextInput accessibilityLabel={label} value={inputs[i]}
              onChangeText={value => change(i, value)} keyboardType="decimal-pad"
              placeholder={['45', '20.00', '20'][i]} placeholderTextColor="#748497"
              style={s.input} />
            {!!output?.errors[i] && <Text accessibilityLiveRegion="polite"
              style={s.error}>{output.errors[i]}</Text>}
          </View>
        ))}
        <Action title="Calculate pay" onPress={submit} />
      </View>
      <View style={s.summary} accessibilityLiveRegion="polite">
        {rows.map(([label, key]) => (
          <View key={key} style={s.row}>
            <Text style={[s.value, key === 'total' && s.total]}>{label}</Text>
            <Text style={[s.value, key === 'total' && s.total]}>{result ? money(result[key]) : '—'}</Text>
          </View>
        ))}
        <Text style={s.note}>Tax applies to regular pay only.</Text>
      </View>
    </ScrollView>
  );
}

function About({ goBack }) {
  return (
    <ScrollView contentContainerStyle={s.body}>
      <Text style={s.heading}>About</Text>
      <View style={s.card}>
        <Text style={s.label}>COMP3074  /  Assignment 2</Text>
        <Text style={s.heading}>{student.name}</Text>
        <Text style={s.label}>Student ID  {student.id}</Text>
        <Action title="Back to Main" onPress={goBack} />
      </View>
    </ScrollView>
  );
}

export default function App() {
  const drawer = useRef(null);
  const open = useRef(false);
  const [screen, setScreen] = useState('Main');
  // Keep the calculation when the user visits About.
  const [inputs, setInputs] = useState(['', '', '']);
  const [output, setOutput] = useState(null);

  function navigate(next) {
    drawer.current?.closeDrawer();
    setScreen(next);
  }
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (open.current) drawer.current?.closeDrawer();
      else if (screen === 'About') setScreen('Main');
      else return false;
      return true;
    });
    return () => subscription.remove();
  }, [screen]);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={s.page}>
        <DrawerLayoutAndroid ref={drawer} drawerWidth={265} keyboardDismissMode="on-drag"
          onDrawerOpen={() => { open.current = true; }}
          onDrawerClose={() => { open.current = false; }}
          renderNavigationView={() => (
            <View style={s.body}>
              <Text style={s.heading}>Pay calculator</Text>
              {['Main', 'About'].map(name => (
                <Action key={name} title={name} light={screen !== name}
                  onPress={() => navigate(name)} />
              ))}
            </View>
          )}>
          <View style={s.bar}>
            <Action light title="☰  Menu" onPress={() => {
              Keyboard.dismiss();
              drawer.current?.openDrawer();
            }} />
            <Text style={s.label}>{screen}</Text>
          </View>
          {screen === 'Main'
            ? <Main {...{ inputs, setInputs, output, setOutput }} />
            : <About goBack={() => navigate('Main')} />}
        </DrawerLayoutAndroid>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f1f6fa' },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 18, paddingTop: 6 },
  body: { padding: 18, gap: 14, width: '100%', maxWidth: 600, alignSelf: 'center' },
  heading: { fontSize: 27, fontWeight: '800', color: '#112e46' },
  card: { backgroundColor: 'white', padding: 16, borderRadius: 18, gap: 12 },
  label: { color: '#183953', fontWeight: '600', fontSize: 16 },
  input: { marginTop: 5, borderWidth: 1, borderColor: '#9aafbe', borderRadius: 9,
    paddingHorizontal: 12, minHeight: 48, fontSize: 18, color: '#112e46' },
  error: { color: '#ab2139', marginTop: 4 },
  button: { backgroundColor: '#006d60', padding: 14, borderRadius: 10, alignItems: 'center' },
  light: { backgroundColor: '#dce9ef' },
  buttonText: { color: 'white', fontSize: 17, fontWeight: '700' },
  summary: { backgroundColor: '#112e46', padding: 18, gap: 10, borderRadius: 18 },
  row: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: 5 },
  value: { color: 'white', fontSize: 17, fontVariant: ['tabular-nums'] },
  total: { color: '#7aefcd', fontSize: 20, fontWeight: '700' },
  note: { color: '#c4d7e6', fontSize: 14 }
});
