import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { defaultPromptTemplate } from '../lib/promptTemplate';

interface PromptTemplateEditorProps {
  initialTemplate: string;
  onSave: (template: string) => void;
  onClose: () => void;
  visible: boolean;
}

const PromptTemplateEditor: React.FC<PromptTemplateEditorProps> = ({
  initialTemplate,
  onSave,
  onClose,
  visible,
}) => {
  if (!visible) {
    return null;
  }
  const [template, setTemplate] = useState(initialTemplate);

  useEffect(() => {
    setTemplate(initialTemplate);
  }, [initialTemplate]);

  const handleSave = () => {
    onSave(template);
    onClose();
  };

  const handleReset = () => {
    setTemplate(defaultPromptTemplate);
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.header}>
            <Text style={styles.modalText}>Customize Prompt Template</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeButton}>&times;</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.descriptionText}>
            Edit the template used to generate LinkedIn posts. Use placeholders like <Text style={styles.code}>{"{{whatWentWell}}"}</Text> to insert your journal entries.
          </Text>

          <TextInput
            style={styles.input}
            value={template}
            onChangeText={setTemplate}
            multiline
          />

          <View style={styles.footer}>
            <TouchableOpacity onPress={handleReset}>
              <Text style={styles.resetButton}>Reset to Default</Text>
            </TouchableOpacity>
            <View style={styles.footerButtons}>
              <TouchableOpacity style={[styles.button, styles.buttonClose]} onPress={onClose}>
                <Text style={styles.textStyle}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.buttonSave]} onPress={handleSave}>
                <Text style={styles.textStyle}>Save Template</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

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
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: '90%',
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  modalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F9FAFB',
  },
  closeButton: {
    fontSize: 24,
    color: '#9CA3AF',
  },
  descriptionText: {
    marginBottom: 15,
    textAlign: 'center',
    color: '#D1D5DB',
  },
  code: {
    fontFamily: 'monospace',
    backgroundColor: '#374151',
    color: '#E5E7EB',
    padding: 2,
    borderRadius: 3,
  },
  input: {
    width: '100%',
    height: 200,
    borderColor: '#4B5563',
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    backgroundColor: '#374151',
    color: '#F9FAFB',
    textAlignVertical: 'top',
    fontFamily: 'monospace',
  },
  footer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  resetButton: {
    color: '#60A5FA',
  },
  footerButtons: {
    flexDirection: 'row',
  },
  button: {
    borderRadius: 5,
    padding: 10,
    elevation: 2,
    marginLeft: 10,
  },
  buttonClose: {
    backgroundColor: '#4B5563',
  },
  buttonSave: {
    backgroundColor: '#3B82F6',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default PromptTemplateEditor;
