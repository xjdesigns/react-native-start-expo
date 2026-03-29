import { CommonActions, useTheme } from '@react-navigation/native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { COLORS } from '../../utils/Colors';
import { useUserHook } from '../hooks/user-hook';
import { setSelectedMail } from '../store/mail';
import { getFontFamily } from '../utils/Font';
import FnIcon from './FnIcon';

export const FnTabMenu = ({state, descriptors, navigation}) => {
  const dispatch = useDispatch();
  const {colors} = useTheme();
  const theme = colors;
  const fontFamily = getFontFamily();
  const {getIsUserMocked} = useUserHook();
  const userIsMocked = getIsUserMocked();

  const navBar = {
    backgroundColor: theme.background,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: 20,
    borderTopColor: COLORS.darkergray,
    borderTopWidth: 1,
  };

  const navIcon = {
    justifyContent: 'center',
    alignItems: 'center',
    width: 30,
    height: 30,
    borderRadius: 30,
    marginLeft: 'auto',
    marginRight: 'auto',
    marginBottom: 4,
  };

  const getIcon = (name, isFocused) => {
    const styleProps = {
      fontSize: 24,
      color: isFocused ? theme.text : COLORS.mediumgray,
    };

    if (name === 'Mailbox') {
      return <FnIcon name="mailbox" fnIconStyles={styleProps} />;
    }

    if (name === 'Mail') {
      return <FnIcon name="envelope-simple" fnIconStyles={styleProps} />;
    }

    if (name === 'Menu') {
      return <FnIcon name="list" fnIconStyles={styleProps} />;
    }
  };

  const getTextStyle = (isFocused = false) => {
    return {
      textAlign: 'center',
      fontSize: 10,
      color: isFocused ? theme.text : COLORS.mediumgray,
      ...fontFamily,
    };
  };

  return (
    <View style={navBar}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;
        const tabBarBadge = options?.tabBarBadge;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            // NOTE: Mailbox and Mail both use common routes for details and image viewer
            // Reset the navigation state...
            if (route.name === 'Mailbox' || route.name === 'Mail') {
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{key: route.key, name: route.name}],
                }),
              );
              dispatch(setSelectedMail({selectedMail: null}));
            } else {
              navigation.navigate(route.name, route.params);
            }
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        const icon = getIcon(route.name, isFocused);
        const navText = getTextStyle(isFocused);

        return (
          <TouchableOpacity
            key={index}
            accessibilityRole="button"
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.navAction}>
            <View style={navIcon}>
              {icon}

              {tabBarBadge && (
                <View style={styles.indicator}>
                  <Text style={styles.indicatorText}>{tabBarBadge}</Text>
                </View>
              )}

              {userIsMocked && route.name === 'Menu' && (
                <View style={styles.localIndicator}>
                  <Text style={styles.indicatorText}>{'!'}</Text>
                </View>
              )}
            </View>
            <Text style={navText}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const baseIndicator = {
  position: 'absolute',
  top: -6,
  right: -6,
  width: 20,
  height: 20,
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 50,
};

const styles = StyleSheet.create({
  navAction: {
    textAlign: 'center',
    padding: 10,
  },
  localIndicator: {
    ...baseIndicator,
    backgroundColor: COLORS.black,
    borderColor: COLORS.white,
    borderWidth: 1,
  },
  indicator: {
    ...baseIndicator,
    backgroundColor: COLORS.danger,
  },
  indicatorText: {
    fontSize: 12,
    color: COLORS.white,
    fontWeight: 800,
  },
});
