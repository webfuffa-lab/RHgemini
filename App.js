import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, StatusBar, TextInput, Image, ScrollView, Linking } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as ImagePicker from 'expo-image-picker';

// --- DATABASE COMPLETO DEL MONDO ---
const INITIAL_COUNTRIES = [
  // EUROPA (50)
  { id: '1', name: 'Albania', continent: 'Europa', conquered: false, stamp: '🇦🇱', year: '', notes: '', link: '', image: null },
  { id: '2', name: 'Andorra', continent: 'Europa', conquered: false, stamp: '🇦🇩', year: '', notes: '', link: '', image: null },
  { id: '3', name: 'Austria', continent: 'Europa', conquered: false, stamp: '🇦🇹', year: '', notes: '', link: '', image: null },
  { id: '4', name: 'Belgio', continent: 'Europa', conquered: false, stamp: '🇧🇪', year: '', notes: '', link: '', image: null },
  { id: '5', name: 'Bielorussia', continent: 'Europa', conquered: false, stamp: '🇧🇾', year: '', notes: '', link: '', image: null },
  { id: '6', name: 'Bosnia ed Erzegovina', continent: 'Europa', conquered: false, stamp: '🇧🇦', year: '', notes: '', link: '', image: null },
  { id: '7', name: 'Bulgaria', continent: 'Europa', conquered: false, stamp: '🇧🇬', year: '', notes: '', link: '', image: null },
  { id: '8', name: 'Cipro', continent: 'Europa', conquered: false, stamp: '🇨🇾', year: '', notes: '', link: '', image: null },
  { id: '9', name: 'Città del Vaticano', continent: 'Europa', conquered: false, stamp: '🇻🇦', year: '', notes: '', link: '', image: null },
  { id: '10', name: 'Croazia', continent: 'Europa', conquered: false, stamp: '🇭🇷', year: '', notes: '', link: '', image: null },
  { id: '11', name: 'Danimarca', continent: 'Europa', conquered: false, stamp: '🇩🇰', year: '', notes: '', link: '', image: null },
  { id: '12', name: 'Estonia', continent: 'Europa', conquered: false, stamp: '🇪🇪', year: '', notes: '', link: '', image: null },
  { id: '13', name: 'Finlandia', continent: 'Europa', conquered: false, stamp: '🇫🇮', year: '', notes: '', link: '', image: null },
  { id: '14', name: 'Francia', continent: 'Europa', conquered: false, stamp: '🇫🇷', year: '', notes: '', link: '', image: null },
  { id: '15', name: 'Germania', continent: 'Europa', conquered: false, stamp: '🇩🇪', year: '', notes: '', link: '', image: null },
  { id: '16', name: 'Grecia', continent: 'Europa', conquered: false, stamp: '🇬🇷', year: '', notes: '', link: '', image: null },
  { id: '17', name: 'Irlanda', continent: 'Europa', conquered: false, stamp: '🇮🇪', year: '', notes: '', link: '', image: null },
  { id: '18', name: 'Islanda', continent: 'Europa', conquered: false, stamp: '🇮🇸', year: '', notes: '', link: '', image: null },
  { id: '19', name: 'Italia', continent: 'Europa', conquered: true, stamp: '🇮🇹', year: '2026', notes: 'La mia patria, base di comando di RisikHolidays.', link: 'https://www.italia.it', image: null },
  { id: '20', name: 'Kosovo', continent: 'Europa', conquered: false, stamp: '🇽🇰', year: '', notes: '', link: '', image: null },
  { id: '21', name: 'Lettonia', continent: 'Europa', conquered: false, stamp: '🇱🇻', year: '', notes: '', link: '', image: null },
  { id: '22', name: 'Liechtenstein', continent: 'Europa', conquered: false, stamp: '🇱🇮', year: '', notes: '', link: '', image: null },
  { id: '23', name: 'Lituania', continent: 'Europa', conquered: false, stamp: '🇱🇹', year: '', notes: '', link: '', image: null },
  { id: '24', name: 'Lussemburgo', continent: 'Europa', conquered: false, stamp: '🇱🇺', year: '', notes: '', link: '', image: null },
  { id: '25', name: 'Macedonia del Nord', continent: 'Europa', conquered: false, stamp: '🇲🇰', year: '', notes: '', link: '', image: null },
  { id: '26', name: 'Malta', continent: 'Europa', conquered: false, stamp: '🇲🇹', year: '', notes: '', link: '', image: null },
  { id: '27', name: 'Moldavia', continent: 'Europa', conquered: false, stamp: '🇲🇩', year: '', notes: '', link: '', image: null },
  { id: '28', name: 'Monaco', continent: 'Europa', conquered: false, stamp: '🇲🇨', year: '', notes: '', link: '', image: null },
  { id: '29', name: 'Montenegro', continent: 'Europa', conquered: false, stamp: '🇲🇪', year: '', notes: '', link: '', image: null },
  { id: '30', name: 'Norvegia', continent: 'Europa', conquered: false, stamp: '🇳🇴', year: '', notes: '', link: '', image: null },
  { id: '31', name: 'Paesi Bassi', continent: 'Europa', conquered: false, stamp: '🇳🇱', year: '', notes: '', link: '', image: null },
  { id: '32', name: 'Polonia', continent: 'Europa', conquered: false, stamp: '🇵🇱', year: '', notes: '', link: '', image: null },
  { id: '33', name: 'Portogallo', continent: 'Europa', conquered: false, stamp: '🇵🇹', year: '', notes: '', link: '', image: null },
  { id: '34', name: 'Regno Unito', continent: 'Europa', conquered: false, stamp: '🇬🇧', year: '', notes: '', link: '', image: null },
  { id: '35', name: 'Repubblica Ceca', continent: 'Europa', conquered: false, stamp: '🇨🇿', year: '', notes: '', link: '', image: null },
  { id: '36', name: 'Romania', continent: 'Europa', conquered: false, stamp: '🇷🇴', year: '', notes: '', link: '', image: null },
  { id: '37', name: 'Russia', continent: 'Europa', conquered: false, stamp: '🇷🇺', year: '', notes: '', link: '', image: null },
  { id: '38', name: 'San Marino', continent: 'Europa', conquered: false, stamp: '🇸🇲', year: '', notes: '', link: '', image: null },
  { id: '39', name: 'Serbia', continent: 'Europa', conquered: false, stamp: '🇷🇸', year: '', notes: '', link: '', image: null },
  { id: '40', name: 'Slovacchia', continent: 'Europa', conquered: false, stamp: '🇸🇰', year: '', notes: '', link: '', image: null },
  { id: '41', name: 'Slovenia', continent: 'Europa', conquered: false, stamp: '🇸🇮', year: '', notes: '', link: '', image: null },
  { id: '42', name: 'Spagna', continent: 'Europa', conquered: false, stamp: '🇪🇸', year: '', notes: '', link: '', image: null },
  { id: '43', name: 'Svezia', continent: 'Europa', conquered: false, stamp: '🇸🇪', year: '', notes: '', link: '', image: null },
  { id: '44', name: 'Svizzera', continent: 'Europa', conquered: false, stamp: '🇨🇭', year: '', notes: '', link: '', image: null },
  { id: '45', name: 'Ucraina', continent: 'Europa', conquered: false, stamp: '🇺🇦', year: '', notes: '', link: '', image: null },
  { id: '46', name: 'Ungheria', continent: 'Europa', conquered: false, stamp: '🇭🇺', year: '', notes: '', link: '', image: null },
  { id: '47', name: 'Turchia', continent: 'Europa', conquered: false, stamp: '🇹🇷', year: '', notes: '', link: '', image: null },
  { id: '48', name: 'Kazakistan', continent: 'Europa', conquered: false, stamp: '🇰🇿', year: '', notes: '', link: '', image: null },
  { id: '49', name: 'Azerbaigian', continent: 'Europa', conquered: false, stamp: '🇦🇿', year: '', notes: '', link: '', image: null },
  { id: '50', name: 'Georgia', continent: 'Europa', conquered: false, stamp: '🇬🇪', year: '', notes: '', link: '', image: null },

  // ASIA (20)
  { id: '51', name: 'Giappone', continent: 'Asia', conquered: false, stamp: '🇯🇵', year: '', notes: '', link: '', image: null },
  { id: '52', name: 'Cina', continent: 'Asia', conquered: false, stamp: '🇨🇳', year: '', notes: '', link: '', image: null },
  { id: '53', name: 'India', continent: 'Asia', conquered: false, stamp: '🇮🇳', year: '', notes: '', link: '', image: null },
  { id: '54', name: 'Corea del Sud', continent: 'Asia', conquered: false, stamp: '🇰🇷', year: '', notes: '', link: '', image: null },
  { id: '55', name: 'Thailandia', continent: 'Asia', conquered: false, stamp: '🇹🇭', year: '', notes: '', link: '', image: null },
  { id: '56', name: 'Indonesia', continent: 'Asia', conquered: false, stamp: '🇮🇩', year: '', notes: '', link: '', image: null },
  { id: '57', name: 'Filippine', continent: 'Asia', conquered: false, stamp: '🇵🇭', year: '', notes: '', link: '', image: null },
  { id: '58', name: 'Vietnam', continent: 'Asia', conquered: false, stamp: '🇻🇳', year: '', notes: '', link: '', image: null },
  { id: '59', name: 'Malesia', continent: 'Asia', conquered: false, stamp: '🇲🇾', year: '', notes: '', link: '', image: null },
  { id: '60', name: 'Singapore', continent: 'Asia', conquered: false, stamp: '🇸🇬', year: '', notes: '', link: '', image: null },
  { id: '61', name: 'Emirati Arabi Uniti', continent: 'Asia', conquered: false, stamp: '🇦🇪', year: '', notes: '', link: '', image: null },
  { id: '62', name: 'Arabia Saudita', continent: 'Asia', conquered: false, stamp: '🇸🇦', year: '', notes: '', link: '', image: null },
  { id: '63', name: 'Israele', continent: 'Asia', conquered: false, stamp: '🇮🇱', year: '', notes: '', link: '', image: null },
  { id: '64', name: 'Iran', continent: 'Asia', conquered: false, stamp: '🇮🇷', year: '', notes: '', link: '', image: null },
  { id: '65', name: 'Pakistan', continent: 'Asia', conquered: false, stamp: '🇵🇰', year: '', notes: '', link: '', image: null },
  { id: '66', name: 'Qatar', continent: 'Asia', conquered: false, stamp: '🇶🇦', year: '', notes: '', link: '', image: null },
  { id: '67', name: 'Giordania', continent: 'Asia', conquered: false, stamp: '🇯🇴', year: '', notes: '', link: '', image: null },
  { id: '68', name: 'Maldive', continent: 'Asia', conquered: false, stamp: '🇲🇻', year: '', notes: '', link: '', image: null },
  { id: '69', name: 'Sri Lanka', continent: 'Asia', conquered: false, stamp: '🇱🇰', year: '', notes: '', link: '', image: null },
  { id: '70', name: 'Nepal', continent: 'Asia', conquered: false, stamp: '🇳🇵', year: '', notes: '', link: '', image: null },

  // AMERICA (20)
  { id: '71', name: 'Stati Uniti', continent: 'America', conquered: false, stamp: '🇺🇸', year: '', notes: '', link: '', image: null },
  { id: '72', name: 'Canada', continent: 'America', conquered: false, stamp: '🇨🇦', year: '', notes: '', link: '', image: null },
  { id: '73', name: 'Messico', continent: 'America', conquered: false, stamp: '🇲🇽', year: '', notes: '', link: '', image: null },
  { id: '74', name: 'Brasile', continent: 'America', conquered: false, stamp: '🇧🇷', year: '', notes: '', link: '', image: null },
  { id: '75', name: 'Argentina', continent: 'America', conquered: false, stamp: '🇦🇷', year: '', notes: '', link: '', image: null },
  { id: '76', name: 'Perù', continent: 'America', conquered: false, stamp: '🇵🇪', year: '', notes: '', link: '', image: null },
  { id: '77', name: 'Colombia', continent: 'America', conquered: false, stamp: '🇨🇴', year: '', notes: '', link: '', image: null },
  { id: '78', name: 'Cile', continent: 'America', conquered: false, stamp: '🇨🇱', year: '', notes: '', link: '', image: null },
  { id: '79', name: 'Cuba', continent: 'America', conquered: false, stamp: '🇨🇺', year: '', notes: '', link: '', image: null },
  { id: '80', name: 'Giamaica', continent: 'America', conquered: false, stamp: '🇯🇲', year: '', notes: '', link: '', image: null },
  { id: '81', name: 'Costa Rica', continent: 'America', conquered: false, stamp: '🇨🇷', year: '', notes: '', link: '', image: null },
  { id: '82', name: 'Panama', continent: 'America', conquered: false, stamp: '🇵🇦', year: '', notes: '', link: '', image: null },
  { id: '83', name: 'Repubblica Dominicana', continent: 'America', conquered: false, stamp: '🇩🇴', year: '', notes: '', link: '', image: null },
  { id: '84', name: 'Venezuela', continent: 'America', conquered: false, stamp: '🇻🇪', year: '', notes: '', link: '', image: null },
  { id: '85', name: 'Ecuador', continent: 'America', conquered: false, stamp: '🇪🇨', year: '', notes: '', link: '', image: null },
  { id: '86', name: 'Bolivia', continent: 'America', conquered: false, stamp: '🇧🇴', year: '', notes: '', link: '', image: null },
  { id: '87', name: 'Uruguay', continent: 'America', conquered: false, stamp: '🇺🇾', year: '', notes: '', link: '', image: null },
  { id: '88', name: 'Paraguay', continent: 'America', conquered: false, stamp: '🇵🇾', year: '', notes: '', link: '', image: null },
  { id: '89', name: 'Bahamas', continent: 'America', conquered: false, stamp: '🇧🇸', year: '', notes: '', link: '', image: null },
  { id: '90', name: 'Guatemala', continent: 'America', conquered: false, stamp: '🇬🇹', year: '', notes: '', link: '', image: null },

  // AFRICA (20)
  { id: '91', name: 'Egitto', continent: 'Africa', conquered: false, stamp: '🇪🇬', year: '', notes: '', link: '', image: null },
  { id: '92', name: 'Marocco', continent: 'Africa', conquered: false, stamp: '🇲🇦', year: '', notes: '', link: '', image: null },
  { id: '93', name: 'Sudafrica', continent: 'Africa', conquered: false, stamp: '🇿🇦', year: '', notes: '', link: '', image: null },
  { id: '94', name: 'Tunisia', continent: 'Africa', conquered: false, stamp: '🇹🇳', year: '', notes: '', link: '', image: null },
  { id: '95', name: 'Kenya', continent: 'Africa', conquered: false, stamp: '🇰🇪', year: '', notes: '', link: '', image: null },
  { id: '96', name: 'Madagascar', continent: 'Africa', conquered: false, stamp: '🇲🇬', year: '', notes: '', link: '', image: null },
  { id: '97', name: 'Nigeria', continent: 'Africa', conquered: false, stamp: '🇳🇬', year: '', notes: '', link: '', image: null },
  { id: '98', name: 'Algeria', continent: 'Africa', conquered: false, stamp: '🇩🇿', year: '', notes: '', link: '', image: null },
  { id: '99', name: 'Senegal', continent: 'Africa', conquered: false, stamp: '🇸🇳', year: '', notes: '', link: '', image: null },
  { id: '100', name: 'Tanzania', continent: 'Africa', conquered: false, stamp: '🇹🇿', year: '', notes: '', link: '', image: null },
  { id: '101', name: 'Etiopia', continent: 'Africa', conquered: false, stamp: '🇪🇹', year: '', notes: '', link: '', image: null },
  { id: '102', name: 'Ghana', continent: 'Africa', conquered: false, stamp: '🇬🇭', year: '', notes: '', link: '', image: null },
  { id: '103', name: "Costa d'Avorio", continent: 'Africa', conquered: false, stamp: '🇨🇮', year: '', notes: '', link: '', image: null },
  { id: '104', name: 'Camerun', continent: 'Africa', conquered: false, stamp: '🇨🇲', year: '', notes: '', link: '', image: null },
  { id: '105', name: 'Capo Verde', continent: 'Africa', conquered: false, stamp: '🇨🇻', year: '', notes: '', link: '', image: null },
  { id: '106', name: 'Mauritius', continent: 'Africa', conquered: false, stamp: '🇲🇺', year: '', notes: '', link: '', image: null },
  { id: '107', name: 'Seychelles', continent: 'Africa', conquered: false, stamp: '🇸🇨', year: '', notes: '', link: '', image: null },
  { id: '108', name: 'Namibia', continent: 'Africa', conquered: false, stamp: '🇳🇦', year: '', notes: '', link: '', image: null },
  { id: '109', name: 'Uganda', continent: 'Africa', conquered: false, stamp: '🇺🇬', year: '', notes: '', link: '', image: null },
  { id: '110', name: 'Zimbawe', continent: 'Africa', conquered: false, stamp: '🇿🇼', year: '', notes: '', link: '', image: null },

  // OCEANIA (20)
  { id: '111', name: 'Australia', continent: 'Oceania', conquered: false, stamp: '🇦🇺', year: '', notes: '', link: '', image: null },
  { id: '112', name: 'Nuova Zelanda', continent: 'Oceania', conquered: false, stamp: '🇳🇿', year: '', notes: '', link: '', image: null },
  { id: '113', name: 'Figi', continent: 'Oceania', conquered: false, stamp: '🇫🇯', year: '', notes: '', link: '', image: null },
  { id: '114', name: 'Papua Nuova Guinea', continent: 'Oceania', conquered: false, stamp: '🇵🇬', year: '', notes: '', link: '', image: null },
  { id: '115', name: 'Samoa', continent: 'Oceania', conquered: false, stamp: '🇲🇼', year: '', notes: '', link: '', image: null },
  { id: '116', name: 'Bora Bora (Polinesia Fr.)', continent: 'Oceania', conquered: false, stamp: '🇵🇫', year: '', notes: '', link: '', image: null },
  { id: '117', name: 'Isole Salomone', continent: 'Oceania', conquered: false, stamp: '🇸🇧', year: '', notes: '', link: '', image: null },
  { id: '118', name: 'Vanuatu', continent: 'Oceania', conquered: false, stamp: '🇻🇺', year: '', notes: '', link: '', image: null },
  { id: '119', name: 'Tonga', continent: 'Oceania', conquered: false, stamp: '🇹🇴', year: '', notes: '', link: '', image: null },
  { id: '120', name: 'Nuova Caledonia', continent: 'Oceania', conquered: false, stamp: '🇳🇨', year: '', notes: '', link: '', image: null },
  { id: '121', name: 'Palau', continent: 'Oceania', conquered: false, stamp: '🇵🇼', year: '', notes: '', link: '', image: null },
  { id: '122', name: 'Micronesia', continent: 'Oceania', conquered: false, stamp: '🇫🇲', year: '', notes: '', link: '', image: null },
  { id: '123', name: 'Isole Marshall', continent: 'Oceania', conquered: false, stamp: '🇲🇭', year: '', notes: '', link: '', image: null },
  { id: '124', name: 'Kiribati', continent: 'Oceania', conquered: false, stamp: '🇰🇮', year: '', notes: '', link: '', image: null },
  { id: '125', name: 'Tuvalu', continent: 'Oceania', conquered: false, stamp: '🇹🇻', year: '', notes: '', link: '', image: null },
  { id: '126', name: 'Nauru', continent: 'Oceania', conquered: false, stamp: '🇳🇷', year: '', notes: '', link: '', image: null },
  { id: '127', name: 'Isole Cook', continent: 'Oceania', conquered: false, stamp: '🇨🇰', year: '', notes: '', link: '', image: null },
  { id: '128', name: 'Niue', continent: 'Oceania', conquered: false, stamp: '🇳🇺', year: '', notes: '', link: '', image: null },
  { id: '129', name: 'Tokelau', continent: 'Oceania', conquered: false, stamp: '🇹🇰', year: '', notes: '', link: '', image: null },
  { id: '130', name: 'Wallis e Futuna', continent: 'Oceania', conquered: false, stamp: '🇼🇫', year: '', notes: '', link: '', image: null },
];

