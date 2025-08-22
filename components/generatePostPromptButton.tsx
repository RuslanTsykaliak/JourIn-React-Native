import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface GeneratePostPromptButtonProps {
  onGeneratePrompt: () => void;
}

export default function GeneratePostPromptButton({
  onGeneratePrompt,
}: GeneratePostPromptButtonProps) {
  return (
    <TouchableOpacity style={styles.button} onPress={onGeneratePrompt}>
      <Text style={styles.buttonText}>Generate Post Prompt</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#4F46E5',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
});
