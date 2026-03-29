export function getFontFamily(styles) {
  if (styles && styles.fontWeight) {
    if (styles.fontWeight === 700 || styles.fontWeight === 'Bold') {
      return {
        fontFamily: 'RethinkSans-Bold',
      };
    }
  }

  if (styles && styles.fontStyle) {
    if (styles.fontStyle === 'italic') {
      return {
        fontFamily: 'RethinkSans-Italic',
      };
    }
  }

  return {
    fontFamily: 'RethinkSans-Regular',
  };
}