const CONTINENTS_DATA = [
  { id: '1', name: 'Europa', icon: '🏛️' },
  { id: '2', name: 'Asia', icon: '⛩️' },
  { id: '3', name: 'America', icon: '🦅' },
  { id: '4', name: 'Africa', icon: '🦁' },
  { id: '5', name: 'Oceania', icon: '🏄‍♂️' },
];

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// --- 1. SCHERMATA COPERTINA / CONTINENTI ---
function ContinentsListScreen({ navigation, countries }) {
  // Calcolo statistiche globali istantanee
  const globalTotal = countries.length;
  const globalConquered = countries.filter(c => c.conquered).length;
  const globalPercentage = globalTotal > 0 ? Math.round((globalConquered / globalTotal) * 100) : 0;

  const renderContinentItem = ({ item }) => {
    const totalInContinent = countries.filter(c => c.continent === item.name).length;
    const conqueredInContinent = countries.filter(c => c.continent === item.name && c.conquered).length;
    const percentage = totalInContinent > 0 ? Math.round((conqueredInContinent / totalInContinent) * 100) : 0;

    return (
      <TouchableOpacity style={styles.continentBeigeCard} onPress={() => navigation.navigate('CountriesList', { continentName: item.name })}>
        <Text style={styles.continentIcon}>{item.icon}</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.continentBeigeName}>{item.name.toUpperCase()}</Text>
          <Text style={styles.continentBeigeCounter}>Conquistati: {conqueredInContinent} / {totalInContinent}</Text>
        </View>
        <View style={styles.badgeContainer}><Text style={styles.badgeText}>{percentage}%</Text></View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.passportCover} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" />
      
      {/* HEADER COMPATTO ED ELEGANTE */}
      <View style={styles.emblemContainer}>
        <Text style={styles.mainTitleOldStyle}>
          <Text style={styles.fancyLetter}>R</Text>isik<Text style={styles.fancyLetter}>H</Text>olidays
        </Text>
        
        <View style={styles.emblemShield}>
          <Text style={styles.emblemIcons}>⚔️</Text>
          <Text style={styles.emblemGlobe}>🌍</Text>
          <Text style={styles.emblemIcons}>✨</Text>
        </View>
        
        <Text style={styles.passportBadge}>PASSPORT</Text>
        <View style={styles.goldLine} />

        {/* MODIFICATO: Inserito Box Statistiche Globali direttamente sotto Passport */}
        <View style={styles.globalStatsBox}>
          <View style={styles.statElement}>
            <Text style={styles.statValue}>{globalConquered}</Text>
            <Text style={styles.statLabel}>CONQUISTATI</Text>
          </View>
          <View style={[styles.statElement, styles.statDivider]}>
            <Text style={styles.statValue}>{globalTotal}</Text>
            <Text style={styles.statLabel}>TOTALI</Text>
          </View>
          <View style={styles.statElement}>
            <Text style={styles.statValueGold}>{globalPercentage}%</Text>
            <Text style={styles.statLabel}>MONDO</Text>
          </View>
        </View>
      </View>
      
      {/* ELENCO CONTINENTI (Portati più in basso e scorrevoli sul bordeaux) */}
      <View style={styles.insidePagesBordeaux}>
        <FlatList 
          data={CONTINENTS_DATA} 
          renderItem={renderContinentItem} 
          keyExtractor={item => item.id} 
          showsVerticalScrollIndicator={false} 
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </SafeAreaView>
  );
}

