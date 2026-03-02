import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';

const WORK_TIME = 25 * 60; // 25 минут в секундах
const BREAK_TIME = 5 * 60; // 5 минут в секундах

export default function App() {
  const [timeLeft, setTimeLeft] = useState(WORK_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [isWorkMode, setIsWorkMode] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            // Время вышло, переключаем режим
            clearInterval(intervalRef.current);
            setIsRunning(false);
            const nextMode = !isWorkMode;
            setIsWorkMode(nextMode);
            setTimeLeft(nextMode ? WORK_TIME : BREAK_TIME);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, isWorkMode]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetTimer = () => {
    setIsRunning(false);
    setIsWorkMode(true);
    setTimeLeft(WORK_TIME);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.modeText}>{isWorkMode ? '🔥 Работа' : '☕ Отдых'}</Text>
      <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
      <View style={styles.buttonRow}>
        <TouchableOpacity style={[styles.button, styles.startButton]} onPress={() => setIsRunning(!isRunning)}>
          <Text style={styles.buttonText}>{isRunning ? 'Пауза' : 'Старт'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={resetTimer}>
          <Text style={styles.buttonText}>Сброс</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f0f0' },
  modeText: { fontSize: 28, marginBottom: 20 },
  timerText: { fontSize: 64, fontWeight: 'bold', marginBottom: 40 },
  buttonRow: { flexDirection: 'row', gap: 20 },
  button: { paddingVertical: 15, paddingHorizontal: 40, borderRadius: 10 },
  startButton: { backgroundColor: '#4CAF50' },
  resetButton: { backgroundColor: '#f44336' },
  buttonText: { color: 'white', fontSize: 18, fontWeight: '600' },
});


//abayaba