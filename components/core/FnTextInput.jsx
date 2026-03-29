import { useState } from 'react';
import { Text, TextInput } from 'react-native';
import { useThemeHook } from '../../hooks/theme-hook';
import { COLORS } from '../../utils/Colors';
import { getFontFamily } from '../utils/Font';

const FnTextInput = ({
  label = '',
  placeholder = '',
  value = '',
  inputMode = 'text',
  onChangeText = () => {},
  onBlur,
  secureTextEntry,
  editable = true,
  hasError = '',
  fnStyles = {},
  ...delegate
}) => {
  const theme = useThemeHook();
  const [isFocused, setIsFocused] = useState(false);
  const fontFamily = getFontFamily();

  const handleBlur = () => {
    if (onBlur) {
      onBlur();
    }
    setIsFocused(false);
  };

  const labelStyles = {
    textAlign: 'left',
    fontSize: 14,
    marginBottom: 3,
    color: COLORS.mediumgray,
    ...fontFamily,
  };

  const errorStyles = {
    color: COLORS.danger,
    borderColor: COLORS.danger,
  };

  const inputStyles = {
    padding: 16,
    borderWidth: 1,
    borderColor: isFocused ? theme.inputBorderFocus : COLORS.mediumgray,
    borderRadius: 8,
    color: isFocused ? theme.inputText : COLORS.mediumgray,
    ...fnStyles,
    ...(hasError && {...errorStyles}),
    ...fontFamily,
  };

  return (
    <>
      {label && <Text style={labelStyles}>{label}</Text>}
      <TextInput
        style={inputStyles}
        inputMode={inputMode}
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        editable={editable}
        onFocus={() => setIsFocused(true)}
        onBlur={handleBlur}
        {...delegate}
      />
      {hasError && <Text style={errorStyles}>{hasError}</Text>}
    </>
  );
};

export default FnTextInput;
