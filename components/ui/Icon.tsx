import {
    AntDesign,
    Feather,
    FontAwesome5,
    Ionicons,
    MaterialCommunityIcons,
    MaterialIcons,
} from '@expo/vector-icons';
import React from 'react';

export type IconFamily = 'ion' | 'mci' | 'fa5' | 'feather' | 'ant' | 'mi';

interface Props {
  family?: IconFamily;
  name: string;
  size?: number;
  color?: string;
  style?: object;
}

export function Icon({ family = 'ion', name, size = 22, color = '#1A1A1A', style }: Props) {
  switch (family) {
    case 'mci':    return <MaterialCommunityIcons name={name as any} size={size} color={color} style={style} />;
    case 'fa5':    return <FontAwesome5 name={name as any} size={size} color={color} style={style} />;
    case 'feather': return <Feather name={name as any} size={size} color={color} style={style} />;
    case 'ant':    return <AntDesign name={name as any} size={size} color={color} style={style} />;
    case 'mi':     return <MaterialIcons name={name as any} size={size} color={color} style={style} />;
    default:       return <Ionicons name={name as any} size={size} color={color} style={style} />;
  }
}