import React from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, Clipboard } from 'react-native';
import { styles } from './journalHistory.styles'; // Import styles

interface WeeklySummaryModalProps {
  showSummaryModal: boolean;
  weeklySummaryText: string;
  setWeeklySummaryText: (text: string) => void;
  copySummarySuccess: boolean;
  setCopySummarySuccess: (success: boolean) => void;
  onClose: () => void;
}

const WeeklySummaryModal: React.FC<WeeklySummaryModalProps> = ({
  showSummaryModal,
  weeklySummaryText,
  setWeeklySummaryText,
  copySummarySuccess,
  setCopySummarySuccess,
  onClose,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showSummaryModal}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle} testID="weekly-summary-modal-title">Weekly Summary</Text>
          <TextInput
            style={styles.modalTextInput}
            value={weeklySummaryText}
            onChangeText={setWeeklySummaryText}
            multiline
          />
          <View style={styles.modalButtonsContainer}>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                Clipboard.setString(weeklySummaryText);
                setCopySummarySuccess(true);
                setTimeout(() => setCopySummarySuccess(false), 2000);
              }}
            >
              <Text style={styles.modalButtonText}>
                {copySummarySuccess ? 'Copied!' : 'Copy to Clipboard'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalButton, styles.closeButton]}
              onPress={onClose}
            >
              <Text style={styles.modalButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default WeeklySummaryModal;