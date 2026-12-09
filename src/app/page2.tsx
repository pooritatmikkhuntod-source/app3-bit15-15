import { Text, View, StyleSheet, TextInput, TouchableOpacity } from "react-native";

import { useState } from "react";

import { useRouter } from "expo-router";
export default function Page2() {

const router = useRouter()

const [rankine, setRankine] = useState('')
const [celsius, setCelsius] = useState(0)

function calculateCelsius(){
  const r = parseFloat(rankine)

  setCelsius((5 / 9) * (r - 491.67))
}


  return (
    <View style={styles.container}>
      <Text>แปลงอุณหภูมิแรงคินเป็นเซลเซียส</Text>

      <Text>อุณหภูมิ {rankine} แรงคิน</Text>
      <Text>เท่ากับ {celsius.toFixed(2)} องศาเซลเซียส</Text>

      <Text>อุณหภูมิ (แรงคิน)</Text>
      <TextInput
      style={styles.input}
      placeholder="กรอกอุณหภูมิแรงคิน"
      placeholderTextColor="gray"
      keyboardType="numeric"
      value={rankine}
      onChangeText={setRankine}
      />
      <TouchableOpacity style={styles.button}
      onPress={calculateCelsius}
      >
      <Text style={{textAlign:"center"}}>คำนวณ</Text>
      </TouchableOpacity>

    <TouchableOpacity onPress={() => router.back()}>
    <Text>กลับ</Text>
    </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    backgroundColor: "lightgreen",
    padding:10,
    width: 300,
    borderRadius: 8,
    borderColor: "green",
    borderWidth:2,
  },
  button:{
    backgroundColor:"green",
    padding:10,
    width:100,
    borderRadius:8,
    alignItems: "center",
  }
});
