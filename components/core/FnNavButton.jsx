import { useNavigation } from '@react-navigation/native';
import { Pressable, StyleSheet, View } from 'react-native';
import { useThemeHook } from '../../hooks/theme-hook';
import { COLORS } from '../../utils/Colors';
import FnIcon from './FnIcon';
import FnText from './FnText';

const FnNavButton = ({
  text = '',
  path = '',
  onPress = () => {},
  borderTop = false,
  borderBottom = false,
  icon = null,
}) => {
  const navigation = useNavigation();
  const theme = useThemeHook();

  const navBtnStyle = {
    backgroundColor: theme.background,
    padding: 18,
    paddingVertical: 24,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopColor: borderTop ? COLORS.borderGray : '',
    borderTopWidth: borderTop ? 1 : 0,
    borderBottomColor: borderBottom ? COLORS.borderGray : '',
    borderBottomWidth: borderBottom ? 1 : 0,
  };

  const navArrow = {
    fontSize: 18,
    color: theme.text,
  };

  const handleNavigation = () => {
    if (path) {
      navigation.navigate(path);
    }

    if (onPress) {
      onPress();
    }
  };

  return (
    <Pressable style={navBtnStyle} onPress={handleNavigation}>
      <View style={styles.navText}>
        <FnText text={text} />
      </View>
      <View>
        <FnIcon name="caret-right" fnIconStyles={navArrow} />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  navBtn: {
    padding: 12,
  },
  navText: {
    flex: 1,
  },
});

export default FnNavButton;
