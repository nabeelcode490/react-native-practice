import React from 'react';
import {View, Text, ActivityIndicator} from 'react-native';
import Colors from '../constants/Colors';


const LoaderComponent = ({size='large', color= Colors.primary, style})=>{
    return(
        <ActivityIndicator size= {size} color= {color} style={style}/>
    )
}