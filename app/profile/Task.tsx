import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Image,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";

export default function TaskScreen() {
  const [taskName, setTaskName] = useState("");
  const [type, setType] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [startTime, setStartTime] = useState("00:00");
  const [endTime, setEndTime] = useState("00:00");
  const [notes, setNotes] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  const taskTypes = [
    "Checkup",
    "Consultation",
    "Follow-up",
    "Report Submission",
    "Meeting",
    "Visit",
    "Training",
    "Emergency",
    "Documentation",
  ];

  const nameRegex = /^[A-Za-z ]+$/;

  const handleAddTask = () => {
    if (!taskName.trim()) {
      Alert.alert("Validation Error", "Task Name is required");
      return;
    }
    if (!nameRegex.test(taskName)) {
      Alert.alert(
        "Validation Error",
        "Task Name should contain only letters and spaces"
      );
      return;
    }
    if (taskName.length < 3 || taskName.length > 50) {
      Alert.alert(
        "Validation Error",
        "Task Name should be 3–50 characters long"
      );
      return;
    }
    if (!type) {
      Alert.alert("Validation Error", "Please select a Type");
      return;
    }

    Alert.alert("✅ Task Added", `Task: ${taskName}\nType: ${type}`);
  };

  // 📸 Pick image from Camera
  const pickFromCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Permission Denied",
        "Camera access is required to take pictures."
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  // 🗂️ Pick image from Gallery
  const pickFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Permission Denied",
        "Gallery access is required to select images."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity  onPress={() => {
                      // Note: This path might also need to be adjusted based on your file structure
                      router.push("/(Tab)/Visits");
                    }}>
          <Ionicons name="arrow-back-circle" size={52} color="#B499F8" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Tasks</Text>
      </View>

      {/* Task Name */}
      <TextInput
        style={styles.input}
        placeholder="Task Name"
        value={taskName}
        onChangeText={setTaskName}
      />

      {/* Type */}
      <View style={styles.pickerWrapper}>
        <Picker selectedValue={type} onValueChange={(value) => setType(value)}>
          <Picker.Item label="Type" value="" />
          {taskTypes.map((t, i) => (
            <Picker.Item key={i} label={t} value={t} />
          ))}
        </Picker>
      </View>

      {/* Date */}
      <TouchableOpacity
        style={styles.input}
        onPress={() => setShowDatePicker(true)}
      >
        <Text>{date.toDateString()}</Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setDate(selectedDate);
          }}
        />
      )}

 
      {/* Notes */}
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Notes"
        value={notes}
        onChangeText={setNotes}
        multiline
      />

      {/* Image Buttons */}
      <View style={styles.imageRow}>
        <TouchableOpacity style={styles.iconButton} onPress={pickFromCamera}>
          <Ionicons name="camera" size={28} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton} onPress={pickFromGallery}>
          <Ionicons name="folder" size={28} color="#999" />
        </TouchableOpacity>
      </View>

      {/* Preview Image */}
      {selectedImage && (
        <Image
          source={{ uri: selectedImage }}
          style={{
            width: "100%",
            height: 200,
            borderRadius: 20,
            marginBottom: 15,
          }}
        />
      )}

      {/* Add Task Button */}
      <TouchableOpacity style={styles.addButton} onPress={handleAddTask}>
        <Text style={styles.addButtonText}>Add Task</Text>
      </TouchableOpacity>  
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#F3F2F3",
    flexGrow: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    gap: 85,
    marginTop: 10,
    
  },
  headerText: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#B499F8",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 50,
    justifyContent: "center",
      marginBottom: 15,
    marginTop: 5,
  },
  pickerWrapper: {
    backgroundColor: "#fff",
    borderRadius: 25,
    overflow: "hidden",
    marginBottom: 15,
  },
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
    gap: 10,
  },
  timeBox: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
  },
  imageRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginVertical: 20,
  },
  iconButton: {
    backgroundColor: "#E9E9E9",
    borderRadius: 20,
    padding: 15,
  },
  addButton: {
    backgroundColor: "#B499F8",
    borderRadius: 25,
    paddingVertical: 15,
      alignItems: "center",
    marginTop: 40,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
