import { Link } from 'expo-router';
import {
  Button,
  Checkbox,
  DatePickerField,
  DateTimePicker,
  NumberField,
  RadioButtons,
  Select,
  Switch,
  Text,
  TextField,
  TimePickerField,
  TimePickerObject,
} from '@rallx-artis/rallx-mobile-material-you';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import { TextInput } from 'react-native-paper';

const Expense: React.FC = () => {
  const [value, setValue] = useState('');
  const [avalue, setaValue] = useState('');
  const [select, setSelect] = useState({});
  const [selectM, setSelectM] = useState([]);
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState<TimePickerObject>({});
  const [dateTIme, setDateTIme] = useState<Date | undefined>(new Date());

  return (
    <SafeAreaView>
      <ScrollView className="m-4 mb-48">
        <Text>Account</Text>
        <Button onPress={() => {}}>Click me</Button>
        <Link href="AddExpense" className="text-white">
          Add Expense
        </Link>

        <TextField
          value={avalue}
          label="test "
          maxLength={20}
          onChangeText={(text) => setaValue(text)}
          multiline
          showLength
          error="asdfas"
        />
        <NumberField
          label="test "
          value={value}
          isCurrency
          onChangeText={(text) => setValue(text)}
        />
        <Checkbox label="test" error="adf" />
        <Switch label="hi there" />
        <RadioButtons
          value={1}
          options={[
            { value: 0, name: 'hi' },
            { value: 1, name: 'bye' },
          ]}
          onChange={() => {}}
        />
        <Select
          options={TestData}
          value={select}
          onChange={setSelect}
          label="select test"
          hasClear
        />
        <Select
          options={TestData}
          value={selectM}
          onChange={setSelectM}
          label="select test multi"
          isMultiSelection
          hasClear
          error="asdfasdf"
        />
        <DatePickerField
          label="Date picker"
          value={date}
          onChange={(newDate) => setDate(newDate)}
        />
        <TimePickerField
          label="Time picker"
          value={time}
          onChange={(newDate) => setTime(newDate)}
        />
        <DateTimePicker
          label="Date is"
          value={dateTIme}
          onChange={(date) => setDateTIme(date)}
          error="asdfasf"
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const TestData = [
  { value: 0, name: 'hi' },
  { value: 1, name: 'hi1' },
  { value: 2, name: 'hi2' },
  { value: 3, name: 'hi3' },
  { value: 4, name: 'hi4' },
  { value: 0, name: 'hi' },
  { value: 1, name: 'hi1' },
  { value: 2, name: 'hi2' },
  { value: 3, name: 'hi3' },
  { value: 4, name: 'hi4' },
  { value: 0, name: 'hi' },
  { value: 1, name: 'hi1' },
  { value: 2, name: 'hi2' },
  { value: 3, name: 'hi3' },
  { value: 4, name: 'hi4' },
  { value: 0, name: 'hi' },
  { value: 1, name: 'hi1' },
  { value: 2, name: 'hi2' },
  { value: 3, name: 'hi3' },
  { value: 4, name: 'hi4' },
  { value: 0, name: 'hi' },
  { value: 1, name: 'hi1' },
  { value: 2, name: 'hi2' },
  { value: 3, name: 'hi3' },
  { value: 4, name: 'hi4' },
  { value: 0, name: 'hi' },
  { value: 1, name: 'hi1' },
  { value: 2, name: 'hi2' },
  { value: 3, name: 'hi3' },
  { value: 4, name: 'hi4' },
  { value: 0, name: 'hi' },
  { value: 1, name: 'hi1' },
  { value: 2, name: 'hi2' },
  { value: 3, name: 'hi3' },
  { value: 4, name: 'hi4' },
  { value: 0, name: 'hi' },
  { value: 1, name: 'hi1' },
  { value: 2, name: 'hi2' },
  { value: 3, name: 'hi3' },
  { value: 4, name: 'hi4' },
  { value: 0, name: 'hi' },
  { value: 1, name: 'hi1' },
  { value: 2, name: 'hi2' },
  { value: 3, name: 'hi3' },
  { value: 4, name: 'hi4' },
  { value: 0, name: 'hi' },
  { value: 1, name: 'hi1' },
  { value: 2, name: 'hi2' },
  { value: 3, name: 'hi3' },
  { value: 4, name: 'hi4' },
  { value: 0, name: 'hi' },
  { value: 1, name: 'hi1' },
  { value: 2, name: 'hi2' },
  { value: 3, name: 'hi3' },
  { value: 4, name: 'hi4' },
  { value: 0, name: 'hi' },
  { value: 1, name: 'hi1' },
  { value: 2, name: 'hi2' },
  { value: 3, name: 'hi3' },
  { value: 4, name: 'hi4' },
  { value: 0, name: 'hi' },
  { value: 1, name: 'hi1' },
  { value: 2, name: 'hi2' },
  { value: 3, name: 'hi3' },
  { value: 4, name: 'hi4' },
  { value: 0, name: 'hi' },
  { value: 1, name: 'hi1' },
  { value: 2, name: 'hi2' },
  { value: 3, name: 'hi3' },
  { value: 4, name: 'hi4' },
];

export default Expense;
