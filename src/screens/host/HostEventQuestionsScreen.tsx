import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  fonts,
  spacing,
} from '../../theme/headliner';

export type QuestionType = 'short_answer' | 'pick_one' | 'yes_no' | 'phone_number';

export interface HostQuestionItem {
  id: string;
  title: string;
  type: QuestionType;
  required?: boolean;
  options?: string[];
}

export interface HostEventQuestionsScreenProps {
  initialQuestions?: HostQuestionItem[];
  onBack: () => void;
  onSave?: (questions: HostQuestionItem[]) => void;
}

const DEFAULT_QUESTIONS: HostQuestionItem[] = [
  {
    id: 'q1',
    title: 'T-shirt size',
    type: 'pick_one',
    required: true,
    options: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'q2',
    title: 'Any injury we should know about?',
    type: 'short_answer',
    required: false,
  },
];

export const HostEventQuestionsScreen: React.FC<HostEventQuestionsScreenProps> = ({
  initialQuestions = DEFAULT_QUESTIONS,
  onBack,
  onSave,
}) => {
  const [questions, setQuestions] = useState<HostQuestionItem[]>(initialQuestions);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<HostQuestionItem | null>(null);
  const [formTitle, setFormTitle] = useState('');
  const [formType, setFormType] = useState<QuestionType>('short_answer');
  const [formRequired, setFormRequired] = useState(true);
  const [formOptionsStr, setFormOptionsStr] = useState('S, M, L, XL');

  const handleOpenAdd = (type: QuestionType) => {
    if (questions.length >= 5) {
      alert('You can add up to 5 questions.');
      return;
    }
    setFormType(type);
    setEditingQuestion(null);
    if (type === 'pick_one') {
      setFormTitle('T-shirt size');
      setFormOptionsStr('S, M, L, XL');
    } else if (type === 'short_answer') {
      setFormTitle('Any injury we should know about?');
      setFormOptionsStr('');
    } else if (type === 'yes_no') {
      setFormTitle('Do you need gear rental?');
      setFormOptionsStr('Yes, No');
    } else if (type === 'phone_number') {
      setFormTitle('Emergency contact phone');
      setFormOptionsStr('');
    }
    setFormRequired(false);
    setModalVisible(true);
  };

  const handleOpenEdit = (q: HostQuestionItem) => {
    setEditingQuestion(q);
    setFormTitle(q.title);
    setFormType(q.type);
    setFormRequired(Boolean(q.required));
    setFormOptionsStr(q.options ? q.options.join(', ') : '');
    setModalVisible(true);
  };

  const handleSaveModal = () => {
    const trimmedTitle = formTitle.trim() || 'Question';
    const parsedOptions =
      formType === 'pick_one'
        ? formOptionsStr
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : formType === 'yes_no'
        ? ['Yes', 'No']
        : undefined;

    if (editingQuestion) {
      setQuestions((prev) =>
        prev.map((item) =>
          item.id === editingQuestion.id
            ? {
                ...item,
                title: trimmedTitle,
                type: formType,
                required: formRequired,
                options: parsedOptions,
              }
            : item
        )
      );
    } else {
      const newQ: HostQuestionItem = {
        id: `q_${Date.now()}`,
        title: trimmedTitle,
        type: formType,
        required: formRequired,
        options: parsedOptions,
      };
      setQuestions((prev) => [...prev, newQ]);
    }
    setModalVisible(false);
  };

  const handleDeleteQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
    setModalVisible(false);
  };

  const handleSaveAll = () => {
    if (onSave) {
      onSave(questions);
    } else {
      onBack();
    }
  };

  const getTypeLabel = (type: QuestionType, required?: boolean) => {
    let typeName = '';
    switch (type) {
      case 'pick_one':
        typeName = 'PICK ONE';
        break;
      case 'short_answer':
        typeName = 'SHORT ANSWER';
        break;
      case 'yes_no':
        typeName = 'YES OR NO';
        break;
      case 'phone_number':
        typeName = 'PHONE NUMBER';
        break;
    }
    return required ? `${typeName} · MUST ANSWER` : typeName;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Header with Circular Cream Back Button */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={onBack}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backBtnCircle}
          >
            <Ionicons name="chevron-back" size={24} color={colors.black} />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Title & Subtitle */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleRow}>
              <Text style={styles.titleCream}>ASK YOUR </Text>
              <Text style={styles.titleOrange}>GUESTS</Text>
            </Text>
            <Text style={styles.subtitle}>
              They answer when they book. Keep it to what you really need.
            </Text>
          </View>

          {/* Configured Questions List */}
          <View style={styles.questionsList}>
            {questions.map((item) => {
              if (item.type === 'pick_one' && item.options && item.options.length > 0) {
                return (
                  <TouchableOpacity
                    key={item.id}
                    activeOpacity={0.9}
                    onPress={() => handleOpenEdit(item)}
                    style={styles.pickOneCard}
                  >
                    <View style={styles.pickOneHeader}>
                      <Text style={styles.questionTitle}>{item.title}</Text>
                      <View style={styles.headerRightRow}>
                        <Text style={styles.badgeText}>
                          {getTypeLabel(item.type, item.required)}
                        </Text>
                        <TouchableOpacity
                          onPress={() => handleDeleteQuestion(item.id)}
                          style={styles.deleteTouch}
                          accessibilityLabel={`Delete ${item.title}`}
                        >
                          <Ionicons name="close" size={17} color="#08090C" />
                        </TouchableOpacity>
                      </View>
                    </View>

                    {/* Options Pills */}
                    <View style={styles.optionsRow}>
                      {item.options.map((opt, idx) => (
                        <View key={`${item.id}_opt_${idx}`} style={styles.optionPill}>
                          <Text style={styles.optionPillText}>{opt}</Text>
                        </View>
                      ))}
                    </View>
                  </TouchableOpacity>
                );
              }

              // Standard / Short Answer / Yes-No / Phone card
              return (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.9}
                  onPress={() => handleOpenEdit(item)}
                  style={styles.singleLineCard}
                >
                  <View style={styles.singleLineContent}>
                    <Text style={styles.questionTitleInline}>
                      {item.title}{' '}
                      <Text style={styles.badgeTextInline}>
                        {getTypeLabel(item.type, item.required)}
                      </Text>
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => handleDeleteQuestion(item.id)}
                    style={styles.deleteTouch}
                    accessibilityLabel={`Delete ${item.title}`}
                  >
                    <Ionicons name="close" size={17} color="#08090C" />
                  </TouchableOpacity>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* ADD A QUESTION Section */}
          <View style={styles.addSection}>
            <Text style={styles.addSectionTitle}>ADD A QUESTION</Text>

            <View style={styles.addChipsRow}>
              <TouchableOpacity
                style={styles.addChipBtn}
                activeOpacity={0.8}
                onPress={() => handleOpenAdd('short_answer')}
              >
                <Text style={styles.addChipText}>SHORT ANSWER</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.addChipBtn}
                activeOpacity={0.8}
                onPress={() => handleOpenAdd('pick_one')}
              >
                <Text style={styles.addChipText}>PICK ONE</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.addChipBtn}
                activeOpacity={0.8}
                onPress={() => handleOpenAdd('yes_no')}
              >
                <Text style={styles.addChipText}>YES OR NO</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.addChipBtn}
                activeOpacity={0.8}
                onPress={() => handleOpenAdd('phone_number')}
              >
                <Text style={styles.addChipText}>PHONE NUMBER</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.finePrint}>
              Up to 5 questions. More than that and people stop booking. We already ask for name and phone.
            </Text>
          </View>
        </ScrollView>

        {/* Bottom CTA Button */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={styles.saveBtn}
            onPress={handleSaveAll}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Save questions"
          >
            <Text style={styles.saveBtnText}>SAVE QUESTIONS</Text>
          </TouchableOpacity>
        </View>

        {/* Question Edit / Create Modal */}
        <Modal
          visible={modalVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalContainer}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {editingQuestion ? 'EDIT QUESTION' : 'ADD QUESTION'}
                </Text>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.modalCloseCircle}
                >
                  <Ionicons name="close" size={20} color={colors.cream} />
                </TouchableOpacity>
              </View>

              <View style={styles.modalInputGroup}>
                <Text style={styles.modalLabel}>QUESTION TEXT</Text>
                <TextInput
                  style={styles.modalInput}
                  value={formTitle}
                  onChangeText={setFormTitle}
                  placeholder="e.g. Any injuries or dietary notes?"
                  placeholderTextColor="#999"
                />
              </View>

              {formType === 'pick_one' && (
                <View style={styles.modalInputGroup}>
                  <Text style={styles.modalLabel}>OPTIONS (COMMA-SEPARATED)</Text>
                  <TextInput
                    style={styles.modalInput}
                    value={formOptionsStr}
                    onChangeText={setFormOptionsStr}
                    placeholder="e.g. S, M, L, XL"
                    placeholderTextColor="#999"
                  />
                </View>
              )}

              <View style={styles.modalSwitchRow}>
                <Text style={styles.modalSwitchLabel}>Must answer (Required)</Text>
                <Switch
                  value={formRequired}
                  onValueChange={setFormRequired}
                  trackColor={{ false: '#444', true: colors.orange }}
                  thumbColor={colors.cream}
                />
              </View>

              <TouchableOpacity
                style={styles.modalSaveBtn}
                onPress={handleSaveModal}
                activeOpacity={0.85}
              >
                <Text style={styles.modalSaveBtnText}>SAVE</Text>
              </TouchableOpacity>

              {editingQuestion && (
                <TouchableOpacity
                  style={styles.modalDeleteBtn}
                  onPress={() => handleDeleteQuestion(editingQuestion.id)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.modalDeleteBtnText}>Remove this question</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.black,
  },
  container: {
    flex: 1,
    backgroundColor: colors.black,
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },
  headerRow: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtnCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
  },
  headlineContainer: {
    marginBottom: 24,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
  },
  titleCream: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  titleOrange: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 44,
    color: colors.orange,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontFamily: fonts.text400,
    fontSize: 15,
    lineHeight: 21,
    color: '#D4C9B7',
    marginTop: 8,
  },
  questionsList: {
    gap: 12,
    marginBottom: 28,
  },
  pickOneCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: '#08090C',
  },
  pickOneHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  questionTitle: {
    fontFamily: fonts.text700,
    fontSize: 16.5,
    fontWeight: '700',
    color: colors.black,
    flex: 1,
    paddingRight: 10,
  },
  headerRightRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeText: {
    fontFamily: fonts.display,
    fontSize: 12,
    letterSpacing: 0.4,
    color: '#746D5F',
    textTransform: 'uppercase',
  },
  deleteTouch: {
    marginLeft: 8,
    padding: 2,
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  optionPill: {
    minWidth: 44,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.8,
    borderColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    backgroundColor: 'transparent',
  },
  optionPillText: {
    fontFamily: fonts.text700,
    fontSize: 15,
    fontWeight: '700',
    color: colors.black,
  },
  singleLineCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: '#08090C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  singleLineContent: {
    flex: 1,
    paddingRight: 10,
  },
  questionTitleInline: {
    fontFamily: fonts.text700,
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.black,
    lineHeight: 20,
  },
  badgeTextInline: {
    fontFamily: fonts.display,
    fontSize: 12,
    letterSpacing: 0.4,
    color: '#746D5F',
    textTransform: 'uppercase',
  },
  addSection: {
    marginTop: 8,
  },
  addSectionTitle: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: '#B5997A',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  addChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  addChipBtn: {
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.cream,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  addChipText: {
    fontFamily: fonts.display,
    fontSize: 15,
    color: '#08090C',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  finePrint: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: '#8A8A8E',
    marginTop: 4,
  },
  bottomSection: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 8,
  },
  saveBtn: {
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.cream,
    borderWidth: 2.5,
    borderColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  saveBtnText: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: '#08090C',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#08090C',
    padding: 20,
    maxWidth: 440,
    width: '100%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  modalTitle: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.black,
    letterSpacing: 0.4,
  },
  modalCloseCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalInputGroup: {
    marginBottom: 14,
  },
  modalLabel: {
    fontFamily: fonts.text700,
    fontSize: 12,
    color: colors.black,
    marginBottom: 6,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  modalInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#08090C',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: colors.black,
    fontFamily: fonts.text400,
  },
  modalSwitchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  modalSwitchLabel: {
    fontFamily: fonts.text700,
    fontSize: 14,
    color: colors.black,
    fontWeight: '700',
  },
  modalSaveBtn: {
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.orange,
    borderWidth: 2,
    borderColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  modalSaveBtnText: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.black,
    letterSpacing: 0.6,
  },
  modalDeleteBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    paddingVertical: 6,
  },
  modalDeleteBtnText: {
    fontFamily: fonts.text600,
    fontSize: 14,
    color: '#D32F2F',
    textDecorationLine: 'underline',
  },
});