// --- 2. SCHERMATA ELENCO NAZIONI ---
function CountriesListScreen({ route, navigation, countries }) {
  const { continentName } = route.params;
  const filteredCountries = countries.filter(c => c.continent === continentName);

  return (
    <SafeAreaView style={styles.passportCover} edges={['top', 'left', 'right']}>
      <View style={styles.subHeader}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}><Text style={styles.backButtonText}>◀ COPERTINA</Text></TouchableOpacity>
        <Text style={styles.subHeaderTitle}>{continentName.toUpperCase()}</Text>
      </View>
      <View style={styles.insidePages}>
        <FlatList 
          data={filteredCountries} 
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={[styles.countryCard, item.conquered ? styles.conqueredCard : styles.lockedCard]}
              onPress={() => navigation.navigate('CountryDetail', { countryId: item.id })}
            >
              <View style={[styles.stampBadge, item.conquered ? styles.stampBadgeConquered : styles.stampBadgeLocked]}>
                <Text style={[styles.countryStamp, !item.conquered && styles.flagSemiTransparent]}>{item.stamp}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={[styles.countryName, item.conquered ? styles.goldTextSmall : styles.darkText]}>{item.name}</Text>
                <Text style={styles.countrySub}>{item.conquered ? `CONQUISTATO (${item.year || '—'})` : 'TERRA INCOGNITA'}</Text>
              </View>
              <Text style={styles.arrowDetail}>▶</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

// --- 3. SCHERMATA SCHEDA DIRETTA ---
function CountryDetailScreen({ route, navigation, countries, updateCountryDetails }) {
  const { countryId } = route.params;
  const country = countries.find(c => c.id === countryId);

  const [year, setYear] = useState(country.year);
  const [notes, setNotes] = useState(country.notes);
  const [link, setLink] = useState(country.link);
  const [image, setImage] = useState(country.image);
  const [isConquered, setIsConquered] = useState(country.conquered);

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', () => {
      updateCountryDetails(countryId, {
        conquered: isConquered,
        year: year,
        notes: notes,
        link: link,
        image: image
      });
    });
    return unsubscribe;
  }, [navigation, isConquered, year, notes, link, image]);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      alert("Serve il permesso alla galleria per allegare una foto.");
      return;
    }
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <SafeAreaView style={styles.passportCover} edges={['top', 'left', 'right']}>
      <View style={styles.subHeader}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}><Text style={styles.backButtonText}>◀ PASSPORT</Text></TouchableOpacity>
        <Text style={styles.subHeaderTitle}>{country.name.toUpperCase()}</Text>
      </View>

      <ScrollView style={[styles.insidePages, isConquered ? styles.bgConqueredDiary : styles.bgStandardDiary]} keyboardShouldPersistTaps="handled">
        
        <View style={styles.interactiveFlagCenter}>
          <TouchableOpacity onPress={() => setIsConquered(!isConquered)} activeOpacity={0.7}>
            <Text style={[styles.detailFlagLarge, !isConquered && styles.flagDisabled]}>
              {country.stamp}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.diaryFormDirect, !isConquered && styles.formDisabledVisual]}>
          <Text style={styles.inputLabel}>ANNO DI CONQUISTA</Text>
          <TextInput 
            style={styles.textInput} 
            value={year} 
            onChangeText={setYear} 
            placeholder="Es. 2026" 
            placeholderTextColor="#a19985" 
            keyboardType="numeric"
            editable={isConquered}
          />

          <Text style={styles.inputLabel}>CRONACHE DI VIAGGIO</Text>
          <TextInput 
            style={[styles.textInput, styles.textArea]} 
            value={notes} 
            onChangeText={setNotes} 
            placeholder="I tuoi ricordi in questa nazione..." 
            placeholderTextColor="#a19985" 
            multiline 
            numberOfLines={5}
            editable={isConquered}
          />

          <Text style={styles.inputLabel}>AVAMPOSTO / LINK UTILI</Text>
          <View style={styles.linkContainer}>
            <TextInput 
              style={[styles.textInput, { flex: 1, marginBottom: 0 }]} 
              value={link} 
              onChangeText={setLink} 
              placeholder="https://..." 
              placeholderTextColor="#a19985" 
              autoCapitalize="none"
              editable={isConquered}
            />
            {link && isConquered ? <TouchableOpacity style={styles.goLinkButton} onPress={() => Linking.openURL(link)}><Text style={{fontSize: 14}}>🌐</Text></TouchableOpacity> : null}
          </View>

          <Text style={styles.inputLabel}>PROVA FOTOGRAFICA</Text>
          <TouchableOpacity 
            style={styles.imagePickerBox} 
            onPress={isConquered ? pickImage : null}
            disabled={!isConquered}
          >
            {image ? (
              <Image source={{ uri: image }} style={styles.pickedImage} resizeMode="contain" />
            ) : (
              <Text style={styles.imagePickerPlaceholder}>📸 Allega una foto ricordo</Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function PassportNavigator({ countries, updateCountryDetails }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ContinentsList">{props => <ContinentsListScreen {...props} countries={countries} />}</Stack.Screen>
      <Stack.Screen name="CountriesList">{props => <CountriesListScreen {...props} countries={countries} />}</Stack.Screen>
      <Stack.Screen name="CountryDetail">{props => <CountryDetailScreen {...props} countries={countries} updateCountryDetails={updateCountryDetails} />}</Stack.Screen>
    </Stack.Navigator>
  );
}

function GlobalDiaryScreen() {
  return (
    <SafeAreaView style={styles.passportCover} edges={['top', 'left', 'right']}>
      <View style={styles.insidePagesClean}>
        <Text style={styles.emblemIconsLarge}>📸</Text>
        <Text style={styles.pageTitle}>CRONOLOGIA MONDIALE</Text>
        <View style={styles.smallGoldLine} />
        <Text style={styles.pageDescription}>Tutti i tuoi ricordi fotografici salvati verranno visualizzati in ordine qui.</Text>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  const [countries, setCountries] = useState(INITIAL_COUNTRIES);

  const updateCountryDetails = (id, updatedData) => {
    setCountries(countries.map(c => c.id === id ? { ...c, ...updatedData } : c));
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator 
          screenOptions={{ 
            headerShown: false,
            tabBarStyle: { backgroundColor: '#1a0a0e', borderTopColor: '#d4af37', height: 65, paddingBottom: 8 },
            tabBarActiveTintColor: '#d4af37',
            tabBarInactiveTintColor: '#735c32',
            tabBarLabelStyle: { fontFamily: 'Georgia', fontSize: 11, fontWeight: 'bold' }
          }}
        >
          <Tab.Screen name="Passaporto">
            {() => <PassportNavigator countries={countries} updateCountryDetails={updateCountryDetails} />}
          </Tab.Screen>
          <Tab.Screen name="Mondo" component={GlobalDiaryScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  passportCover: { flex: 1, backgroundColor: '#3d101d' },
  emblemContainer: { alignItems: 'center', marginTop: 25, marginBottom: 10 },
  
  // MODIFICATO: Carattere molto più caldo, vintage e meno freddo/piatto
  mainTitleOldStyle: { fontSize: 26, fontWeight: 'bold', color: '#d4af37', fontFamily: 'Georgia', letterSpacing: 2, textAlign: 'center', textShadowColor: 'rgba(0, 0, 0, 0.4)', textShadowOffset: { width: 1, height: 2 }, textShadowRadius: 3 },
  fancyLetter: { fontSize: 32, fontStyle: 'italic', color: '#f3e9c9' },

  emblemShield: { width: 64, height: 64, borderRadius: 32, borderWidth: 2, borderColor: '#d4af37', backgroundColor: 'rgba(212, 175, 55, 0.05)', marginVertical: 10, alignItems: 'center', justifyContent: 'center' },
  emblemGlobe: { fontSize: 22 },
  emblemIcons: { fontSize: 10, color: '#d4af37' },
  emblemIconsLarge: { fontSize: 36 },
  passportBadge: { fontSize: 11, color: '#d4af37', fontFamily: 'Georgia', letterSpacing: 6, marginTop: 2 },
  goldLine: { width: '45%', height: 1, backgroundColor: '#d4af37', marginTop: 10, opacity: 0.6 },
  smallGoldLine: { width: '30%', height: 1, backgroundColor: '#d4af37', marginVertical: 15 },
  
  // MODIFICATO: Box statistiche globali inserito in posizione centrale
  globalStatsBox: { flexDirection: 'row', backgroundColor: 'rgba(243, 233, 201, 0.08)', borderWidth: 1, borderColor: 'rgba(212, 175, 55, 0.3)', borderRadius: 12, paddingVertical: 10, paddingHorizontal: 20, width: '85%', marginTop: 15, justifyContent: 'space-around', alignItems: 'center' },
  statElement: { alignItems: 'center', flex: 1 },
  statDivider: { borderLeftWidth: 1, borderRightWidth: 1, borderColor: 'rgba(212, 175, 55, 0.2)' },
  statValue: { fontSize: 16, fontWeight: 'bold', color: '#f3e9c9', fontFamily: 'Georgia' },
  statValueGold: { fontSize: 16, fontWeight: 'bold', color: '#d4af37', fontFamily: 'Georgia' },
  statLabel: { fontSize: 8, color: '#a19985', fontFamily: 'Georgia', marginTop: 3, letterSpacing: 1 },

  // Spazio inferiore bordeaux continuo
  insidePagesBordeaux: { flex: 1, backgroundColor: '#3d101d', paddingHorizontal: 15, paddingTop: 15 },
  
  insidePages: { flex: 1, backgroundColor: '#f2edd9', borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingHorizontal: 15, paddingTop: 20 },
  bgStandardDiary: { backgroundColor: '#f2edd9' },
  bgConqueredDiary: { backgroundColor: '#e9e3cb' }, 
  
  continentBeigeCard: { flexDirection: 'row', backgroundColor: '#f3e9c9', borderColor: '#d4af37', borderWidth: 1, borderRadius: 14, padding: 16, marginBottom: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 2 },
  continentIcon: { fontSize: 28, marginRight: 15 },
  continentBeigeName: { fontFamily: 'Georgia', fontSize: 14, fontWeight: 'bold', color: '#3d101d', letterSpacing: 1 },
  continentBeigeCounter: { fontSize: 11, color: '#5c4e33', marginTop: 4 },
  badgeContainer: { backgroundColor: '#3d101d', borderRadius: 10, paddingVertical: 4, paddingHorizontal: 10, borderWidth: 1, borderColor: '#d4af37' },
  badgeText: { color: '#d4af37', fontWeight: 'bold', fontSize: 11 },

  subHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 12 },
  backButton: { backgroundColor: 'rgba(212, 175, 55, 0.15)', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: '#d4af37' },
  backButtonText: { color: '#d4af37', fontFamily: 'Georgia', fontSize: 10, fontWeight: 'bold' },
  subHeaderTitle: { flex: 1, textAlign: 'center', marginRight: 70, color: '#d4af37', fontFamily: 'Georgia', fontSize: 16, fontWeight: 'bold', letterSpacing: 2 },

  countryCard: { flexDirection: 'row', padding: 14, borderRadius: 14, marginBottom: 10, alignItems: 'center' },
  conqueredCard: { backgroundColor: '#1c3b24', borderColor: '#d4af37', borderWidth: 1.5 },
  lockedCard: { backgroundColor: '#e6dfce', borderColor: '#d4ccb8', borderWidth: 1 },
  stampBadge: { width: 45, height: 45, borderRadius: 22.5, alignItems: 'center', justifyContent: 'center' },
  stampBadgeConquered: { backgroundColor: 'rgba(212, 175, 55, 0.15)' },
  stampBadgeLocked: { backgroundColor: 'rgba(0, 0, 0, 0.05)' },
  countryStamp: { fontSize: 24 },
  flagSemiTransparent: { opacity: 0.35 },
  countryName: { fontSize: 14, fontWeight: 'bold', fontFamily: 'Georgia' },
  goldTextSmall: { color: '#d4af37' },
  darkText: { color: '#2b2b2b' },
  countrySub: { fontSize: 10, color: '#80755e', marginTop: 2 },
  arrowDetail: { color: '#80755e', fontSize: 12, marginLeft: 10 },

  interactiveFlagCenter: { alignItems: 'center', marginVertical: 10 },
  detailFlagLarge: { fontSize: 75, textAlign: 'center' },
  flagDisabled: { opacity: 0.2 }, 

  diaryFormDirect: { marginTop: 10, borderTopWidth: 1, borderColor: '#dbd3b6', paddingTop: 15 },
  formDisabledVisual: { opacity: 0.4 }, 
  
  inputLabel: { fontFamily: 'Georgia', fontSize: 11, fontWeight: 'bold', color: '#5c4e33', marginBottom: 6, letterSpacing: 1 },
  textInput: { backgroundColor: '#e6dfce', borderWidth: 1, borderColor: '#dbd3b6', borderRadius: 10, padding: 12, fontFamily: 'Georgia', color: '#3d101d', fontSize: 14, marginBottom: 15 },
  textArea: { height: 110, textAlignVertical: 'top' },
  
  linkContainer: { flexDirection: 'row', marginBottom: 15 },
  goLinkButton: { backgroundColor: '#3d101d', borderRadius: 10, justifyContent: 'center', paddingHorizontal: 12, marginLeft: 8, borderWidth: 1, borderColor: '#d4af37' },
  
  imagePickerBox: { width: '100%', height: 220, backgroundColor: '#e6dfce', borderRadius: 14, borderWidth: 1, borderColor: '#dbd3b6', borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', marginBottom: 20 },
  imagePickerPlaceholder: { fontFamily: 'Georgia', fontSize: 13, color: '#7a6f56' },
  pickedImage: { width: '100%', height: '100%' },

  insidePagesClean: { flex: 1, backgroundColor: '#f2edd9', borderRadius: 25, margin: 20, padding: 25, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#dbd3b6' },
  pageTitle: { fontSize: 18, fontFamily: 'Georgia', fontWeight: 'bold', color: '#3d101d', letterSpacing: 2 },
  pageDescription: { fontSize: 13, color: '#6e6552', textAlign: 'center', lineHeight: 20, fontFamily: 'Georgia' }
});