import React,{useState} from 'react';
import { Alert, View, Button, Text, TextInput } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Edit = ({navigation, route}) => {
  const[letter,setLetter] = useState(route.params.key);

    const setData = async (value) => {
        await AsyncStorage.setItem("alphadata", value);
        navigation.navigate("Home");
    };
    const getCurrentData = () => {
        if (route.params?.datastring) {
            return JSON.parse(route.params.datastring);
        }
        return JSON.parse(JSON.stringify(datasource));
    };
  return (
    <View>
      <Text>Letter:</Text>
      <TextInput value={letter} maxLength={1} style={{borderWidth:1}} onChangeText={(text)=>setLetter(text)}/>
      <View style={{flexDirection:"row"}}>
        <View style={{margin:10,flex:1}}>
        <Button title='Save'
          onPress={()=>{
              let mydata = getCurrentData();
              let indexnum = route.params.type === "Vowels" ? 0 : 1;
              mydata[indexnum].data[route.params.index].key = letter;
              setData(JSON.stringify(mydata));
          }
        }
        />
        </View>
        <View style={{margin:10,flex:1}}>
        <Button title='Delete'
          onPress={()=>{
              let mydata = getCurrentData();
              let indexnum = route.params.type === "Vowels" ? 0 : 1;
              Alert.alert("Are you sure?", '', [
                  {
                      text: 'Yes',
                      onPress: () => {
                          mydata[indexnum].data.splice(route.params.index, 1);
                          setData(JSON.stringify(mydata));
                      },
                  },
                  { text: 'No' },
              ]);
          }
        }
        />
        </View>
      </View>
    </View>
  );
};

export default Edit;