import { Text, View, StyleSheet, TextInput, TouchableOpacity, } from "react-native";

import { useState } from "react"; 

import { useRouter } from "expo-router";
export default function Index() {

const router = useRouter()


const [base, setBase] = useState('')
const [height, setHeight] = useState('')
const [area, setArea] = useState(0)

function calculateArea(){
  const b = parseFloat(base)
  const h = parseFloat(height)

  if (isNaN(b) || isNaN(h)) {
    setArea(0)
    return
  }
  setArea(b * h * 0.5)
}


  return (
    <View style={styles.container}>
      <Text>คำนวณพื้นที่สามเหลี่ยม</Text>

     <Text>ความยาวฐาน {base} เมตร ความสูง {height} เมตร </Text>
     <Text>พื้นที่เท่ากับ {area} ตารางเมตร</Text>

      <Text>ความยาวฐาน</Text>
      <TextInput 
      style={styles.input}
      placeholder="กรอกความยาวฐาน"
      placeholderTextColor="gray"
      keyboardType="numeric"
      value={base}
      onChangeText={setBase}

      />
      <Text>ความสูง</Text>
      <TextInput 
      style={styles.input}
      placeholder="กรอกความสูง"
      placeholderTextColor="gray"
      keyboardType="numeric"
      value={height}
      onChangeText={setHeight}
      />
      <TouchableOpacity style={styles.button}
      onPress={calculateArea}
      >
      <Text style={{textAlign:"center"}}>คำนวณ</Text>
      </TouchableOpacity>

    <TouchableOpacity onPress={() => router.push("/page2")}>
    <Text>หน้าที่2</Text>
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
