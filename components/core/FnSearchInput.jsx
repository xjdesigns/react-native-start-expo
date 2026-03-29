import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { useThemeHook } from '../../hooks/theme-hook';
import { COLORS } from '../../utils/Colors';
import { getFontFamily } from '../utils/Font';
import FnIcon from './FnIcon';

const FnSearchInput = ({
  label = '',
  placeholder = '',
  value = '',
  onChangeText = () => {},
  onClear = () => {},
  onSubmit = null,
  editable = true,
  fnStyles = {},
  fnSearchStyles = {},
  autoFocus = false,
  onFocus = () => {},
  onBlur = () => {},
}) => {
  const theme = useThemeHook();
  const fontFamily = getFontFamily();
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
    onFocus && onFocus();
  };

  const handleBlur = () => {
    setIsFocused(false);
    onBlur && onBlur();
  };

  const searchView = {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: isFocused ? theme.inputBorderFocus : COLORS.mediumgray,
    borderRadius: 24,
    ...fnStyles,
  };

  const searchInput = {
    flex: 1,
    padding: 8,
    paddingLeft: 12,
    color: theme.isDarkMode ? theme.text : COLORS.mediumgray,
    fontSize: 16,
    ...fontFamily,
    ...fnSearchStyles,
  };

  const searchIcon = {
    paddingLeft: 8,
    marginRight: 12,
    color: theme.isDarkMode ? theme.text : COLORS.mediumgray,
    fontSize: 20,
  };

  return (
    <View style={searchView}>
      <TextInput
        style={searchInput}
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        editable={editable}
        onFocus={handleFocus}
        onBlur={handleBlur}
        autoFocus={autoFocus}
      />
      {value && !onSubmit && (
        <Pressable onPress={onClear}>
          <FnIcon name="x-circle" fnIconStyles={searchIcon} />
        </Pressable>
      )}
      {value && onSubmit && (
        <Pressable onPress={onSubmit}>
          <FnIcon name="caret-circle-up" fnIconStyles={searchIcon} />
        </Pressable>
      )}
      {!value && <FnIcon name="magnifying-glass" fnIconStyles={searchIcon} />}
    </View>
  );
};

export default FnSearchInput;
