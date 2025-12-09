import { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Easing,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [isDissolving, setIsDissolving] = useState(false);

  const inputRef = useRef<TextInput | null>(null);
  const dissolveAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleRelease = () => {
    if (!text.trim()) return;

    setIsDissolving(true);
    Animated.timing(dissolveAnim, {
      toValue: 0,
      duration: 800,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      setText('');

      Animated.timing(dissolveAnim, {
        toValue: 1,
        duration: 500,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: true,
      }).start(() => {
        setIsDissolving(false);
        inputRef.current?.focus();
      });
    });
  };

  const handleChangeText = (value: string) => {
    setText(value);
  };

  const disabled = !text.trim() || isDissolving;

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        <View style={styles.buttonContainer} pointerEvents={text.trim().length > 0 ? 'auto' : 'none'}>
          {text.trim().length > 0 && (
            <TouchableOpacity
              activeOpacity={0.8}
              style={[styles.button, disabled && styles.buttonDisabled]}
              disabled={disabled}
              onPress={handleRelease}
            >
              <Text style={styles.buttonText}>{isDissolving ? 'releasing...' : 'release'}</Text>
            </TouchableOpacity>
          )}
        </View>

        <Animated.View style={[styles.textareaWrapper, { opacity: dissolveAnim }]}>
          <TextInput
            ref={inputRef}
            multiline
            value={text}
            onChangeText={handleChangeText}
            editable={!isDissolving}
            style={styles.textarea}
            textAlignVertical="top"
          />
        </Animated.View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingVertical: 60,
  },
  inner: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    paddingTop: 110,
  },
  buttonContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  textareaWrapper: {
    flex: 1,
    marginTop: 0,
  },
  textarea: {
    flex: 1,
    color: '#000000',
    fontSize: 18,
    lineHeight: 26,
    fontFamily: 'EBGaramond_400Regular',
    backgroundColor: '#ffffff',
    borderRadius: 0,
    padding: 0,
  },
  button: {
    marginTop: 0,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
    backgroundColor: '#000000',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    letterSpacing: 1.5,
    fontFamily: 'EBGaramond_500Medium',
    textTransform: 'lowercase',
  },
});
