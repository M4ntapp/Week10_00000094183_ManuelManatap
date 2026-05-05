import * as Location from "expo-location";
import React, { useState } from "react";
import {
  Button,
  Dimensions,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MapView, {
  Marker,
  Region,
  UrlTile,
  MapPressEvent,
} from "react-native-maps";

type Coordinates = {
  latitude: number;
  longitude: number;
};

const { height } = Dimensions.get("window");

export default function App() {
  const [location, setLocation] = useState<Coordinates | null>(null);

  
  const getLocation = async (): Promise<void> => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Permission denied! Please allow location access.");
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation({
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    });
  };

  
  const handleMapPress = (event: MapPressEvent) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    setLocation({ latitude, longitude });
  };

  
  const handleMarkerDragEnd = (event: any) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    setLocation({ latitude, longitude });
  };

  const region: Region | undefined = location
    ? {
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }
    : undefined;

  return (
    <View style={styles.container}>
      {!location ? (
        <View style={styles.center}>
          <Text style={styles.title}>Week 10 – Maps & Geolocation</Text>
          <Text style={styles.subtitle}>Manuel Manatap | 00000094183</Text>
          <Button title="Get Geo Location" onPress={getLocation} />
        </View>
      ) : (
        <>

          <MapView
            style={styles.map}
            initialRegion={region}
            onPress={handleMapPress}   
          >
            
            <UrlTile
            urlTemplate="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            maximumZ={19}
            flipY={false}
            />

            
            <Marker
              coordinate={location}
              title="My Location"
              draggable                          
              onDragEnd={handleMarkerDragEnd}    
            />
          </MapView>

          {/* Info koordinat */}
          <View style={styles.info}>
            <Text style={styles.infoTitle}>📍 Koordinat Saat Ini</Text>
            <Text style={styles.coord}>
              Latitude: {location.latitude.toFixed(6)}
            </Text>
            <Text style={styles.coord}>
              Longitude: {location.longitude.toFixed(6)}
            </Text>
            <Text style={styles.hint}>
              💡 Tap peta atau drag marker untuk mengubah posisi
            </Text>
            <View style={styles.buttonRow}>
              <Button title="🔄 Refresh Location" onPress={getLocation} />
            </View>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    padding: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    marginBottom: 16,
  },
  map: {
    height: height * 0.6,
    width: "100%",
  },
  info: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  coord: {
    fontSize: 15,
    marginBottom: 4,
    color: "#333",
  },
  hint: {
    fontSize: 12,
    color: "#888",
    marginTop: 8,
    marginBottom: 12,
    fontStyle: "italic",
  },
  buttonRow: {
    marginTop: 4,
  },
});