// TODO: TO BE COMPLETED
import { convertToInt, layouts } from '@rallx-artis/common-functions';
import { NumChar } from '@rallx-artis/common-types';
import {
  IconButton,
  Text,
  useTheme,
} from '@rallx-artis/rallx-mobile-material-you';
import { OnPressCallback } from '@rallx-artis/react-native-common-types';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { useState } from 'react';
import { View } from 'react-native';
import { TouchableRipple } from 'react-native-paper';
import Popover from 'react-native-popover-view';
import { fontPrimary } from '../config';

type PickerDataProps = {
  month: NumChar;
  year: NumChar;
  onPress: OnPressCallback;
};

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const MonthPicker: React.FC = () => {
  const { colorScheme } = useTheme();

  const [showPopover, setShowPopover] = useState(false);
  const [year, setYear] = useState(dayjs().year());
  const [month, setMonth] = useState(dayjs().month());

  // return (
  //   <Popover
  //     isVisible={showPopover}
  //     onRequestClose={() => setShowPopover(false)}
  //     popoverStyle={{
  //       backgroundColor: colorScheme.background,
  //       borderRadius: 15,
  //     }}
  //     from={
  //       <PickerData
  //         month={month}
  //         year={year}
  //         onPress={() => setShowPopover(true)}
  //       />
  //     }
  //   >
  //     <View className="w-full h-32">
  //       <View></View>
  //       <View>
  //         {MONTHS.map((month, i) => (
  //           <TouchableRipple
  //             key={i}
  //             onPress={() => {
  //               setMonth(i + 1);
  //               setShowPopover(false);
  //             }}
  //           >
  //             <Text>{month}</Text>
  //           </TouchableRipple>
  //         ))}
  //       </View>
  //     </View>
  //   </Popover>
  // );

  return (
    <PickerData
      month={month}
      year={year}
      onPress={() => setShowPopover(true)}
    />
  );
};

const PickerData: React.FC<PickerDataProps> = ({ month, year, onPress }) => {
  return (
    <View className={clsx(layouts.lrPartition)}>
      {/* <IconButton icon="chevron-left" /> */}
      <TouchableRipple onPress={onPress}>
        <Text
          className="text-2xl"
          style={{ fontFamily: fontPrimary.semibold }}
        >{`${MONTHS[convertToInt(month)]}, ${year}`}</Text>
      </TouchableRipple>
      {/* <IconButton icon="chevron-right" /> */}
    </View>
  );
};

export default MonthPicker;
