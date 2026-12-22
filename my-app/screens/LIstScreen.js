import React from "react";
import { Text,FlatList, View,StyleSheet } from "react-native";


function ListScreen(){

    const students =[
        {id:'1',name:'Marsi',surname:"Lushtaku",age:16},
        {id:'2',name:'Doni',surname:"Qerimi",age:16},
        {id:'3',name:'Nida',surname:"Sopi",age:16},
        {id:'4',name:'Donjeta',surname:"Zogaj",age:26}
    ];
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Students List</Text>
            <Text style={styles.subtitle}> Meet our students</Text>
            <FlatList
                data={students}
                keyExtractor={(students)=>students.id}
                showsVerticalScrollIndicator={false}
                renderItem={({item}) =>{

                    return(
                        <View style={styles.card}>
                            <Text style={styles.name}>{item.name} {item.surname}</Text>
                             <Text style={styles.text}> Student id: {item.id}</Text>
                             <Text style={styles.text}> Student age: {item.age}</Text>
                        </View>
                    );
                }}
            >
            </FlatList>
        </View>
    )
}
const styles = StyleSheet.create({
     container:{
        flex:1,
        backgroundColor:'#f1f5f9',
        padding:20
    },
    title:{
        fontSize:28,
        fontWeight:'bold',
        color:'#1e293b',
        marginBottom:5,
    },
    subtitle:{
        fontSize:16,
        color:'#64748b',
        marginBottom:20,
    },
    card:{
        backgroundColor:'#ffffff',
        padding:20,
        borderRadius:12,
        marginBottom:15,
        borderWidth:1,
        borderColor:'#e2e8f0',
    },
    name:{
        fontSize:22,
        fontWeight:'bold',
        color:'#2563eb',
        marginBottom:10,
    },
    text:{
        fontSize:16,
        color:'#475569',
        marginBottom:5,
    },
});

export default ListScreen