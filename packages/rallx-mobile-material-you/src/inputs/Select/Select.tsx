import { useCallback, useMemo, useRef } from 'react';
import {
  List,
  Portal,
  TextInput,
  Checkbox,
  TouchableRipple,
} from 'react-native-paper';
import { ListRenderItem, Platform, View } from 'react-native';
import BottomSheet, { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { take } from 'lodash';
import { useTheme } from '../../theme';
import { SelectEntry, SelectOption, SelectProps } from './types';
import { ErrorText } from '../../outputs';

export const Select: React.FC<SelectProps> = ({
  value,
  onChange,
  options,
  label,
  isMultiSelection,
  disabled,
  loading,
  hasClear,
  error,
  unmountErrorWhenNoErrors,
  ...rest
}) => {
  const { colorScheme } = useTheme();
  const bottomSheetRef = useRef<BottomSheet>(null);

  const formattedValue: string = useMemo(() => {
    if (isMultiSelection) {
      const data = take(value, 3).map((i: any) =>
        options?.find((f) => f.id === i)
      );
      const moreValues = (value || [])?.length - 3;
      const moreValueLabel = `${moreValues > 0 ? ` +${moreValues}` : ''}`;

      return `${data.join(', ')}${moreValueLabel}`;
    }

    return options?.find((f) => f.id === value)?.name || '';
  }, [isMultiSelection, options, value]);

  const handleChange = (selectedValue: SelectOption) => {
    if (!onChange) return;

    if (isMultiSelection) {
      if (value?.length && value.find((f) => f === selectedValue.id)) {
        onChange(value.filter((item) => item !== selectedValue.id));
      } else {
        onChange([...(value || []), selectedValue?.id]);
      }
    } else {
      onChange(selectedValue?.id);
    }

    !isMultiSelection && bottomSheetRef.current?.close();
  };

  const openPopup = () =>
    !isLoading && bottomSheetRef.current?.snapToPosition('50%');

  const renderItem: ListRenderItem<SelectOption> = useCallback(
    ({ item }) => (
      <Entry
        key={item.id}
        data={item}
        onChange={handleChange}
        isMultiSelection={isMultiSelection}
        value={value}
      />
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isMultiSelection, value]
  );

  const isLoading = disabled || loading || !options?.length;

  return (
    <View>
      <TouchableRipple disabled={isLoading} onPress={openPopup} {...rest}>
        <TextInput
          onPress={Platform.OS === 'ios' ? openPopup : undefined}
          label={label}
          value={formattedValue}
          editable={false}
          error={!!error}
          disabled={isLoading}
          right={
            formattedValue &&
            hasClear && (
              <TextInput.Icon
                icon="close"
                onPress={() => onChange && onChange(isMultiSelection ? [] : {})}
              />
            )
          }
        />
      </TouchableRipple>
      <Portal>
        <BottomSheet
          ref={bottomSheetRef}
          enablePanDownToClose
          index={-1}
          snapPoints={['25%', '50%', '75%']}
          backgroundStyle={{
            backgroundColor: colorScheme.background,
          }}
          handleIndicatorStyle={{
            backgroundColor: colorScheme.primaryContainer,
          }}
        >
          <BottomSheetFlatList
            data={options}
            keyExtractor={(data) => data.id}
            renderItem={renderItem}
          />
        </BottomSheet>
      </Portal>

      <ErrorText
        unmountErrorWhenNoErrors={unmountErrorWhenNoErrors}
        error={error}
      />
    </View>
  );
};

const Entry: React.FC<SelectEntry> = ({
  data,
  onChange,
  value,
  isMultiSelection,
}) => {
  const { colorScheme } = useTheme();
  const isSelected = useMemo(() => {
    if (isMultiSelection) {
      return !!value?.find((f) => f === data.id);
    }

    return value === data.id;
  }, [isMultiSelection, value, data.id]);

  return (
    <List.Item
      className="px-5"
      title={data.name}
      onPress={() => onChange(data)}
      left={() => <EntryIcon icon={data.icon} />}
      style={{
        backgroundColor: isSelected ? colorScheme.primaryContainer : undefined,
      }}
      right={() =>
        isMultiSelection && (
          <Checkbox status={isSelected ? 'checked' : 'unchecked'} />
        )
      }
    />
  );
};

const EntryIcon: React.FC<{ icon?: string }> = ({ icon }) => {
  if (!icon) return null;

  return <List.Icon icon={icon} />;
};
