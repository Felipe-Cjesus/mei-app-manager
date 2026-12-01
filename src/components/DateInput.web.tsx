// src/components/DateInput.web.tsx
import Feather from '@expo/vector-icons/Feather';
import { format } from 'date-fns';
import { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import colors from '../theme/colors';

type DateInputProps = {
  label?: string;
  value: Date | null;
  onChange: (date: Date) => void;
  placeholder?: string;
};

const MONTH_NAMES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

/**
 * Componente DateInput Web (Desktop e Navegadores Mobile) seguindo integralmente
 * o Design System do projeto, evitando inconsistências visuais do <input type="date"> nativo.
 */
export default function DateInput({
  label,
  value,
  onChange,
  placeholder = 'Selecionar data',
}: DateInputProps) {
  const hasValidDate = Boolean(value && !isNaN(value.getTime()));
  const activeDate = hasValidDate && value ? value : new Date();

  const [modalVisible, setModalVisible] = useState(false);
  const [viewYear, setViewYear] = useState(activeDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(activeDate.getMonth());
  const [yearMode, setYearMode] = useState(false);

  const openModal = () => {
    const base = hasValidDate && value ? value : new Date();
    setViewYear(base.getFullYear());
    setViewMonth(base.getMonth());
    setYearMode(false);
    setModalVisible(true);
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDay = (day: number) => {
    const picked = new Date(viewYear, viewMonth, day, 12, 0, 0);
    onChange(picked);
    setModalVisible(false);
  };

  const handleSelectToday = () => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
    onChange(today);
    setModalVisible(false);
  };

  const calendarCells = useMemo(() => {
    const firstDayWeekday = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (number | null)[] = [];

    for (let i = 0; i < firstDayWeekday; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(d);
    }
    while (cells.length % 7 !== 0) {
      cells.push(null);
    }
    return cells;
  }, [viewYear, viewMonth]);

  const yearsGrid = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const list: number[] = [];
    for (let y = currentYear - 5; y <= currentYear + 6; y++) {
      list.push(y);
    }
    return list;
  }, []);

  const today = new Date();

  return (
    <View style={styles.wrapper}>
      {Boolean(label) && <Text style={styles.label}>{label}</Text>}

      <TouchableOpacity
        activeOpacity={0.75}
        style={[styles.input, modalVisible && styles.inputFocused]}
        onPress={openModal}
      >
        <Text
          style={hasValidDate ? styles.text : styles.placeholder}
          numberOfLines={1}
        >
          {hasValidDate && value ? format(value, 'dd/MM/yyyy') : placeholder}
        </Text>
        <Feather
          name="calendar"
          size={17}
          color={modalVisible ? colors.primary : '#64748b'}
          style={styles.icon}
        />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setModalVisible(false)}>
          <Pressable style={styles.calendarCard} onPress={(e) => e.stopPropagation()}>
            {/* Cabeçalho do Calendário */}
            <View style={styles.calendarHeader}>
              <TouchableOpacity
                style={styles.navBtn}
                onPress={yearMode ? () => setViewYear((y) => y - 1) : handlePrevMonth}
              >
                <Feather name="chevron-left" size={18} color={colors.primary} />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.monthYearTrigger}
                onPress={() => setYearMode((prev) => !prev)}
                activeOpacity={0.7}
              >
                <Text style={styles.monthYearText}>
                  {yearMode ? `Ano: ${viewYear}` : `${MONTH_NAMES[viewMonth]} ${viewYear}`}
                </Text>
                <Feather
                  name={yearMode ? 'chevron-up' : 'chevron-down'}
                  size={15}
                  color={colors.primary}
                  style={{ marginLeft: 4 }}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.navBtn}
                onPress={yearMode ? () => setViewYear((y) => y + 1) : handleNextMonth}
              >
                <Feather name="chevron-right" size={18} color={colors.primary} />
              </TouchableOpacity>
            </View>

            {yearMode ? (
              <View style={styles.yearGrid}>
                {yearsGrid.map((yr) => {
                  const isCurrentYear = yr === viewYear;
                  return (
                    <TouchableOpacity
                      key={yr}
                      style={[styles.yearCell, isCurrentYear && styles.yearCellActive]}
                      onPress={() => {
                        setViewYear(yr);
                        setYearMode(false);
                      }}
                    >
                      <Text style={[styles.yearCellText, isCurrentYear && styles.yearCellTextActive]}>
                        {yr}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            ) : (
              <>
                {/* Dias da semana */}
                <View style={styles.weekRow}>
                  {WEEKDAYS.map((dayName) => (
                    <Text key={dayName} style={styles.weekdayLabel}>
                      {dayName}
                    </Text>
                  ))}
                </View>

                {/* Grade dos dias */}
                <View style={styles.daysGrid}>
                  {calendarCells.map((day, index) => {
                    if (!day) {
                      return <View key={`empty-${index}`} style={styles.dayCellWrapper} />;
                    }

                    const isSelected =
                      hasValidDate &&
                      value &&
                      value.getDate() === day &&
                      value.getMonth() === viewMonth &&
                      value.getFullYear() === viewYear;

                    const isToday =
                      today.getDate() === day &&
                      today.getMonth() === viewMonth &&
                      today.getFullYear() === viewYear;

                    return (
                      <View key={`day-${day}`} style={styles.dayCellWrapper}>
                        <TouchableOpacity
                          style={[
                            styles.dayButton,
                            isToday && !isSelected && styles.dayButtonToday,
                            isSelected && styles.dayButtonSelected,
                          ]}
                          onPress={() => handleSelectDay(day)}
                          activeOpacity={0.7}
                        >
                          <Text
                            style={[
                              styles.dayText,
                              isToday && !isSelected && styles.dayTextToday,
                              isSelected && styles.dayTextSelected,
                            ]}
                          >
                            {day}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    );
                  })}
                </View>
              </>
            )}

            {/* Rodapé do Calendário */}
            <View style={styles.footerRow}>
              <TouchableOpacity style={styles.todayBtn} onPress={handleSelectToday}>
                <Text style={styles.todayBtnText}>Hoje</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 6,
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
    backgroundColor: colors.background,
  },
  inputFocused: {
    borderColor: colors.primary,
  },
  text: {
    flex: 1,
    fontSize: 15,
    color: colors.textPrimary,
  },
  placeholder: {
    flex: 1,
    fontSize: 15,
    color: colors.placeholder,
  },
  icon: {
    marginLeft: 8,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  calendarCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 16,
    elevation: 8,
  },
  calendarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  navBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#eff6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthYearTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#f8fafc',
  },
  monthYearText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  weekRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  weekdayLabel: {
    width: '14.285%',
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '700',
    color: '#64748b',
    textTransform: 'uppercase',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCellWrapper: {
    width: '14.285%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 2,
  },
  dayButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayButtonToday: {
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: '#eff6ff',
  },
  dayButtonSelected: {
    backgroundColor: colors.primary,
  },
  dayText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1e293b',
  },
  dayTextToday: {
    color: colors.primary,
    fontWeight: '700',
  },
  dayTextSelected: {
    color: '#ffffff',
    fontWeight: '700',
  },
  yearGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
    paddingVertical: 8,
  },
  yearCell: {
    width: '30%',
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
  },
  yearCellActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  yearCellText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  yearCellTextActive: {
    color: '#ffffff',
    fontWeight: '700',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  todayBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: '#eff6ff',
  },
  todayBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  cancelBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  cancelBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
  },
});
