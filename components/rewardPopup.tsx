import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface RewardPopupProps {
  streak: number;
  onClose: () => void;
  visible: boolean;
}

const MILESTONES = [
  { days: 7, message: "Congratulations! You've hit a 7-day streak! Keep up the great work!" },
  { days: 30, message: "Amazing! A 30-day streak! You're building incredible habits!" },
  { days: 365, message: "Unbelievable! A full year streak! Your dedication is truly inspiring!" },
  { days: 1461, message: "Four years! You are a legend! Your consistency is unmatched!" }, // 365 * 4 + 1 (for leap year)
];

export default function RewardPopup({ streak, onClose, visible }: RewardPopupProps) {
  const [message, setMessage] = useState<string | null>(null);

  if (!visible) {
    return null;
  }

  useEffect(() => {
    const milestone = MILESTONES.find(m => m.days === streak);
    if (milestone) {
      setMessage(milestone.message);
    } else {
      setMessage(null);
    }
  }, [streak]);

  if (!message) {
    return null;
  }

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.title}>Streak Milestone Achieved!</Text>
          <Text style={styles.message}>{message}</Text>
          <TouchableOpacity onPress={onClose} style={styles.button}>
            <Text style={styles.buttonText}>Awesome!</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  modalView: {
    margin: 20,
    backgroundColor: '#1F2937',
    borderRadius: 10,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    maxWidth: '80%',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F9FAFB',
    marginBottom: 16,
    textAlign: 'center',
  },
  message: {
    marginBottom: 24,
    textAlign: 'center',
    color: '#D1D5DB',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#4F46E5',
    borderRadius: 6,
    paddingVertical: 12,
    paddingHorizontal: 24,
    elevation: 2,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
