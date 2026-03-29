import { StyleSheet, View } from 'react-native';
import { COLORS } from '../../utils/Colors';
import FnText from './FnText';

const FnPasswordRequirements = () => {
  return (
    <View>
      {/* // NOTE: This was original from design, leaving in for dynamics when the time comes. */}
      {/* <FnText text="• Uppercase letters (A-Z)" fnTextStyles={styles.list} />
      <FnText text="• Lowercase letters (a-z)" fnTextStyles={styles.list} />
      <FnText text="• Numbers (0-9)" fnTextStyles={styles.list} />
      <FnText
        text="• Special characters (!, @, #, $, etc.)"
        fnTextStyles={styles.list}
      />
      <FnText
        text="• Password must be 10 or more characters"
        fnTextStyles={styles.list}
      /> */}
      <FnText
        text="Password must be 10 or more characters"
        fnTextStyles={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  list: {
    marginLeft: 6,
    marginTop: 6,
    color: COLORS.mediumgray,
  },
});

export default FnPasswordRequirements;
