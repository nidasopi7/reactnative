import React from "react";
import { FlatList, View } from "react-native";


function ListScreen(){

    const students = [
        {id:'1',name:'Marsi',surname:'Lushtaku',age:16},
        {id:'2',name:'Doni',surname:'Qerimi',age:16},
        {id:'3',name:'Nida',surname:'Sopi',age:16}
    ];

    return(
        <View>
            <Text>Students List</Text>

            <Text> Meet our students</Text>

            <FlatList
                data={students}
                KeyExctractor={(students)=>students.id}
                showsVerticalScrollIndicator={false}
                renderItem={({item})=>{

                    return (
                        <View>
                            <Text>{item.name} {item.surname}</Text>
                            <Text> Student id: {item.id}</Text>

                            <Text> Student age: {item.age}</Text>
                        </View>
                    );
                }}
            >

            </FlatList>
        </View>
    )
}

export default ListScreen