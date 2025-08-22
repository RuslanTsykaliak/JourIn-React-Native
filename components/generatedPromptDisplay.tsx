import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';

interface GeneratedPromptDisplayProps {
  prompt: string;
}

export default function GeneratedPromptDisplay({ prompt }: GeneratedPromptDisplayProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [copySuccess, setCopySuccess] = useState('');

  const copyToClipboard = () => {
    Clipboard.setString(prompt);
    setCopySuccess('Copied!');
    setTimeout(() => setCopySuccess(''), 2000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Generated Prompt:</Text>
        <TouchableOpacity onPress={() => setIsVisible(!isVisible)} style={styles.toggleButton}>
          <Text style={styles.toggleButtonText}>{isVisible ? 'Hide' : 'Show'}</Text>
        </TouchableOpacity>
      </View>
      {isVisible && (
        <>
          <Text style={styles.promptText}>{prompt}</Text>
          <View style={styles.footer}>
            <TouchableOpacity onPress={copyToClipboard} style={styles.copyButton}>
              <Text style={styles.copyButtonText}>Copy Prompt</Text>
            </TouchableOpacity>
            {copySuccess ? <Text style={styles.copySuccessText}>{copySuccess}</Text> : null}
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    padding: 16,
    backgroundColor: '#374151',
    borderRadius: 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: '#F9FAFB',
  },
  toggleButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#4B5563',
    borderRadius: 6,
  },
  toggleButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  promptText: {
    marginTop: 12,
    fontSize: 14,
    color: '#D1D5DB',
  },
  footer: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  copyButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#10B981',
    borderRadius: 6,
  },
  copyButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  copySuccessText: {
    marginLeft: 12,
    color: '#34D399',
    fontSize: 14,
    fontWeight: '500',
  },
});
