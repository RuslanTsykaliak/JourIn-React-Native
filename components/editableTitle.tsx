import React, { useState, useRef, useEffect } from 'react';
import { Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface EditableTitleProps {
  initialValue: string;
  onSave: (newValue: string) => void;
  fieldKey: string; // To identify which title this is (e.g., 'whatWentWell')
  testIsEditing?: boolean; // New prop for testing
}

export default function EditableTitle({
  initialValue,
  onSave,
  fieldKey,
  testIsEditing, // Destructure new prop
}: EditableTitleProps) {
  const [isEditing, setIsEditing] = useState(testIsEditing || false); // Use testIsEditing if provided
  const [currentValue, setCurrentValue] = useState(initialValue);

  // Double tap detection
  const lastTap = useRef(0);
  const DOUBLE_TAP_DELAY = 300; // milliseconds

  // Load saved value on mount
  useEffect(() => {
    const loadSavedValue = async () => {
      try {
        const savedValue = await AsyncStorage.getItem(`editable_title_${fieldKey}`);
        if (savedValue !== null) {
          setCurrentValue(savedValue);
        }
      } catch (error) {
        console.error('Error loading saved value:', error);
      }
    };

    loadSavedValue();
  }, [fieldKey]);

  // Save to AsyncStorage
  const saveToStorage = async (value: string) => {
    try {
      await AsyncStorage.setItem(`editable_title_${fieldKey}`, value);
    } catch (error) {
      console.error('Error saving to AsyncStorage:', error);
    }
  };

  const handlePress = () => {
    const now = Date.now();

    if (now - lastTap.current < DOUBLE_TAP_DELAY) {
      // Double tap detected
      setIsEditing(true);
    }

    lastTap.current = now;
  };

  const handleBlur = async () => {
    setIsEditing(false);
    console.log('handleBlur - currentValue:', currentValue);
    console.log('handleBlur - initialValue:', initialValue);
    if (currentValue !== initialValue) {
      await saveToStorage(currentValue);
      onSave(currentValue);
    }
  };

  const handleSubmitEditing = async () => {
    setIsEditing(false);
    if (currentValue !== initialValue) {
      await saveToStorage(currentValue);
      onSave(currentValue);
    }
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      {isEditing ? (
        <TextInput
          value={currentValue}
          onChangeText={setCurrentValue}
          onBlur={handleBlur}
          onSubmitEditing={handleSubmitEditing}
          style={styles.input}
          autoFocus
          returnKeyType="done"
          aria-label={`Edit ${initialValue}`}
        />
      ) : (
        <Text style={styles.title}>{currentValue}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  title: {
    color: '#D1D5DB',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#374151',
    color: '#F9FAFB',
    borderColor: '#4B5563',
    borderWidth: 1,
    borderRadius: 6,
    padding: 8,
    fontSize: 14,
    fontWeight: '500',
    width: '100%',
  },
});