import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { datasource } from "./Data.js";

const Edit = ({ navigation,route }) => {
    const [letter, setLetter] = useState(route.params.key);

    return (
        <View style={{ flex: 1, padding: 10 }}>
            <Text>Letter:</Text>
            <TextInput
                value={letter}
                style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
                maxLength={1}
                onChangeText={(text) => setLetter(text)}
            />

            <View style={{ flexDirection: 'row', width: '100%' }}>
                <View style={{ flex: 1, minWidth: 0, marginRight: 5 }}>
                    <Button
                        title="Save"
                        onPress={() => {
                            let indexnum = 1
                            if (route.params.type=='Vowels'){
                                indexnum=0;}
                            datasource[indexnum].data[route.params.index].key=letter;
                            navigation.navigate("Home")
                        }}
                    />
                </View>
                <View style={{ flex: 1, minWidth: 0, marginLeft: 5 }}>
                    <Button
                        title="Delete"
                        onPress={() => {
                            let indexnum = 1
                            if (route.params.type=='Vowels'){
                                indexnum=0;}
                            Alert.alert('Confirm Delete?',"Are You Sure?",
                                [{text:'Yes',onPress:()=>{
                                        datasource[indexnum].data.splice(route.params.index,1);
                                        navigation.navigate("Home")
                                    }},
                                    {text:'No'}])

                        }}
                    />
                </View>
            </View>
        </View>
    );
};

export default Edit;